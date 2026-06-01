# 🤖💸 API Waste Terminator
**Autonomous FinOps & Security Agent for LLMs**

Built for the **Google Cloud Rapid Agent Hackathon** (GitLab Track).

---

## 🚨 The Problem
Companies are burning millions of dollars on "API Waste"—using expensive, bloated prompts on high-tier models (like GPT-4) for simple tasks. Worse, developers constantly leak OpenAI/Anthropic keys in private repositories, leading to catastrophic security breaches. CFOs and Lead Security Engineers have zero visibility into this code-level waste.

## 🚀 The Solution
**API Waste Terminator** is an action-oriented Gemini agent that doesn't just "chat" about the problem, but actively hunts it down and fixes it.
1. **Scans:** Provide a GitLab repository URL to our premium web dashboard.
2. **Hunts:** The agent uses the **GitLab MCP Server** to read the repository's files, looking for leaked API keys and analyzing strings for bloated LLM prompts.
3. **Takes Action:** The agent uses Gemini 1.5 Pro to rewrite bloated prompts for maximum cost-efficiency. It then autonomously opens a GitLab Merge Request (MR) that redacts the leaked key and updates the prompt.

---

## 🏗️ Architecture & Tech Stack

*   **🧠 The Brain (Google Cloud Agent Builder + Gemini 3):** The core reasoning engine. Instructed with a strict "DevSecOps" persona to audit code, identify token waste, and format JSON fixes.
*   **🦾 The Hands (GitLab MCP Server):** The Model Context Protocol (MCP) server gives the agent the ability to execute `read_file`, `list_files`, and `create_merge_request` directly against the GitLab API.
*   **🌉 The Bridge (Python / FastAPI):** A lightweight backend that connects our frontend UI to the Google Cloud Agent REST APIs.
*   **💻 The Face (React + Vite):** A stunning, "CFO-ready" dark-mode dashboard built with pure Vanilla CSS glassmorphism.

---

## 💻 Local Setup Instructions

### 1. Start the Backend (FastAPI Bridge)
The backend requires Python 3.10+.
```bash
cd backend
pip install fastapi uvicorn pydantic httpx
uvicorn main:app --reload --port 8000
```
*The backend will run on `http://localhost:8000`*

### 2. Start the Frontend (React Dashboard)
Requires Node.js 18+.
```bash
npm install
npm run dev
```
*The frontend will be available at `http://localhost:5173`*

---

## 🏆 Hackathon Tracks & Tags
*   **Primary Track:** GitLab (MCP Integration)
*   **Cloud Platform:** Google Cloud (Agent Builder)
*   **LLM:** Gemini 1.5 Pro / Gemini 3
*   **Languages:** JavaScript (React), Python (FastAPI), CSS3

<div align="center">
  <i>"Stop chatting. Start terminating waste."</i>
</div>
