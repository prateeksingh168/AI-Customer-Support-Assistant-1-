from fastapi import FastAPI
from pydantic import BaseModel

from ai import improved_ai_orchestrator


app = FastAPI(title="AI Customer Support API")


class ChatRequest(BaseModel):
    question: str


@app.get("/")
def home():
    return {"message": "AI Customer Support API is running"}


@app.post("/chat")
def chat(request:ChatRequest):
    result = improved_ai_orchestrator(request.question)
    return result
    
    