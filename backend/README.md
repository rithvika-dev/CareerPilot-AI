# CareerPilot Backend

This is the Python FastAPI backend for **CareerPilot**, an AI-powered career guidance platform for college students.

## Features
1. **Career Advisor** - Personalized career guidance, assessments, and next steps.
2. **Skill Gap Analyzer** - Highlight missing skills for target roles.
3. **Personalized Learning Roadmap** - Structured timeline and topics of study.
4. **AI Project Generator** - Tailored portfolio project suggestions.
5. **Interview Coach** - Tailored mock interview technical questions.

---

## Tech Stack
- **Python 3.11+**
- **FastAPI** - High performance, easy-to-use web framework.
- **Uvicorn** - Lightning-fast ASGI server.
- **Pydantic v2** - Type safety and payload validation.
- **HTTPX** - Async HTTP client for communicating with external LLM APIs.
- **Python Dotenv** - Easy environment configuration.

---

## Setup and Installation

### 1. Create a Virtual Environment
Navigate to the `backend/` directory and create a virtual environment:

```bash
# In Windows Powershell/CMD
python -m venv venv

# Activate Virtual Environment
# Windows Powershell
.\venv\Scripts\Activate.ps1

# Windows CMD
.\venv\Scripts\activate.bat

# Linux/macOS
source venv/bin/activate
```

### 2. Install Dependencies
Install all package requirements defined in `requirements.txt`:

```bash
pip install -r requirements.txt
```

### 3. Environment Configuration
Copy the `.env.example` file to create a `.env` file:

```bash
cp .env.example .env
```

Open `.env` and fill in the required details:
- `LLM_PROVIDER`: Set to `gemini` (recommended) or `openai`.
- `LLM_MODEL`: Set to `gemini-2.5-flash` or another supported model (e.g. `gpt-4o-mini`).
- `LLM_API_KEY`: Input your API key for the chosen LLM provider.

---

## Running the Server

Start the Uvicorn development server:

```bash
python -m app.main
```
Or run directly via Uvicorn:
```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The API will be available at: `http://localhost:8000`

---

## API Endpoints

### Health check
*   `GET /api/health` - Check backend service connectivity.

### Features
*   `POST /api/career-advice` - Analyze student profiles and return career assessments.
*   `POST /api/skill-gap` - Output skill gap comparison matrices.
*   `POST /api/roadmap` - Produce study timelines and resources.
*   `POST /api/projects` - Recommend custom portfolio projects.
*   `POST /api/interview` - Generate mock interview questions and sample answers.

---

## Swagger API Documentation

FastAPI automatically generates interactive documentation:
- **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **Redoc UI**: [http://localhost:8000/redoc](http://localhost:8000/redoc)

---

## Error Handling
The backend implements structured JSON error responses:
- `400 Bad Request`: Validation errors on inputs (managed automatically by Pydantic).
- `502 Bad Gateway`: External LLM provider failures or JSON parse issues.
- `504 Gateway Timeout`: Connection timeouts when calling external AI APIs.
- `500 Internal Server Error`: Uncaught exceptions or missing configuration parameters.
