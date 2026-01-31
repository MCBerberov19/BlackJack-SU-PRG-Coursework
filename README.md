# Blackjack Project

## Requirements
- Python 3.10+ (recommended)
- Node.js 18+ and npm

## Backend (FastAPI)
From the repo root:
1. Create and activate a virtual environment.
2. Install dependencies:
   - `pip install -r backend/requirements.txt`
3. Run the API:
   - `uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000`

The API will be available at http://localhost:8000.

## Frontend (Vite + React)
From the repo root:
1. Install dependencies:
   - `npm install --prefix frontend`
2. Start the dev server:
   - `npm run --prefix frontend dev`

The app will be available at http://localhost:5173.

## Notes
- The backend uses a local SQLite database file (blackjack.db) created in the backend folder.
- CORS is configured to allow requests from http://localhost:5173.
