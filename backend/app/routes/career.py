from fastapi import APIRouter, Depends, HTTPException, status
from app.models.schemas import CareerAdviceRequest, CareerAdviceResponse
from app.services.llm_service import LLMService
from app.prompts.prompt_templates import get_career_advice_prompt

router = APIRouter()

@router.post("/career-advice", response_model=CareerAdviceResponse, status_code=status.HTTP_200_OK)
async def get_career_advice(request: CareerAdviceRequest):
    """
    Generate professional career guidance based on student's education, current skills, target role, and interests.
    """
    prompt = get_career_advice_prompt(
        degree=request.degree,
        branch=request.branch,
        year=request.year,
        current_skills=request.current_skills,
        target_role=request.target_role,
        experience_level=request.experience_level,
        interests=request.interests
    )
    
    # Delegate to LLM Service
    raw_response = await LLMService.generate_response(prompt)
    
    # Validate against Response Schema
    try:
        validated_response = CareerAdviceResponse(**raw_response)
        return validated_response
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Response validation failed: The AI generated a malformed structure. Error details: {str(e)}"
        )
