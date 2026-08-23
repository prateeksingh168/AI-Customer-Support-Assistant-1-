import os
import pickle
from sklearn.metrics.pairwise import cosine_similarity
from sentence_transformers import SentenceTransformer

embedding_model = SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR,"rag_data.pkl")

documents = []
document_names = []
document_embeddings = []
local_answers = {}
orders = {}

if os.path.exists(DATA_FILE):
    with open(DATA_FILE, "rb") as file:
            data = pickle.load(file)

    documents = data.get("documents", [])
    document_names = data.get("document_names", [])
    document_embeddings = data.get("document_embeddings", [])
    local_answers = data.get("local_answers", {})        
    orders = data.get("orders", {})

def semantic_search(query, top_k=3):
    if len(documents)==0:
        return[]

    query_embedding = embedding_model.encode(
        [query],
        normalize_embeddings=True
  )

    similarities = cosine_similarity(
       query_embedding,
       document_embeddings
    )[0]

    top_indices = similarities.argsort()[-top_k:][::-1]

    results = []

    for index in top_indices:
       results.append({
           "document": document_names[index],
           "score": float(similarities[index]),
           "content": documents[index]
        })

    return results