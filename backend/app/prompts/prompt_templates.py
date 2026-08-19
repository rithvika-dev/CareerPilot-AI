from typing import List

def get_career_advice_prompt(
    degree: str,
    branch: str,
    year: str,
    current_skills: List[str],
    target_role: str,
    experience_level: str,
    interests: List[str]
) -> str:
    current_skills_str = ", ".join(current_skills) if current_skills else "None"
    interests_str = ", ".join(interests) if interests else "None"
    
    return f"""
You are an expert career advisor. Provide a comprehensive, professional, and structured career assessment for a student with the following profile:
- Degree: {degree}
- Branch: {branch}
- Year of Study: {year}
- Current Skills: {current_skills_str}
- Target Role: {target_role}
- Experience Level: {experience_level}
- Personal Interests: {interests_str}

Analyze their profile and output a JSON object containing career guidance.
Your response must strictly conform to the following JSON structure:
{{
  "career_assessment": "Detailed assessment of their profile and suitability for the target role.",
  "current_strengths": ["Strength 1", "Strength 2"],
  "missing_skills": ["Missing Skill 1", "Missing Skill 2"],
  "recommended_technologies": ["Tech 1", "Tech 2"],
  "learning_priorities": ["Priority 1", "Priority 2"],
  "suggested_projects": [
    {{
      "title": "Project Name",
      "description": "Short description of the project.",
      "tech_stack": ["Tech A", "Tech B"],
      "difficulty": "Easy/Medium/Hard"
    }}
  ],
  "interview_preparation": ["Prep Topic 1", "Prep Topic 2"],
  "next_steps": ["Actionable step 1", "Actionable step 2"]
}}

CRITICAL: Return ONLY the valid JSON object. Do not include markdown code block syntax (like ```json) in your actual response if possible, but if you do, ensure it is valid JSON. Do not add conversational intro/outro text.
"""

def get_skill_gap_prompt(
    current_skills: List[str],
    target_role: str,
    experience_level: str
) -> str:
    current_skills_str = ", ".join(current_skills) if current_skills else "None"
    
    return f"""
You are a senior technical recruiter and skill gap analyzer. Analyze the user's skills and identify what they need to learn to transition successfully.
- Current Skills: {current_skills_str}
- Target Role: {target_role}
- Target Experience Level: {experience_level}

Provide a gap analysis and output a JSON object containing the results.
Your response must strictly conform to the following JSON structure:
{{
  "gap_analysis": "Overview of the primary gaps between current skills and the target role requirements.",
  "missing_skills": [
    {{
      "name": "Skill Name",
      "description": "Why this skill is necessary and what it covers for the role.",
      "priority": "High/Medium/Low",
      "recommended_resource": "Suggested type of course, book, or project category to learn this."
    }}
  ],
  "skill_level_comparison": [
    {{
      "name": "Skill Name",
      "current_level": "None/Basic/Intermediate/Advanced",
      "target_level": "Required level (None/Basic/Intermediate/Advanced)"
    }}
  ]
}}

CRITICAL: Return ONLY the valid JSON object. Do not include markdown code block syntax (like ```json) in your actual response. Do not add conversational intro/outro text.
"""

def get_roadmap_prompt(
    target_role: str,
    current_skills: List[str],
    available_hours_per_week: int,
    duration: str
) -> str:
    current_skills_str = ", ".join(current_skills) if current_skills else "None"
    
    return f"""
You are an expert technical mentor. Generate a personalized, chronological learning roadmap for a student transitioning to a new role.
- Target Role: {target_role}
- Current Skills: {current_skills_str}
- Available Hours Per Week: {available_hours_per_week} hours
- Desired Duration: {duration}

Design a practical phase-by-phase learning path.
Your response must strictly conform to the following JSON structure:
{{
  "estimated_duration": "Overall time estimate to achieve target competency.",
  "weekly_commitment": "Breakdown of study strategy per week.",
  "phases": [
    {{
      "phase_name": "Phase Name (e.g. Frontend Foundations)",
      "duration": "Duration (e.g. Weeks 1-4)",
      "description": "Objective of this phase.",
      "topics": ["Topic 1", "Topic 2"],
      "hands_on_projects": ["Mini-project 1", "Exercise 2"]
    }}
  ]
}}

CRITICAL: Return ONLY the valid JSON object. Do not include markdown code block syntax (like ```json) in your actual response. Do not add conversational intro/outro text.
"""

def get_project_prompt(
    technologies: List[str],
    target_role: str,
    difficulty: str,
    interests: List[str]
) -> str:
    technologies_str = ", ".join(technologies) if technologies else "Any relevant tech stack"
    interests_str = ", ".join(interests) if interests else "Any domain"
    
    return f"""
You are an expert Software Architect and Technical Lead. Generate custom project ideas that will significantly boost a student's portfolio.
- Selected Technologies: {technologies_str}
- Target Role: {target_role}
- Difficulty Level: {difficulty}
- Areas of Interest: {interests_str}

Provide detailed project ideas.
Your response must strictly conform to the following JSON structure:
{{
  "projects": [
    {{
      "title": "Project Title",
      "description": "Comprehensive explanation of what the project is, its real-world utility, and scope.",
      "key_features": ["Feature 1", "Feature 2", "Feature 3"],
      "recommended_architecture": "Suggested architecture style (e.g. MVC, Clean Architecture, Serverless)",
      "learning_outcomes": ["Skill/Concept 1", "Skill/Concept 2"],
      "steps_to_build": ["Step 1: Setup...", "Step 2: Database...", "Step 3: API..."]
    }}
  ]
}}

CRITICAL: Return ONLY the valid JSON object. Do not include markdown code block syntax (like ```json) in your actual response. Do not add conversational intro/outro text.
"""

def get_interview_prompt(
    target_role: str,
    technology: str,
    difficulty: str,
    question_count: int
) -> str:
    return f"""
You are a senior technical interviewer. Generate exactly {question_count} technical interview questions tailored for a candidate.
- Target Role: {target_role}
- Technology Focus: {technology}
- Difficulty Level: {difficulty}
- Number of Questions: {question_count}

Generate the requested number of questions with model answers and evaluation points.
Your response must strictly conform to the following JSON structure:
{{
  "questions": [
    {{
      "id": 1,
      "question": "The question text?",
      "expected_answer_points": ["Core point 1", "Core point 2"],
      "tip": "Interview tip on how to structure their response or avoid common pitfalls.",
      "sample_answer": "A highly detailed, professional sample answer showcasing deep understanding."
    }}
  ]
}}

CRITICAL: Return ONLY the valid JSON object containing exactly {question_count} questions. Do not include markdown code block syntax (like ```json) in your actual response. Do not add conversational intro/outro text.
"""
