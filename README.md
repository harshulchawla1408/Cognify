# 🧠 Cognify – AI Workflow Builder

Cognify is a full-stack AI-powered workflow builder where users can create, configure, and run workflows using components like **User Query**, **Knowledge Base**, **LLM Engine**, and **Output**.  
It supports chat-based interaction and document handling with an easy-to-use frontend and a scalable backend.

---

## 🚀 Features
- Workflow canvas built using **React Flow**
- Chat interface for interacting with AI
- Document upload & knowledge base integration
- LLM support (Google Gemini / OpenAI)
- Backend powered by **FastAPI**
- Vector database support with **ChromaDB**
- Modular project structure (clean separation of concerns)

---

## 📂 Project Structure

Cognify/
│── backend/
│ │── app/
│ │ │── routers/ # API endpoints (workflow, documents)
│ │ │── services/ # Business logic (LLM, embeddings, pdf utils)
│ │ │── models/ # Database models
│ │ │── main.py # FastAPI entry point
│ │ │── config.py # Environment config
│ │ └── chroma_db/ # Vector DB files
│ │── requirements.txt # Backend dependencies
│ └── .env # API keys & DB URL (ignored in git)

│── frontend/
│ │── src/
│ │ │── components/ # React components
│ │ │── pages/ # Page views (BuilderPage)
│ │ │── services/ # Axios API calls
│ │ │── App.js # Main React component
│ │ │── index.js # Entry point
│ │── package.json # Frontend dependencies
│ └── public/ # Static assets
└── README.md

---

## ⚙️ Installation & Setup

### 1. Clone the repository
git clone https://github.com/harshulchawla1408/Cognify
cd cognify

### 2. Backend Setup (FastAPI)
cd backend
python -m venv venv
venv\Scripts\activate    # (Windows)

pip install -r requirements.txt
Run the backend server:
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
Backend will be available at:
👉 http://localhost:8000

### 3. Frontend Setup (React)
cd frontend
npm install
npm start
Frontend will be available at:
👉 http://localhost:3000

---

## 🌱 Environment Variables

To run this project, you will need to add the following environment variables to your .env file

SERPAPI_KEY=5da0f955c2cf0047181a5639fcb588af76ed9fcb9757716a0d79d97b6635614f
GEMINI_API_KEY=AIzaSyAGnTBcKxaOdK2KPFnyAinUkj8YcLGnJoM

---

## ✨ Feedback

If you have any feedback, please reach out to us at harshulchawla1408@gmail.com
