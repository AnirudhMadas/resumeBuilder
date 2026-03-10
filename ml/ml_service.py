from fastapi import FastAPI
import faiss
import pickle
from sentence_transformers import SentenceTransformer

app = FastAPI()

model = SentenceTransformer("all-MiniLM-L6-v2")

index = faiss.read_index("resume_index.faiss")

resumes = pickle.load(open("resumes.pkl","rb"))

@app.post("/search")
async def search(data: dict):

    query = data["query"]

    query_vector = model.encode([query])

    D,I = index.search(query_vector,5)

    results = [resumes[i] for i in I[0]]

    return {"results":results}