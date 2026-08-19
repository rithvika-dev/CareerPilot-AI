from fastapi import APIRouter, HTTPException, status
from app.models.schemas import InterviewRequest, InterviewResponse
from app.services.llm_service import LLMService
from app.prompts.prompt_templates import get_interview_prompt

router = APIRouter()

@router.post("/interview", response_model=InterviewResponse, status_code=status.HTTP_200_OK)
async def generate_interview_questions(request: InterviewRequest):
    """
    Generate interactive technical interview questions with tips and sample answers.
    """
    prompt = get_interview_prompt(
        target_role=request.target_role,
        technology=request.technology,
        difficulty=request.difficulty,
        question_count=request.question_count
    )
    
    raw_response = await LLMService.generate_response(prompt)
    
    try:
        validated_response = InterviewResponse(**raw_response)
        return validated_response
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Response validation failed: The AI generated a malformed structure. Error details: {str(e)}"
        )
