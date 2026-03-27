from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="FactorAI NLP Service")

class TextRequest(BaseModel):
    text: str

@app.post("/analyze/text")
async def analyze_text(request: TextRequest):
    # Mock NLP logic for hackathon
    text_lower = request.text.lower()
    if "fake" in text_lower or "urgent" in text_lower or "breaking" in text_lower:
        score = 0.85
    else:
        score = 0.20
    
    return {"misinfo_score": score}

@app.get("/health")
async def health():
    return {"status": "ok", "service": "nlp"}
