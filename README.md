# 🛡️ SafeShield AI
### *Protecting Citizens from Fraud, Counterfeit Products and Digital Arrest Scams using AI*

> **EY Hackathon Project** | Problem Statement: AI for Digital Public Safety: Defeating Counterfeiting, Fraud & Digital Arrest Scams

---

## 🌟 Overview

SafeShield AI is a production-quality web application that uses **Google Gemini AI** to help Indian citizens detect and protect themselves from:

- 📱 **Scam Messages** (OTP fraud, phishing, KYC scams, lottery fraud)
- 🚔 **Digital Arrest Scams** (fake CBI/Police/ED calls on video)
- 📦 **Counterfeit Products** (fake branded goods)
- 💬 **Cyber Safety Q&A** (AI chatbot for fraud awareness)

---

## 🚀 Features

| Feature | Description |
|---|---|
| 🔍 **Scam Analyzer** | AI detects scam probability in SMS/email/WhatsApp messages |
| 🚔 **Arrest Detector** | Identifies digital arrest scam patterns with emergency steps |
| 📦 **Counterfeit Checker** | Assesses product authenticity risk with verification tips |
| 🤖 **AI Chatbot** | Answers cyber safety questions using Gemini AI |
| 📊 **Dashboard** | Real-time analytics with pie charts & bar charts |
| 📄 **PDF Reports** | Downloadable evidence reports for police/bank complaints |

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Glassmorphism), Vanilla JavaScript
- **Backend**: Python Flask
- **Database**: SQLite
- **AI**: Google Gemini API (gemini-1.5-flash) + Keyword fallback
- **Charts**: Chart.js
- **PDF**: ReportLab

---

## ⚡ Quick Start

### 1. Clone / Navigate to project
```bash
cd SafeShield-AI
```

### 2. Create virtual environment
```bash
python -m venv venv
source venv/bin/activate        # Mac/Linux
venv\Scripts\activate           # Windows
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Set up environment variables
```bash
cp .env.example .env
# Edit .env and add your Gemini API key
```

Get your free Gemini API key at: https://aistudio.google.com/app/apikey

### 5. Run the app
```bash
python app.py
```

### 6. Open browser
```
http://localhost:5000
```

---

## 📁 Project Structure

```
SafeShield-AI/
│
├── app.py                    # Flask backend (all routes & API)
├── requirements.txt          # Python dependencies
├── database.db               # SQLite database (auto-created)
├── .env.example              # Environment variable template
├── README.md
│
├── templates/
│   ├── index.html            # Home page
│   ├── analyzer.html         # Scam Message Analyzer
│   ├── arrest_detector.html  # Digital Arrest Detector
│   ├── counterfeit.html      # Counterfeit Product Checker
│   ├── chatbot.html          # AI Cyber Safety Chatbot
│   ├── dashboard.html        # Analytics Dashboard
│   └── report.html           # PDF Report Generator
│
├── static/
│   ├── style.css             # Premium dark theme CSS
│   ├── script.js             # All frontend JavaScript
│   └── images/               # Static images
│
└── models/                   # Future ML model files
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Home page |
| GET | `/analyzer` | Scam analyzer page |
| GET | `/arrest-detector` | Arrest detector page |
| GET | `/counterfeit` | Counterfeit checker page |
| GET | `/chatbot` | AI chatbot page |
| GET | `/dashboard` | Analytics dashboard |
| GET | `/report` | Report generator page |
| POST | `/api/analyze-scam` | Analyze message for scam |
| POST | `/api/detect-arrest` | Detect digital arrest scam |
| POST | `/api/check-counterfeit` | Check product authenticity |
| POST | `/api/chatbot` | Chat with AI assistant |
| GET | `/api/dashboard-stats` | Get analytics data |
| POST | `/api/generate-report` | Generate PDF report |

---

## 🎯 AI Detection Logic

### Risk Levels
| Level | Description |
|-------|-------------|
| 🔴 HIGH | Contains OTP requests, police threats, payment demands, KYC alerts |
| 🟡 MEDIUM | Contains urgency, verification requests, suspicious links |
| 🟢 LOW | No suspicious patterns detected |

### High-Risk Keywords
`OTP`, `CBI`, `Police`, `Transfer money`, `KYC expired`, `Aadhaar suspended`, `Account blocked`, `Arrest warrant`, `Cybercrime`, `FIR`, `Enforcement Directorate`

### Fallback System
When Gemini API is unavailable, the system uses a keyword-based detection engine as fallback — ensuring 100% uptime.

---

## 🔒 Privacy & Security

- No personal data is stored permanently
- Input text is stored only for analytics (scan type + risk level)
- All API calls are server-side (API key never exposed to client)
- SQLite database is local only

---

## 🆘 Emergency Contacts

| Resource | Contact |
|----------|---------|
| Cyber Crime Helpline | **1930** |
| Online Complaint | **cybercrime.gov.in** |
| Report Fraud SMS | Forward to **1909** |

---

## 🔮 Future Roadmap

- [ ] Voice scam detection (audio analysis)
- [ ] Screenshot/image analysis for fake messages
- [ ] Hindi language support
- [ ] Browser extension for real-time protection
- [ ] Mobile app (React Native)
- [ ] Deepfake video call detection

---

## 👥 Team

Built for **EY Hackathon 2024** – AI for Digital Public Safety

---

## 📜 License

MIT License – Built for public good and digital safety awareness.

---

*SafeShield AI © 2024 | Made with ❤️ for India's Digital Safety*
