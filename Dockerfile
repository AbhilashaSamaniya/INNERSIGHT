 #Lightweight Python base
FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Workdir inside container
WORKDIR /app

# System deps
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Install Python deps (no requirements.txt to keep this self-contained)
RUN pip install --no-cache-dir \
    fastapi==0.115.2 \
    uvicorn[standard]==0.30.6 \
    python-dotenv==1.0.1 \
    aiohttp==3.10.5

# Copy project files
COPY backend/ ./backend/
COPY frontend/ ./frontend/
# Optional: include initial data file if present
COPY backend/data/ ./backend/data/

# Expose port
EXPOSE 8000

# Default env
ENV PORT=8000

# Run the app
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
