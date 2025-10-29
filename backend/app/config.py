from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./data/executions.db"
    CODE_EXECUTION_TIMEOUT: int = 5
    MAX_OUTPUT_SIZE: int = 10000
    CORS_ORIGINS: list = ["http://localhost:5173", "http://frontend:80"]
    
    class Config:
        env_file = ".env"

settings = Settings()