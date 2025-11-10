# Auth Project Template (BE + FE)

## Backend (BE)
- Location: ./BE
- Instructions:
  1. copy `.env.example` to `.env` and edit DB_URI and secrets
  2. cd BE && npm install
  3. npm run dev

## Frontend (FE)
- Location: ./FE
- Instructions:
  1. cd FE && npm install
  2. npm run dev
  3. Frontend runs on http://localhost:5173 and will call backend at http://localhost:3000

This template contains:
- Register / Login / Refresh token / Logout / Get profile
- Shared axios interceptor that refreshes token automatically and redirect to login when refresh fails

//////////////////////////////////////////////////////////////////////////////////////////////////////////
Cài yarn:
Cài: npm install -g yarn
Kiểm tra: yarn -v
Instail yarn: yarn install

