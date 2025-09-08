from pydantic_settings import BaseSettings
from pydantic import Field
from typing import List, Optional
from pathlib import Path
from dotenv import load_dotenv

# Load .env files proactively from likely locations regardless of working dir
_current_dir = Path(__file__).resolve().parent
_candidates = [
    _current_dir.parent / ".env",          # backend/.env
    _current_dir / ".env",                 # app/.env (if present)
    Path.cwd() / ".env",                   # cwd .env
    _current_dir.parent.parent / ".env",   # project root .env
]
for p in _candidates:
    try:
        if p.exists():
            load_dotenv(dotenv_path=str(p), override=False)
    except Exception:
        pass


class Settings(BaseSettings):
    # App
    ENV: str = Field(default="development")
    CORS_ALLOW_ORIGINS: List[str] = Field(default_factory=lambda: ["*"])

    # Database
    POSTGRES_USER: str = Field(default="postgres")
    POSTGRES_PASSWORD: str = Field(default="postgres")
    POSTGRES_DB: str = Field(default="cognify")
    POSTGRES_HOST: str = Field(default="localhost")
    POSTGRES_PORT: int = Field(default=5432)

    @property
    def DATABASE_URL(self) -> str:
        return (
            f"postgresql+psycopg2://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}"
            f"@{self.POSTGRES_HOST}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"
        )

    # Vector store
    CHROMA_DB_DIR: str = Field(default="./chroma_db")

    # LLM providers
    GEMINI_API_KEY: Optional[str] = None
    SERPAPI_API_KEY: Optional[str] = None

    # Embeddings
    EMBEDDING_MODEL_GEMINI: str = Field(default="models/gemini-embedding-001")

    # LLM
    GEMINI_CHAT_MODEL: str = Field(default="models/gemini-1.5-pro")

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
