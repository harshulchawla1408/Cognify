from __future__ import annotations

from typing import Optional, List
import os

from ..config import settings


def _web_search_serpapi(query: str) -> str:
    api_key = settings.SERPAPI_API_KEY or os.getenv("SERPAPI_API_KEY")
    if not api_key:
        return ""
    try:
        from serpapi import GoogleSearch  # type: ignore
    except Exception:
        return ""
    params = {"q": query, "api_key": api_key}
    search = GoogleSearch(params)
    results = search.get_dict()
    snippets: List[str] = []
    for item in results.get("organic_results", [])[:5]:
        title = item.get("title")
        snippet = item.get("snippet")
        if title or snippet:
            snippets.append(f"- {title}: {snippet}")
    return "\n".join(snippets)


def chat_completion(
    prompt: str,
    provider: str = "gemini",
    system_prompt: Optional[str] = None,
    use_serpapi: bool = False,
) -> str:
    augmented_prompt = prompt
    if use_serpapi:
        web_ctx = _web_search_serpapi(prompt)
        if web_ctx:
            augmented_prompt = (
                (system_prompt or "")
                + "\nUse the following web results if relevant:\n"
                + web_ctx
                + "\nUser Query: "
                + prompt
            )
        elif system_prompt:
            augmented_prompt = system_prompt + "\n" + prompt

    if provider == "gemini":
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
        model = genai.GenerativeModel(settings.GEMINI_CHAT_MODEL)
        final_prompt = (
            (system_prompt + "\n" if system_prompt else "") + augmented_prompt
        )
        resp = model.generate_content(final_prompt)
        return resp.text or ""

    raise ValueError("Unknown provider. Use 'gemini'.")

