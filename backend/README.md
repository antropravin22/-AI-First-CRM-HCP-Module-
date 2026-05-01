# AI-First CRM HCP Module

A modern, AI-powered Customer Relationship Management (CRM) module tailored for Life Sciences. This application allows pharmaceutical field representatives to seamlessly log and manage interactions with Healthcare Professionals (HCPs) using either a structured manual form or an intelligent conversational AI agent.

## Tech Stack
*   **Frontend:** React, Redux Toolkit, Tailwind/CSS, Lucide-React
*   **Backend:** Python, FastAPI, SQLAlchemy (SQLite)
*   **AI/LLM:** LangGraph, LangChain, Groq (gemma2-9b-it)

## Features & LangGraph Tools
The AI Assistant is powered by a LangGraph agent equipped with 5 specialized tools:
1.  **Log Interaction:** Automatically extracts HCP name and notes from chat and saves them to the SQLite database.
2.  **Edit Interaction:** Allows the agent to update existing database records.
3.  **Compliance Check:** Scans interaction notes for unauthorized medical claims or Life Sciences compliance violations.
4.  **Schedule Follow-up:** Books future appointments with HCPs.
5.  **Extract Key Topics:** Analyzes conversation notes to pull out key medical topics (e.g., drug efficacy, dosage).

## How to Run the Project Locally

### 1. Start the Backend
Navigate to the backend directory and run the FastAPI server:
```bash
cd backend
pip install -r requirements.txt # (Ensure fastapi, uvicorn, langchain-groq, langgraph, sqlalchemy are installed)
python3 main.py