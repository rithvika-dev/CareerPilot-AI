# CareerPilot

CareerPilot is an AI-powered career guidance platform for college students. It helps students identify matching career paths, analyze skill gaps, generate customized learning roadmaps, create portfolio projects, and practice for interviews using Large Language Models (LLMs) like Google Gemini.

---

## 1. Project Architecture

The application is structured into two main components:
- **Frontend**: A React application built with Vite and styled with Vanilla CSS. In production, Nginx serves the compiled static files and reverse-proxies API calls `/api` to the backend service.
- **Backend**: An asynchronous Python FastAPI application utilizing Pydantic for validation, Uvicorn as the ASGI server, and HTTPX for calling LLM endpoints.

```text
CareerPilot/
├── frontend/             # React + Vite application
│   ├── src/              # Source code (Advisor, Roadmap, SkillGap, etc.)
│   ├── Dockerfile        # Production multi-stage Nginx build
│   └── nginx.conf        # Nginx configuration (Static serve + proxy pass)
│
├── backend/              # FastAPI application
│   ├── app/              # Python application source
│   ├── Dockerfile        # Production Python Uvicorn image
│   └── requirements.txt  # Python requirements
│
├── docker-compose.yml    # Main orchestration configuration
├── .gitignore            # Git exclusion rules
├── .env.example          # Application environment variables template
└── README.md             # This guide
```

---

## 2. Environment Variables

Create a `.env` file in the root directory by copying the template:

```bash
cp .env.example .env
```

Define the following environment variables:
*   `LLM_PROVIDER`: Set to `gemini` (recommended) or `openai`.
*   `LLM_MODEL`: Set to `gemini-2.5-flash` or similar.
*   `LLM_API_KEY`: Input your API key for the chosen LLM provider.
*   `CORS_ORIGINS`: JSON array of allowed origins (e.g. `["http://localhost:3000"]`).

---

## 3. Local Development (Without Docker)

You can run both services locally for faster development feedback loops:

### Running the Backend
From the `backend/` directory:
```bash
python -m venv venv
# Activate on Windows Powershell
.\venv\Scripts\Activate.ps1
# Install dependencies
pip install -r requirements.txt
# Copy local env template
cp .env.example .env
# [Populate your LLM_API_KEY in backend/.env]
# Run Uvicorn dev server
python -m app.main
```
The backend dev server runs at: `http://localhost:8000`

### Running the Frontend
From the `frontend/` directory:
```bash
npm install
npm run dev
```
The frontend dev server runs at: `http://localhost:5173`

---

## 4. Production Build & Run with Docker

To simulate a production-like environment locally:

### Prerequisites
1.  Install [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2.  Start Docker Desktop and ensure the engine is running.

### Orchestration Commands
Run these commands from the root directory containing `docker-compose.yml`:

```bash
# Build and start both containers in detached mode
docker compose up --build -d

# Show container runtime logs
docker compose logs -f

# Stop and remove the containers
docker compose down
```

Once running:
- **Frontend** is accessible at: `http://localhost:3000`
- **Backend API Docs** are accessible at: `http://localhost:8000/docs`
- **Health Check** is accessible at: `http://localhost:8000/api/health` (or proxied on `http://localhost:3000/api/health`)

---

## 5. Security & Deployment Considerations

### Secret Key Protection
- **No Client Leakage**: The frontend contains **zero** API keys or secret tokens. All LLM calls are routed through the backend.
- **Git Exclusions**: The `.env` file contains sensitive LLM API keys. It is actively excluded in `.gitignore` and must **never** be committed.
- **Docker Layer Security**: Do **not** copy the `.env` file inside the Dockerfile build process. Load it dynamically at runtime using Docker Compose's `env_file` block, or map it using AWS Parameter Store / AWS Secrets Manager in production.

### AWS Deployment Guidelines
- **AWS ECS (Elastic Container Service)**: Build the Dockerfiles, push them to AWS ECR (Elastic Container Registry), and deploy them as task definitions behind an Application Load Balancer.
- **AWS App Runner**: Deploy the backend container directly to App Runner. Deploy the frontend compiled static assets (`dist` folder) directly to an AWS S3 bucket configured for static website hosting behind an AWS CloudFront CDN distribution for low-latency delivery. Configure CloudFront to route `/api/*` requests to the App Runner service endpoint.
