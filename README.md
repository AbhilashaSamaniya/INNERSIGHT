# Mental Health Companion Bot

A beginner-friendly, production-structured web app with a FastAPI backend and a simple HTML/CSS/JS frontend.

- Chat with an empathetic companion (Agora AI integration with graceful fallback)
- Mood tracking stored in JSON
- Guided breathing exercise
- Resources for mental health support

## Project Structure

- frontend/
  - index.html
  - style.css
  - script.js
- backend/
  - main.py (FastAPI app, routes, static serving)
  - agora.py (Agora AI helper)
  - mood.py (JSON mood storage)
  - breathing.py (exercise plan)
  - data/mood.json (data file)
- .env (environment variables)
- Dockerfile (backend + static serving)
- docker-compose.yml (local dev with reload)

## 1. Run locally

Prereqs: Python 3.11+

1. Create and activate a virtual environment (recommended)
```
python -m venv .venv
.venv\Scripts\activate  # Windows
```
2. Install dependencies
```
pip install fastapi==0.115.2 uvicorn[standard]==0.30.6 python-dotenv==1.0.1 aiohttp==3.10.5
```
3. Configure environment
- Copy your Agora API key to `.env` as `AGORA_API_KEY=...`

4. Start the server
```
python -m uvicorn backend.main:app --reload
```
5. Open the app
- Visit http://127.0.0.1:8000/ in your browser

Notes:
- Frontend is served by FastAPI. Static files at `/static`.
- Without an Agora key or if the API is unreachable, the chat falls back to an offline supportive message.

## 2. Run with Docker

Build and run with Docker Compose (hot reload):
```
docker compose up --build
```
Open http://localhost:8000/

## 3. Deploy on Windsurf

- Ensure your workspace contains this project.
- Add `AGORA_API_KEY` in `.env` (or set in deployment environment variables).
- Build container image (optional):
```
docker build -t mental-health-companion .
```
- Deploy using your Windsurf deployment provider’s container settings, exposing port 8000. The container’s CMD runs:
```
uvicorn backend.main:app --host 0.0.0.0 --port 8000
```
- Serve frontend from the same service via FastAPI static files at `/static` and `/`.

## 4. Configure Agora API Key

- Sign up for Agora AI and obtain an API key.
- Set the key in `.env`:
```
AGORA_API_KEY=your_key_here
```
- Optional overrides:
```
AGORA_MODEL=agora-chat-1
AGORA_API_URL=https://api.agora.ai/v1/chat
```
- Restart the app after changing `.env`.

## 5. How the chatbot architecture works

- The frontend sends requests to:
  - `POST /chat` with `{ user_message }` → backend calls Agora via `agora.py` and returns `reply`.
  - `POST /mood` with `{ mood, note }` → backend saves entry to `backend/data/mood.json`.
  - `GET /breathing` → returns the predefined exercise steps.
- The backend loads a system prompt: “You are an empathetic mental health companion. Respond with calm, supportive, and non-judgmental tone.”
- If the Agora call fails or no key is provided, the backend returns a calm fallback message.

## 6. Production notes

- Add proper logging and error handling as needed.
- Consider moving mood storage to a database (SQLite/Postgres) for multi-user deployments.
- Keep your API keys secure and avoid committing them to version control.

---

This app is for educational use and support; it’s not a substitute for professional help.

