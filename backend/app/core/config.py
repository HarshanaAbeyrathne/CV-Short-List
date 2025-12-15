from pydantic import BaseModel

class Settings(BaseModel):
    CORS_ORIGINS: list[str] = ["http://localhost:5173"]

settings = Settings()
