from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class CodeExecutionRequest(BaseModel):
    code: str = Field(..., min_length=1, max_length=50000)

class CodeExecutionResponse(BaseModel):
    output: Optional[str] = None
    error: Optional[str] = None
    execution_time: float
    status: str
    id: int

    class Config:
        from_attributes = True

class ExecutionHistoryResponse(BaseModel):
    id: int
    code: str
    output: Optional[str]
    error: Optional[str]
    execution_time: float
    status: str
    created_at: datetime

    class Config:
        from_attributes = True