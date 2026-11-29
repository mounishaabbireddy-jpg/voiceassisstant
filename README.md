# Aarogya Mesa — మీ స్వరం, మీ ఆరోగ్యం

**Live Prototype (Vercel):** https://aarogyamesa.vercel.app  
**Demo Video (YouTube):** https://youtu.be/uwXHiEPE2m0

**Aarogya Mesa** is a multilingual two-way healthcare communication and hospital management prototype built for **Telugu, Tamil, Hindi, and English**-speaking elderly and rural patients, doctors, and hospital administrators.

> **Disclaimer:** Aarogya Mesa is a hackathon communication prototype — **not** a medical diagnosis tool, clinical decision system, or replacement for professional medical advice.

---

## Features

- **Patient Portal (`/`, `/voice`, `/profile`, `/history`, `/advice`)**:
  - Multilingual interface (`te` default, `ta`, `hi`, `en`)
  - Voice input (Web `SpeechRecognition` + `MediaRecorder` / Gemini fallback) and manual **Type Instead** mode
  - Smart follow-up agent (maximum 3 non-redundant questions, supports `"తెలియదు"` / skip)
  - Editable bilingual summaries (Telugu & English) with explicit patient approval before sharing
  - **Doctor's Advice** playback in both **Telugu + English** (`/api/tts` + `en-IN` speech synthesis) and PDF export (`jsPDF`)
- **Doctor Workspace (`/doctor`)**:
  - Consultation queue, original patient statement, structured English summary, and `en-IN` audio playback
  - Doctor voice/text instruction composer, exact medicine/dosage/timing/duration rows
  - AI translation preview (Telugu, Tamil, Hindi, Simple English) with explicit doctor approval workflow
- **Hospital Administrator (`/admin`)**:
  - Live local stats (total patients, today's visits, pending reviews, completed consultations, emergency alerts)
  - Patient directory search/deletion, doctor/staff management, consultation filters, and hospital settings
- **Emergency Safety System**:
  - Independent rule-based + AI red-flag checks immediately interrupt normal flow and display India's emergency helpline **112**
- **One-Click Hackathon Demo Mode**:
  - Works completely without API keys (`Normal Patient Demo` & `Emergency Demo`)

---

## Technologies Used

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, React Router v6, Lucide React, jsPDF
- **Backend (Serverless)**: Vercel Serverless Functions (`api/gemini/*.ts`, `api/tts.ts`)
- **AI & Voice**: Google Gemini (`gemini-3.8-flash`), Browser `SpeechRecognition` & `SpeechSynthesis`, `/api/tts`
- **Containerization**: Docker + Docker Compose (port `3000`)

---

## How to Run Using Docker (One Command)

The application starts and displays its main screen on port `3000` without requiring any `.env` file or API keys:

```bash
docker compose up --build
```

Then open **http://localhost:3000** in your browser.

---

## How to Run Locally (Without Docker)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (works without `.env`):
   ```bash
   npm run dev
   ```
3. Or build and preview the production bundle on port `3000`:
   ```bash
   npm run build
   npx vite preview --host 0.0.0.0 --port 3000
   ```

---

## Environment Variables & API Key Configuration

1. Copy `.env.example` to `.env.local` (never commit `.env.local` or real keys):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
2. On **Vercel**, add `GEMINI_API_KEY` under **Project Settings → Environment Variables**.
3. If `GEMINI_API_KEY` is not set, the app opens normally, displays a clear `"Gemini API key is not configured..."` status, and runs all Demo Mode and local fallback features without crashing.

---

## Screenshots

- **Home & Patient Portal (`/`)**: Green & Red healthcare UI with language selector, `Start Speaking`, `Type Instead`, and one-click demos.
- **Voice Assistant (`/voice`)**: Live microphone recording, editable transcript, follow-up questions, and bilingual summary.
- **Doctor Workspace (`/doctor`)**: Clinical summary, `en-IN` audio playback, medicine dosage builder, and translation approval.
- **Doctor's Advice (`/advice`)**: `Play Both (తెలుగు + English)` voice playback and patient understanding confirmation.
- **Hospital Admin (`/admin`)**: Hospital metrics, consultation filters, patient directory, and staff management.

---

## Project Limitations

- **Prototype Storage**: Uses browser `localStorage`, which is **not** encrypted clinical storage.
- **Simulated Auth**: Role selection (`Patient`, `Doctor`, `Administrator`, `Staff`) is a demo switcher, not production RBAC authentication.
- **Clinical Validation**: Emergency detection, symptom extraction, and translations are prototypes and require clinical validation before real medical use.
