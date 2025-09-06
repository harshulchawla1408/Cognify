from openai import OpenAI
from app.config import OPENAI_API_KEY

client = OpenAI(api_key=OPENAI_API_KEY)

def run_llm(query: str, context: str = None):
    final_prompt = f"Answer the query: {query}"
    if context:
        final_prompt = f"Use this context:\n{context}\n\nNow answer: {query}"

    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": final_prompt}]
    )
    return response.choices[0].message.content
