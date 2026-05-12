from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import html
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend email config (optional — gracefully degrades if no key)
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '').strip()
RESEND_FROM_EMAIL = os.environ.get('RESEND_FROM_EMAIL', 'onboarding@resend.dev').strip()
CONTACT_NOTIFICATION_TO = os.environ.get('CONTACT_NOTIFICATION_TO', '').strip()
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

app = FastAPI(title="Ganesh Maurya Portfolio API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    subject: Optional[str] = Field(default=None, max_length=200)
    message: str = Field(min_length=1, max_length=4000)


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    email: str
    subject: Optional[str] = None
    message: str
    created_at: str


class ProfileResponse(BaseModel):
    name: str
    title: str
    location: str
    email: str
    phone: str
    summary: str
    available_for: List[str]


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Ganesh Maurya Portfolio API", "status": "live"}


@api_router.get("/profile", response_model=ProfileResponse)
async def get_profile():
    return ProfileResponse(
        name="Ganesh Maurya",
        title="Full-Stack Developer · AI Builder",
        location="Jabalpur, MP, India",
        email="samratganeshmaurya194@gmail.com",
        phone="+91 8305469784",
        summary=(
            "Final-year B.Tech Computer Engineering student (graduating June 2026) "
            "with hands-on experience building full-stack web applications using "
            "JavaScript, Node.js, and MySQL. I ship production-grade responsive "
            "websites and AI-powered tools — recently completing the entire "
            "Anthropic certification track."
        ),
        available_for=[
            "Full Stack Developer Intern",
            "AI Engineer Intern",
            "Freelance Web Projects",
        ],
    )


async def _send_contact_email(doc: dict) -> None:
    """Send notification email via Resend. Degrades silently if not configured."""
    if not RESEND_API_KEY or not CONTACT_NOTIFICATION_TO:
        return
    safe = {k: html.escape(str(doc.get(k) or "")) for k in ("name", "email", "subject", "message")}
    subject_line = f"[Portfolio] New message from {safe['name']}"
    if safe["subject"]:
        subject_line += f" — {safe['subject']}"
    html_body = f"""
    <div style="font-family:Arial,sans-serif;background:#0a0a0a;color:#fafafa;padding:24px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:0 auto;background:#121212;border:1px solid #27272a;">
        <tr><td style="padding:24px 28px;border-bottom:1px solid #27272a;">
          <div style="color:#D97757;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-family:monospace;">// new contact message</div>
          <div style="color:#fafafa;font-size:22px;font-weight:800;margin-top:6px;">Portfolio inbox</div>
        </td></tr>
        <tr><td style="padding:24px 28px;">
          <p style="margin:0 0 6px;color:#a1a1aa;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;">From</p>
          <p style="margin:0 0 18px;color:#fafafa;font-size:16px;"><strong>{safe['name']}</strong> &lt;{safe['email']}&gt;</p>
          <p style="margin:0 0 6px;color:#a1a1aa;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;">Subject</p>
          <p style="margin:0 0 18px;color:#fafafa;font-size:16px;">{safe['subject'] or '<em style="color:#71717a;">(no subject)</em>'}</p>
          <p style="margin:0 0 6px;color:#a1a1aa;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;">Message</p>
          <div style="white-space:pre-wrap;color:#e4e4e7;font-size:15px;line-height:1.6;background:#0a0a0a;border-left:3px solid #D97757;padding:14px 16px;">{safe['message']}</div>
        </td></tr>
        <tr><td style="padding:16px 28px;border-top:1px solid #27272a;color:#71717a;font-size:11px;font-family:monospace;">
          received {doc.get('created_at')} · id {doc.get('id')}
        </td></tr>
      </table>
    </div>
    """
    params = {
        "from": RESEND_FROM_EMAIL,
        "to": [CONTACT_NOTIFICATION_TO],
        "reply_to": doc.get("email"),
        "subject": subject_line,
        "html": html_body,
    }
    try:
        await asyncio.to_thread(resend.Emails.send, params)
    except Exception as e:
        logging.getLogger(__name__).warning(f"Resend email failed (non-fatal): {e}")


@api_router.post("/contact", response_model=ContactMessage, status_code=201)
async def create_contact(payload: ContactCreate):
    doc = {
        "id": str(uuid.uuid4()),
        "name": payload.name.strip(),
        "email": payload.email,
        "subject": (payload.subject or "").strip() or None,
        "message": payload.message.strip(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.contact_messages.insert_one(doc.copy())
    await _send_contact_email(doc)
    return ContactMessage(**doc)


@api_router.get("/contact", response_model=List[ContactMessage])
async def list_contacts(limit: int = 100):
    items = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    return [ContactMessage(**i) for i in items]


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check.get('timestamp'), str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
