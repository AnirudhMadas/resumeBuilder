import pandas as pd
import faiss
import pickle
from sentence_transformers import SentenceTransformer

df = pd.read_csv("C:/Users/madas/OneDrive/Desktop/resumeBuilder/ml/dataset/Resume.csv")

model = SentenceTransformer("all-MiniLM-L6-v2")

resumes = df["Resume_str"].tolist()

embeddings = model.encode(resumes, show_progress_bar=True)

dimension = embeddings.shape[1]

index = faiss.IndexFlatL2(dimension)

index.add(embeddings)

faiss.write_index(index,"resume_index.faiss")

pickle.dump(resumes,open("resumes.pkl","wb"))

print("Vector database created")