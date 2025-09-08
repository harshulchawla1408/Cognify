from __future__ import annotations

from typing import Iterable, List, Optional
import os

from ..config import settings


def _embed_with_gemini(texts: List[str]) -> List[List[float]]:
    try:
        import google.generativeai as genai
    except Exception as exc:
        raise ImportError(
            "google-generativeai is required. Install with 'pip install google-generativeai'"
        ) from exc

    api_key = settings.GEMINI_API_KEY or os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY is not set")

    genai.configure(api_key=api_key)
    model = settings.EMBEDDING_MODEL_GEMINI
    vectors: List[List[float]] = []
    for text in texts:
        resp = genai.embed_content(model=model, content=text)
        vectors.append(resp["embedding"])  # type: ignore[index]
    return vectors


def embed_texts(texts: List[str], provider: str = "gemini") -> List[List[float]]:
    if provider == "gemini":
        return _embed_with_gemini(texts)
    raise ValueError("Unknown provider for embeddings. Use 'gemini'.")


class ChromaVectorStore:
    def __init__(self, collection_name: str = "cognify_docs") -> None:
        try:
            import chromadb  # type: ignore
        except Exception as exc:
            raise ImportError("chromadb is required. Install with 'pip install chromadb' ") from exc

        self._client = chromadb.PersistentClient(path=settings.CHROMA_DB_DIR)
        self._collection = self._client.get_or_create_collection(collection_name)

    def add_texts(self, ids: List[str], texts: List[str], metadatas: Optional[List[dict]] = None,
                  embeddings: Optional[List[List[float]]] = None) -> None:
        self._collection.add(ids=ids, documents=texts, metadatas=metadatas, embeddings=embeddings)

    def similarity_search(self, query: str, n_results: int = 4,
                          embeddings_provider: str = "gemini") -> List[dict]:
        # Embed query
        query_embedding = embed_texts([query], provider=embeddings_provider)[0]
        results = self._collection.query(query_embeddings=[query_embedding], n_results=n_results)
        out: List[dict] = []
        for i in range(len(results["ids"][0])):
            out.append(
                {
                    "id": results["ids"][0][i],
                    "text": results["documents"][0][i],
                    "metadata": results.get("metadatas", [[{}]])[0][i],
                    "distance": results.get("distances", [[None]])[0][i],
                }
            )
        return out

