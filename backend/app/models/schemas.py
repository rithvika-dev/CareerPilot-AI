from pydantic import BaseModel, Field, conlist
from typing import List, Dict, Any, Optional

# ==========================================
# Career Advisor Models
# ==========================================

class CareerAdviceRequest(BaseModel):
    degree: str = Field(..., description="E.g., B.Tech, BS, MCA", examples=["B.Tech"])
    branch: str = Field(..., description="E.g., Computer Science, Information Technology", examples=["Computer Science"])
    year: str = Field(..., description="E.g., 1st Year, 4th Year", examples=["3rd Year"])
    current_skills: List[str] = Field(..., description="List of skills the user currently has", examples=[["Python", "HTML", "CSS"]])
    target_role: str = Field(..., description="Target career role", examples=["Full Stack Developer"])
    experience_level: str = Field(..., description="Level of experience (e.g. Beginner, Intermediate)", examples=["Beginner"])
    interests: List[str] = Field(..., description="Areas of interest", examples=[["Web Development", "AI"]])

class SuggestedProject(BaseModel):
    title: str = Field(..., description="Project name")
    description: str = Field(..., description="Brief description of what to build")
    tech_stack: List[str] = Field(..., description="Technologies recommended for the project")
    difficulty: str = Field(..., description="Difficulty level (Easy, Medium, Hard)")

class CareerAdviceResponse(BaseModel):
    career_assessment: str = Field(..., description="Overall assessment of the career path and target role suitability")
    current_strengths: List[str] = Field(..., description="Strengths identified based on current profile")
    missing_skills: List[str] = Field(..., description="Critical skills missing to transition to target role")
    recommended_technologies: List[str] = Field(..., description="Specific tools and technologies to learn")
    learning_priorities: List[str] = Field(..., description="Step-by-step priority of what to learn first")
    suggested_projects: List[SuggestedProject] = Field(..., description="Relevant projects to build profile")
    interview_preparation: List[str] = Field(..., description="Topics and focus areas for interview prep")
    next_steps: List[str] = Field(..., description="Immediate actionable next steps")

# ==========================================
# Skill Gap Analyzer Models
# ==========================================

class SkillGapRequest(BaseModel):
    current_skills: List[str] = Field(..., description="List of current skills", examples=[["Python", "SQL"]])
    target_role: str = Field(..., description="Target job role", examples=["Data Analyst"])
    experience_level: str = Field(..., description="Target experience level", examples=["Entry Level"])

class MissingSkillDetail(BaseModel):
    name: str = Field(..., description="Skill name")
    description: str = Field(..., description="Why it's needed and what it covers")
    priority: str = Field(..., description="Learning priority (High, Medium, Low)")
    recommended_resource: str = Field(..., description="Suggested learning resource or course type")

class SkillComparison(BaseModel):
    name: str = Field(..., description="Skill name")
    current_level: str = Field(..., description="User's current capability (None, Basic, Intermediate, Advanced)")
    target_level: str = Field(..., description="Required capability for target role")

class SkillGapResponse(BaseModel):
    gap_analysis: str = Field(..., description="Overview of the gaps identified between current skills and target role requirements")
    missing_skills: List[MissingSkillDetail] = Field(..., description="Detailed list of skills the user needs to acquire")
    skill_level_comparison: List[SkillComparison] = Field(..., description="Side-by-side level analysis of skills")

# ==========================================
# Learning Roadmap Models
# ==========================================

class RoadmapRequest(BaseModel):
    target_role: str = Field(..., description="The role the user wants to transition into", examples=["DevOps Engineer"])
    current_skills: List[str] = Field(..., description="User's current skills", examples=[["Linux", "Git"]])
    available_hours_per_week: int = Field(..., description="Hours per week user can dedicate to study", examples=[10])
    duration: str = Field(..., description="Desired duration of the roadmap (e.g. 3 months, 6 weeks)", examples=["3 months"])

class RoadmapPhase(BaseModel):
    phase_name: str = Field(..., description="Title of this learning phase")
    duration: str = Field(..., description="Allocated time (e.g. Weeks 1-4)")
    description: str = Field(..., description="Objective of this phase")
    topics: List[str] = Field(..., description="Core topics to study in this phase")
    hands_on_projects: List[str] = Field(..., description="Mini projects or exercises to apply knowledge")

class RoadmapResponse(BaseModel):
    estimated_duration: str = Field(..., description="Overall time estimated to complete the roadmap")
    weekly_commitment: str = Field(..., description="Suggested weekly hours and study split")
    phases: List[RoadmapPhase] = Field(..., description="Chronological phases of the roadmap")

# ==========================================
# AI Project Generator Models
# ==========================================

class ProjectRequest(BaseModel):
    technologies: List[str] = Field(..., description="Technologies the user wants to use or learn", examples=[["React", "Node.js", "MongoDB"]])
    target_role: str = Field(..., description="Target job role", examples=["Full Stack Engineer"])
    difficulty: str = Field(..., description="Difficulty level (Beginner, Intermediate, Advanced)", examples=["Intermediate"])
    interests: List[str] = Field(..., description="Project domains of interest", examples=[["E-commerce", "Social Media"]])

class ProjectIdea(BaseModel):
    title: str = Field(..., description="Project title")
    description: str = Field(..., description="Extended project description and core purpose")
    key_features: List[str] = Field(..., description="Minimum viable features to implement")
    recommended_architecture: str = Field(..., description="Recommended architecture pattern (e.g., MVC, Serverless, Microservices)")
    learning_outcomes: List[str] = Field(..., description="Core concepts and skills gained by building this")
    steps_to_build: List[str] = Field(..., description="Step-by-step execution roadmap for development")

class ProjectResponse(BaseModel):
    projects: List[ProjectIdea] = Field(..., description="List of generated project ideas based on inputs")

# ==========================================
# Interview Coach Models
# ==========================================

class InterviewRequest(BaseModel):
    target_role: str = Field(..., description="Target role", examples=["Frontend Developer"])
    technology: str = Field(..., description="Technology focus", examples=["React"])
    difficulty: str = Field(..., description="Difficulty level (Easy, Medium, Hard)", examples=["Medium"])
    question_count: int = Field(..., description="Number of questions to generate", examples=[5])

class InterviewQuestion(BaseModel):
    id: int = Field(..., description="Question identifier/index")
    question: str = Field(..., description="The interview question text")
    expected_answer_points: List[str] = Field(..., description="Key points the interviewer looks for in the response")
    tip: str = Field(..., description="Hint or strategy to approach answering this question")
    sample_answer: str = Field(..., description="An exemplar response representing a strong answer")

class InterviewResponse(BaseModel):
    questions: List[InterviewQuestion] = Field(..., description="List of interview questions and model answers")
