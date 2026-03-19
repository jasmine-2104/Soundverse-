# Soundverse — For You Playlist (Mock)

Implements a 2-stage “For You” playlist pipeline for a GenAI music platform:

- Stage 1: retrieval (cosine similarity ANN mock) from a catalog → 500 candidates
- Stage 2: re-ranking (weighted matrices) → shape/diversify → top 30

## Structure

- `backend/`: Express API + services (`vectorSearch`, `scoringEngine`, `playlistShaper`)
- `frontend/`: React + Tailwind UI (dark theme) with mood selector + “Why this song?”

## Quickstart

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API

- `POST /playlist/for-you` → `{ userId, mood, context }` → top 30 + explanations
- `POST /user/like/:trackId` → `{ userId, liked }` recomputes user DNA vector
- `GET /user/profile/:userId` → user profile (likes + derived DNA)

