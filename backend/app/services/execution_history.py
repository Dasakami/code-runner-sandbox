from sqlalchemy.orm import Session
from typing import List
from ..models import ExecutionHistory
from ..schemas import ExecutionHistoryResponse

class ExecutionHistoryService:
    @staticmethod
    def create_execution(db: Session, code: str, output: str, error: str, 
                        execution_time: float, status: str) -> ExecutionHistory:
        execution = ExecutionHistory(
            code=code,
            output=output,
            error=error,
            execution_time=execution_time,
            status=status
        )
        db.add(execution)
        db.commit()
        db.refresh(execution)
        return execution
    
    @staticmethod
    def get_recent_executions(db: Session, limit: int = 20) -> List[ExecutionHistory]:
        return db.query(ExecutionHistory)\
            .order_by(ExecutionHistory.created_at.desc())\
            .limit(limit)\
            .all()
    
    @staticmethod
    def get_execution_by_id(db: Session, execution_id: int) -> ExecutionHistory:
        return db.query(ExecutionHistory)\
            .filter(ExecutionHistory.id == execution_id)\
            .first()