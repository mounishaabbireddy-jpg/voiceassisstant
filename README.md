# Aarogya Mesa – Professional Hospital Management & Gemini AI Healthcare Communication Platform

**Tagline:** మీ స్వరం, మీ ఆరోగ్యం (Your Voice, Your Health)  
**Live Deployment (Vercel):** https://aarogyamesa.vercel.app

A multilingual hospital communication and management platform connecting Patients, Doctors, Hospital Administrators, and Receptionists. Powered by Google Gemini AI.

## Features

### 🏥 Hospital Dashboard (Admin)
- Real-time statistics: total patients, today's consultations, pending reviews, completed consultations, active consultations, emergency alerts
- Recent patient activity feed
- Pending consultation queue with status tracking
- Emergency alert panel with severity indicators
- Quick actions for common administrative tasks
- AI status monitoring (Gemini API configuration)

### 👨‍⚕️ Doctor Dashboard
- Consultation queue with patient prioritization
- Patient symptom summaries (original statement + English clinical summary)
- Doctor response composer with voice/text input
- Structured medicine entry (name, dosage, timing, duration preserved exactly)
- AI-powered translation to Telugu, Tamil, Hindi, and simple English
- Editable translation preview with ambiguous flag detection
- Approval workflow before sharing with patient

### 🗣️ Patient Voice Assistant
- Multilingual support: Telugu, Tamil, Hindi, English
- Voice recording with browser SpeechRecognition (te-IN, ta-IN, hi-IN, en-IN)
- Text input fallback
- Smart follow-up questions (max 3, context-aware)
- AI-powered symptom analysis via Google Gemini
- Bilingual summary review (Telugu + English) before doctor submission
- Emergency detection with immediate red alert and 112 emergency number

### 👤 Patient Profile & History
- Patient registration with unique ID generation
- Medical history, allergies, medications, conditions
- Conversation history with consultation records
- Doctor advice playback with text-to-speech
- PDF export of consultation records

### 🏢 Hospital Administration
- Patient directory management (search, filter, delete)
- Doctor & staff management (add, toggle status)
- Hospital settings (name, branch code, emergency helpline)
- Consultation management with status filters
- Demo mode with simulated data

## Tech Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS with custom medical color palette
- **Routing:** React Router v6
- **State:** React Context + localStorage (prototype)
- **AI:** Google Gemini API (@google/genai SDK)
- **API:** Vercel-compatible serverless functions
- **Icons:** Lucide React
- **Fonts:** Inter + Noto Sans Telugu

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Green | #087B50 | Primary actions, headers |
| Deep Green | #064E3B | Dark backgrounds, text |
| Emerald | #10A66A | Accents, success states |
| Emergency Red | #C62828 | Alerts, emergencies |
| Soft Red | #FCE8E8 | Emergency backgrounds |
| Mint | #DDF3E5 | Cards, light backgrounds |
| Warm White | #FFF8F2 | Page backgrounds |
| Text | #24352D | Primary text |
| Secondary Text | #68776D | Secondary text |
| Light Gold | #E8C477 | Warnings, highlights |

## Project Structure

```
src/
├── api/                    # Vercel serverless functions
│   ├── gemini/
│   │   ├── health.ts       # API health check
│   │   ├── summarize.ts    # Patient symptom summarization
│   │   ├── translate.ts    # Doctor instruction translation
│   │   └── chat.ts         # Voice transcription & chat
│   └── ...
├── components/             # Reusable UI components
├── context/                # React Context providers
├── layouts/                # Page layouts (MainLayout, HospitalLayout)
├── pages/                  # Page components
├── services/               # Business logic services
├── types/                  # TypeScript interfaces
└── utils/                  # Helpers & translations
```

## Setup Instructions

### 1. Prerequisites
- Node.js 18+
- npm or yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Google Gemini API

**Local Development:**
1. Copy `.env.example` to `.env.local`
2. Get your API key from [Google AI Studio](https://aistudio.google.com/apikey)
3. Add to `.env.local`:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

**Production (Vercel):**
1. Go to Vercel Project Settings → Environment Variables
2. Add:
   - Name: `GEMINI_API_KEY`
   - Value: Your Gemini API key
3. Redeploy

### 4. Run Development Server
```bash
npm run dev
```
Opens at http://localhost:5173

### 5. Build for Production
```bash
npm run build
```
Output in `dist/` directory.

## Demo Mode

The application works without a Gemini API key in demo mode:
- Visit `/voice?demo=normal` for normal patient flow
- Visit `/voice?demo=emergency` for emergency detection demo
- All AI responses are simulated (clearly labeled "DEMO DATA")
- Local keyword-based emergency detection still active

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/gemini/health` | GET | Check Gemini API configuration |
| `/api/gemini/summarize` | POST | Analyze patient symptoms → structured summary |
| `/api/gemini/translate` | POST | Translate doctor instructions to 4 languages |
| `/api/gemini/chat` | POST | Voice transcription & text chat |

## Security & Privacy

- **API Keys:** Never exposed to frontend; server-side only
- **No Audio Storage:** Raw audio never saved by default
- **LocalStorage:** Prototype only — not encrypted clinical storage
- **Consent:** Explicit patient approval before sharing with doctor
- **Demo Data:** Clearly labeled, never presented as real AI output

**⚠️ Production Requirements:**
- Secure backend database with encryption
- Authentication & RBAC authorization
- Audit logging
- DPDP Act compliance (India)
- HIPAA-equivalent safeguards

## Multilingual Support

| Language | Code | Speech Recognition | Text-to-Speech |
|----------|------|-------------------|----------------|
| Telugu | te | te-IN | te-IN |
| Tamil | ta | ta-IN | ta-IN |
| Hindi | hi | hi-IN | hi-IN |
| English | en | en-IN | en-IN |

## Workflow

```
Patient Registration
    → Symptom Submission (Voice/Text)
    → Gemini Understanding
    → Follow-up Questions (max 3)
    → English Doctor Summary
    → Patient Approval
    → Doctor Review
    → Doctor Instructions
    → Gemini Translation (TE/TA/HI/EN)
    → Doctor Translation Approval
    → Patient Receives Instructions (Text + Voice)
    → Consultation History Saved
```

## License

Proprietary — Aarogya Mesa Healthcare Platform