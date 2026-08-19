# Stage 1: Build the React frontend
FROM node:20-alpine AS frontend-builder
WORKDIR /frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
# Build the frontend. VITE_API_BASE_URL is left empty so it uses relative paths (same origin proxying).
RUN npm run build

# Stage 2: Build the FastAPI backend and bundle frontend
FROM python:3.11-slim
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
WORKDIR /app

# Install backend dependencies
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend source
COPY backend/ .

# Copy built frontend static files to backend/static
COPY --from=frontend-builder /frontend/dist ./static

# Expose port (default 8000)
EXPOSE 8000

# Run Uvicorn server respecting the PORT environment variable
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
