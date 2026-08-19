from fastapi import APIRouter, HTTPException, status
from app.models.schemas import SkillGapRequest, SkillGapResponse
from app.services.llm_service import LLMService
from app.prompts.prompt_templates import get_skill_gap_prompt

router = APIRouter()

@router.post("/skill-gap", response_model=SkillGapResponse, status_code=status.HTTP_200_OK)
async def get_skill_gap(request: SkillGapRequest):
    """
    Perform a gap analysis between user's current skills and target role requirements at their desired experience level.
    """
    prompt = get_skill_gap_prompt(
        current_skills=request.current_skills,
        target_role=request.target_role,
        experience_level=request.experience_level
    )
    
    raw_response = await LLMService.generate_response(prompt)
    
    try:
        validated_response = SkillGapResponse(**raw_response)
        return validated_response
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Response validation failed: The AI generated a malformed structure. Error details: {str(e)}"
        )
