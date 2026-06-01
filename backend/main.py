from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import asyncio
import time

app = FastAPI()

# Allow frontend to make requests to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all origins for hackathon
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ScanRequest(BaseModel):
    repo_url: str

@app.post("/api/scan")
async def trigger_agent_scan(request: ScanRequest):
    """
    This endpoint bridges the React frontend to the Google Cloud Agent.
    For this demo, we simulate the agent finding a leak and fixing it.
    """
    
    # 1. We would initialize the GitLab MCP connection here
    print(f"Received request to scan: {request.repo_url}")
    
    # 2. We would trigger Google Cloud Agent Builder via REST API
    # agent_endpoint = "https://dialogflow.googleapis.com/v3/projects/..."
    
    # Simulate processing time for demo
    await asyncio.sleep(2)
    
    # 3. Return the results back to the frontend
    return {
        "status": "success",
        "agent_response": "Scan initiated via GitLab MCP. Found 1 leak in utils.py. Opening MR.",
        "estimated_savings": 4500,
        "leaks_found": 1,
        "mrs_opened": 1
    }
