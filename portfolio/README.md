# Ganesh Maurya — Portfolio

Personal portfolio website built with **React + FastAPI + MongoDB**, highlighting full-stack development experience and the complete Anthropic certification track.

## Project Structure

```
portfolio/
├── backend/                 # FastAPI server
│   ├── server.py            # Main app: /api/profile, /api/contact, Resend email
│   ├── requirements.txt     # Python dependencies
│   └── .env.example         # Env vars template
├── frontend/                # React 19 + Tailwind + Shadcn UI
│   ├── src/
│   │   ├── App.js
│   │   ├── lib/portfolioData.js        # All resume content (edit here)
│   │   └── components/
│   │       ├── portfolio/              # Hero, About, Skills, Experience, Projects, Certifications, Contact, Footer, Navbar
│   │       └── ui/                     # Shadcn UI primitives
│   ├── public/
│   │   └── resume.pdf       # Downloadable resume
│   ├── package.json
│   └── .env.example
└── README.md
```

## Local Setup

### Prerequisites
- Node.js 18+ and **yarn** (not npm)
- Python 3.11+
- MongoDB (local or hosted)

### 1. Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate    # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env         # then fill MONGO_URL, DB_NAME, etc.
uvicorn server:app --reload --port 8001
```

### 2. Frontend
```bash
cd frontend
yarn install
cp .env.example .env         # set REACT_APP_BACKEND_URL=http://localhost:8001
yarn start
```

Open http://localhost:3000

## Environment Variables

### `backend/.env`
```
MONGO_URL="mongodb://localhost:27017"
DB_NAME="portfolio_db"
CORS_ORIGINS="*"
RESEND_API_KEY=""                              # optional - get from resend.com/api-keys
RESEND_FROM_EMAIL="onboarding@resend.dev"
CONTACT_NOTIFICATION_TO="samratganeshmaurya194@gmail.com"
```

### `frontend/.env`
```
REACT_APP_BACKEND_URL=http://localhost:8001
WDS_SOCKET_PORT=443
```

## Edit Your Content
Almost all resume content lives in **`frontend/src/lib/portfolioData.js`**:
- `PROFILE` — name, tagline, bio
- `SKILLS`, `EXPERIENCE`, `PROJECTS`
- `ANTHROPIC_CERTS`, `OTHER_CERTS`
- `SOCIALS` — GitHub, LinkedIn, Resume URLs

Replace `resume.pdf` in `frontend/public/` to update the downloadable resume.

## API Endpoints
- `GET  /api/`           → health check
- `GET  /api/profile`    → profile JSON
- `POST /api/contact`    → submit contact message (saves to MongoDB + emails via Resend if configured)
- `GET  /api/contact`    → list all messages

## Built With
React 19 · Tailwind · Shadcn UI · Lucide Icons · Sonner · FastAPI · Motor · MongoDB · Resend

— Ganesh Maurya
