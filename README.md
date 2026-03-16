# ScanCircle 💘

A shared matchmaking wall where anyone can scan a QR code, add their profile, and see everyone else's profiles in real-time.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite + TailwindCSS + Framer Motion |
| Backend | Node.js + Express + Socket.io |
| Database | MongoDB (Atlas free tier) |
| Image Upload | Multer (local storage) |
| QR Code | react-qr-code |

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- MongoDB running locally OR a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI
npm install
npm start
```

The backend runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Deployment (Free Tier)

### Backend → Render (Free)

1. Push to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your repo, set root directory to `backend`
4. Set environment variables:
   - `MONGODB_URI` — your MongoDB Atlas connection string
   - `CLIENT_URL` — your Vercel frontend URL (e.g. `https://your-app.vercel.app`)
5. Deploy (free plan)

### Frontend → Vercel (Free)

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your repo, set root directory to `frontend`
3. Set environment variable:
   - `VITE_API_URL` — your Render backend URL (e.g. `https://your-api.onrender.com`)
   - `VITE_APP_URL` — your Vercel frontend URL (for QR code)
4. Deploy (free plan)

### MongoDB → Atlas (Free)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free M0 cluster (512MB, always free)
3. Create a database user and whitelist `0.0.0.0/0`
4. Copy the connection string and use it as `MONGODB_URI`

## Features

- ✅ ScanCircle entry point via QR
- ✅ Profile submission (name, gender, Instagram, profile picture)
- ✅ Real-time profile wall via Socket.io
- ✅ Modern glassmorphism UI with Framer Motion animations
- ✅ Mobile-first responsive design
- ✅ No login required
- ✅ 100% free to deploy
