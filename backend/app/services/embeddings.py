import chromadb
from openai import OpenAI
from app.config import OPENAI_API_KEY

client = OpenAI(api_key=OPENAI_API_KEY)
chroma_client = chromadb.Client()
collection = chroma_client.create_collection(name="documents")

def store_embeddings(doc_id: str, text: str):
    embedding = client.embeddings.create(
        input=text,
        model="text-embedding-ada-002"
    )
    collection.add(documents=[text], embeddings=[embedding.data[0].embedding], ids=[doc_id])

def query_embeddings(query: str, top_k: int = 3):
    embedding = client.embeddings.create(
        input=query,
        model="text-embedding-ada-002"
    )
    results = collection.query(query_embeddings=[embedding.data[0].embedding], n_results=top_k)
    return results["documents"]
