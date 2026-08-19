import json
import re
import logging
from typing import Dict, Any
import httpx
from fastapi import HTTPException, status
from app.config import settings

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def clean_json_response(raw_text: str) -> str:
    """
    Cleans any potential Markdown formatting wrapper from the LLM output.
    E.g. extracts JSON content enclosed within ```json and ```.
    """
    cleaned = raw_text.strip()
    # Search for markdown code block block
    match = re.search(r"```(?:json)?\s*(.*?)\s*```", cleaned, re.DOTALL)
    if match:
        cleaned = match.group(1).strip()
    return cleaned

class LLMService:
    @staticmethod
    async def generate_response(prompt: str) -> Dict[str, Any]:
        """
        Sends a structured prompt to the configured LLM API provider,
        enforces JSON response, cleans the output, and returns the parsed JSON object.
        """
        if not settings.LLM_API_KEY or settings.LLM_API_KEY == "your_api_key_here":
            logger.error("LLM_API_KEY is not configured or is the default placeholder value.")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="LLM API key is not configured. Please set a valid LLM_API_KEY in the .env file."
            )

        provider = settings.LLM_PROVIDER.lower().strip()
        model = settings.LLM_MODEL.strip()

        logger.info(f"Invoking LLM provider: '{provider}' with model: '{model}'")

        try:
            if provider == "gemini":
                return await LLMService._call_gemini(prompt, model)
            elif provider == "openai":
                return await LLMService._call_openai(prompt, model)
            else:
                logger.error(f"Unsupported LLM provider: '{provider}'")
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail=f"Unsupported LLM Provider: {provider}"
                )
        except httpx.TimeoutException as e:
            logger.error(f"LLM API request timed out: {e}")
            raise HTTPException(
                status_code=status.HTTP_504_GATEWAY_TIMEOUT,
                detail="LLM API request timed out. Please try again later."
            )
        except httpx.HTTPStatusError as e:
            # Avoid exposing secret keys/urls in error logs
            logger.error(f"LLM API returned status {e.response.status_code}: {e.response.text[:200]}")
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail="External LLM API error occurred. Please verify your credentials or query parameters."
            )
        except HTTPException:
            raise
        except Exception as e:
            logger.error(f"Unexpected error calling LLM API: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="An unexpected error occurred while communicating with the AI service."
            )

    @staticmethod
    async def _call_gemini(prompt: str, model: str) -> Dict[str, Any]:
        """
        Calls the Google Gemini REST API asynchronously.
        """
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={settings.LLM_API_KEY}"
        
        payload = {
            "contents": [
                {
                    "parts": [
                        {"text": prompt}
                    ]
                }
            ],
            "generationConfig": {
                "responseMimeType": "application/json"
            }
        }

        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(url, json=payload)
            response.raise_for_status()
            res_data = response.json()
            
            try:
                raw_text = res_data['candidates'][0]['content']['parts'][0]['text']
            except (KeyError, IndexError) as e:
                logger.error(f"Failed to parse Gemini response structure: {str(e)}. Response body: {res_data}")
                raise HTTPException(
                    status_code=status.HTTP_502_BAD_GATEWAY,
                    detail="Invalid response structure returned by the AI provider."
                )

            cleaned_text = clean_json_response(raw_text)
            try:
                return json.loads(cleaned_text)
            except json.JSONDecodeError as e:
                logger.error(f"Failed to parse cleaned Gemini response text as JSON: {str(e)}. Content: {cleaned_text}")
                raise HTTPException(
                    status_code=status.HTTP_502_BAD_GATEWAY,
                    detail="AI provider response could not be parsed into a structured format."
                )

    @staticmethod
    async def _call_openai(prompt: str, model: str) -> Dict[str, Any]:
        """
        Calls the OpenAI Chat Completions API asynchronously.
        """
        url = "https://api.openai.com/v1/chat/completions"
        headers = {
            "Authorization": f"Bearer {settings.LLM_API_KEY}",
            "Content-Type": "application/json"
        }
        payload = {
            "model": model,
            "messages": [
                {"role": "user", "content": prompt}
            ],
            "response_format": {"type": "json_object"}
        }

        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(url, json=payload, headers=headers)
            response.raise_for_status()
            res_data = response.json()

            try:
                raw_text = res_data['choices'][0]['message']['content']
            except (KeyError, IndexError) as e:
                logger.error(f"Failed to parse OpenAI response structure: {str(e)}. Response body: {res_data}")
                raise HTTPException(
                    status_code=status.HTTP_502_BAD_GATEWAY,
                    detail="Invalid response structure returned by the AI provider."
                )

            cleaned_text = clean_json_response(raw_text)
            try:
                return json.loads(cleaned_text)
            except json.JSONDecodeError as e:
                logger.error(f"Failed to parse cleaned OpenAI response text as JSON: {str(e)}. Content: {cleaned_text}")
                raise HTTPException(
                    status_code=status.HTTP_502_BAD_GATEWAY,
                    detail="AI provider response could not be parsed into a structured format."
                )
