from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..schemas import CodeExecutionRequest, CodeExecutionResponse, ExecutionHistoryResponse
from ..services.code_executor import CodeExecutor
from ..services.execution_history import ExecutionHistoryService

router = APIRouter()

@router.post("/execute", response_model=CodeExecutionResponse)
async def execute_code(request: CodeExecutionRequest, db: Session = Depends(get_db)):
    try:
        result = CodeExecutor.execute_code(request.code)
        
        execution = ExecutionHistoryService.create_execution(
            db=db,
            code=request.code,
            output=result["output"],
            error=result["error"],
            execution_time=result["execution_time"],
            status=result["status"]
        )
        
        return CodeExecutionResponse(
            id=execution.id,
            output=result["output"],
            error=result["error"],
            execution_time=result["execution_time"],
            status=result["status"]
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history", response_model=List[ExecutionHistoryResponse])
async def get_execution_history(limit: int = 20, db: Session = Depends(get_db)):
    executions = ExecutionHistoryService.get_recent_executions(db, limit)
    return executions

@router.get("/history/{execution_id}", response_model=ExecutionHistoryResponse)
async def get_execution(execution_id: int, db: Session = Depends(get_db)):
    execution = ExecutionHistoryService.get_execution_by_id(db, execution_id)
    if not execution:
        raise HTTPException(status_code=404, detail="Execution not found")
    return execution