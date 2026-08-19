from fastapi import APIRouter, HTTPException, status
from app.models.schemas import RoadmapRequest, RoadmapResponse
from app.services.llm_service import LLMService
from app.prompts.prompt_templates import get_roadmap_prompt

router = APIRouter()

@router.post("/roadmap", response_model=RoadmapResponse, status_code=status.HTTP_200_OK)
async def get_roadmap(request: RoadmapRequest):
    """
    Generate a phase-by-phase learning roadmap customized to the user's available time, target role, and current skills.
    """
    prompt = get_roadmap_prompt(
        target_role=request.target_role,
        current_skills=request.current_skills,
        available_hours_per_week=request.available_hours_per_week,
        duration=request.duration
    )
    
    raw_response = await LLMService.generate_response(prompt)
    
    try:
        validated_response = RoadmapResponse(**raw_response)
        return validated_response
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Response validation failed: The AI generated a malformed structure. Error details: {str(e)}"
        )
