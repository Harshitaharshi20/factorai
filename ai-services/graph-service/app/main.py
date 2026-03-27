from fastapi import FastAPI
from pydantic import BaseModel
import networkx as nx

app = FastAPI(title="FactorAI Graph Service")

class GraphRequest(BaseModel):
    user_id: str
    content_id: str

@app.post("/analyze/coordination")
async def analyze_coordination(request: GraphRequest):
    # Mock NetworkX Graph logic
    G = nx.Graph()
    G.add_edge(request.user_id, "user_2")
    G.add_edge("user_2", "user_3")
    
    # Calculate dummy centrality
    score = 0.72 if nx.degree_centrality(G).get(request.user_id, 0) > 0 else 0.1
    
    return {"coordination_score": score, "nodes": len(G.nodes), "edges": len(G.edges)}

@app.get("/health")
async def health():
    return {"status": "ok", "service": "graph"}
