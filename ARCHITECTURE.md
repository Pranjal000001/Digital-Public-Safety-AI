# 🏗️ SafeShield AI – System Architecture

## High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         SAFESHIELD AI PLATFORM                      │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                    PRESENTATION LAYER                        │   │
│  │                                                              │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │   │
│  │  │  Home    │  │  Scam    │  │  Arrest  │  │Counterfeit│   │   │
│  │  │  Page    │  │ Analyzer │  │ Detector │  │  Checker  │   │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │   │
│  │  │ Chatbot  │  │Dashboard │  │  Report  │                  │   │
│  │  │  Page    │  │  Page    │  │  Page    │                  │   │
│  │  └──────────┘  └──────────┘  └──────────┘                  │   │
│  │                                                              │   │
│  │     HTML5 + CSS3 (Glassmorphism) + Vanilla JavaScript       │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              │ HTTP/REST                            │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                    APPLICATION LAYER                         │   │
│  │                    Python Flask App                          │   │
│  │                                                              │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐            │   │
│  │  │ /api/      │  │ /api/      │  │ /api/      │            │   │
│  │  │analyze-scam│  │detect-     │  │check-      │            │   │
│  │  │            │  │arrest      │  │counterfeit │            │   │
│  │  └────────────┘  └────────────┘  └────────────┘            │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐            │   │
│  │  │ /api/      │  │ /api/      │  │ /api/      │            │   │
│  │  │ chatbot    │  │dashboard-  │  │generate-   │            │   │
│  │  │            │  │stats       │  │report      │            │   │
│  │  └────────────┘  └────────────┘  └────────────┘            │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                     │                    │                          │
│         ┌───────────┘                    └──────────────┐          │
│         ▼                                               ▼           │
│  ┌──────────────────────┐         ┌──────────────────────────────┐ │
│  │     AI LAYER         │         │      DATA LAYER              │ │
│  │                      │         │                              │ │
│  │  ┌────────────────┐  │         │  ┌────────────────────────┐ │ │
│  │  │  Gemini API    │  │         │  │     SQLite Database    │ │ │
│  │  │ (Primary AI)   │  │         │  │                        │ │ │
│  │  │                │  │         │  │  scans table           │ │ │
│  │  │ gemini-1.5-    │  │         │  │  ├── id                │ │ │
│  │  │    flash       │  │         │  │  ├── scan_type         │ │ │
│  │  └────────────────┘  │         │  │  ├── input_text        │ │ │
│  │                      │         │  │  ├── risk_level        │ │ │
│  │  ┌────────────────┐  │         │  │  ├── confidence_score  │ │ │
│  │  │  Keyword-Based │  │         │  │  ├── result_json       │ │ │
│  │  │  Fallback AI   │  │         │  │  └── created_at        │ │ │
│  │  │  (Offline)     │  │         │  │                        │ │ │
│  │  └────────────────┘  │         │  │  reports table         │ │ │
│  └──────────────────────┘         │  └────────────────────────┘ │ │
│                                   │                              │ │
│                                   │  ┌────────────────────────┐ │ │
│                                   │  │    ReportLab PDF       │ │ │
│                                   │  │    Generator           │ │ │
│                                   │  └────────────────────────┘ │ │
│                                   └──────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
User Input
    │
    ▼
[Frontend JS]
    │ fetch() POST /api/...
    ▼
[Flask Route Handler]
    │
    ├──── Try Gemini API ──────────► [Gemini 1.5 Flash]
    │         │                              │
    │         │ (if API fails)               │ JSON response
    │         ▼                              │
    │    [Keyword Fallback] ◄────────────────┘
    │         │
    │         ▼
    │    Parse & Validate JSON
    │         │
    ├──── Save to SQLite (scan log)
    │         │
    │         ▼
    │    Return JSON to Frontend
    │
    ▼
[Frontend JS renders result]
    │
    ├── Risk badge + confidence bar
    ├── Reasons / Tips / Instructions
    └── Download Report button
              │
              ▼ (optional)
      [POST /api/generate-report]
              │
              ▼
      [ReportLab PDF generation]
              │
              ▼
      [PDF file download]
```

## Technology Stack

```
┌─────────────────────────────────────────────────────┐
│                  TECH STACK                         │
│                                                     │
│  Frontend          Backend         AI & Data        │
│  ─────────         ───────         ─────────        │
│  HTML5             Python 3.10+    Gemini API       │
│  CSS3              Flask 3.0       Keyword Engine   │
│  JavaScript        Flask-CORS      SQLite           │
│  Chart.js          python-dotenv   ReportLab        │
│  Glassmorphism     Werkzeug        google-genai     │
│                                                     │
│  Design             Security                        │
│  ──────             ────────                        │
│  Dark Theme         Server-side AI calls            │
│  Gradient BG        No key exposure                 │
│  Responsive         Input validation                │
│  Animations         CORS enabled                    │
└─────────────────────────────────────────────────────┘
```
