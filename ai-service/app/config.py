import os

class Config:
    HOST = os.getenv("AI_SERVICE_HOST", "0.0.0.0")
    PORT = int(os.getenv("AI_SERVICE_PORT", "8000"))
    LLM_API_KEY = os.getenv("LLM_API_KEY", "")
    LLM_PROVIDER = os.getenv("LLM_PROVIDER", "mock") # "openai", "gemini", or "mock"
    DEBUG = os.getenv("DEBUG", "True").lower() == "true"
