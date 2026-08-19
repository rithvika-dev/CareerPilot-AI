from fastapi import APIRouter, HTTPException, status
from app.models.schemas import ProjectRequest, ProjectResponse
from app.services.llm_service import LLMService
from app.prompts.prompt_templates import get_project_prompt

router = APIRouter()

@router.post("/projects", response_model=ProjectResponse, status_code=status.HTTP_200_OK)
async def generate_projects(request: ProjectRequest):
    """
    Generate customized project ideas tailored to specific technologies, target role, difficulty, and interests.
    """
    prompt = get_project_prompt(
        technologies=request.technologies,
        target_role=request.target_role,
        difficulty=request.difficulty,
        interests=request.interests
    )
    
    raw_response = await LLMService.generate_response(prompt)
    
    try:
        validated_response = ProjectResponse(**raw_response)
        return validated_response
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Response validation failed: The AI generated a malformed structure. Error details: {str(e)}"
        )
