# Aarogya Mesa — 3-Minute YouTube Demo Video Script

**Target Length:** ~2 minutes 45 seconds (under 3:00 limit)  
**Setup:** Open `https://aarogyamesa.vercel.app` (or `http://localhost:3000`) in Chrome.

---

### [0:00 – 0:25] Introduction & Problem
- **Screen:** Home Page (`/`) showing **"ఆరోగ్య మేసా – మీ స్వరం, మీ ఆరోగ్యం"**.
- **Narration:**  
  *"Hi everyone, this is Aarogya Mesa — 'Your Voice, Your Health'. Millions of elderly and rural patients in India struggle to explain their symptoms to doctors in English, and later struggle to understand English prescriptions. Aarogya Mesa bridges this two-way gap using voice and AI."*

### [0:25 – 1:10] Patient → Doctor Workflow (Normal Demo + Voice)
- **Action:** Show the 4 language buttons (`తెలుగు`, `தமிழ்`, `हिन्दी`, `English`). Click **Start Speaking** (`/voice`) to show the microphone + **Type Instead** fallback, then click **Normal Patient Demo** (`/?demo=normal`).
- **Narration:**  
  *"Patients can speak in Telugu, Tamil, Hindi, or English, or type if needed. Here, a patient says in Telugu: 'I have had fever, headache, and body pain for two days.' Aarogya Mesa extracts the symptoms, asks up to 3 simple follow-up questions—allowing 'I don't know' or skip—and generates an editable bilingual summary in both Telugu and English. Notice the clear disclaimer: this is not a diagnosis."*
- **Action:** Click **Approve & Send to Doctor**.

### [1:10 – 1:45] Emergency Safety System
- **Action:** Go back to Home and click **Emergency Demo** (`/voice?demo=emergency`).
- **Narration:**  
  *"Safety comes first. If a patient mentions red-flag symptoms like severe chest pain, our rule-based safety system immediately interrupts the AI flow, displays a full-screen red emergency warning in both Telugu and English, and provides a one-tap call to India's emergency number 112."*

### [1:45 – 2:25] Doctor → Patient & Bilingual Voice Playback
- **Action:** Open **Doctor Workspace** (`/doctor`), click **Listen (en-IN)**, review medicines (`Paracetamol 500mg`), click **Translate with AI**, and click **Approve & Share with Patient** → **Listen & View Patient Advice** (`/advice`). Click **Play Both (తెలుగు + English)**.
- **Narration:**  
  *"In the Doctor Workspace, the doctor hears the patient's summary in Indian English, enters exact medicines and dosages, previews the Telugu translation, and must explicitly approve before sharing. On the Patient Advice screen, the elderly patient can tap 'Play Both' to hear their treatment and medicine timings spoken clearly in both Telugu and English, export a PDF, or ask a clarification question by voice."*

### [2:25 – 2:45] Hospital Admin & Closing
- **Action:** Briefly open **Hospital Admin** (`/admin`) showing stats, consultation filters, and patient directory.
- **Narration:**  
  *"Finally, the Hospital Admin dashboard tracks consultations, emergencies, patients, and staff. Even without API keys, Aarogya Mesa starts cleanly with Docker and falls back gracefully so rural clinics are never blocked. Thank you!"*
