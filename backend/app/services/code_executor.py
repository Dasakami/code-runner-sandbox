import sys
import io
import threading
import time
import signal
import traceback
from contextlib import contextmanager
from ..config import settings

class TimeoutException(Exception):
    pass


@contextmanager
def time_limit(seconds):
    """Cross-platform timeout context manager"""
    timer = threading.Timer(seconds, lambda: (_ for _ in ()).throw(TimeoutException("Execution timeout exceeded")))
    timer.start()
    try:
        yield
    finally:
        timer.cancel()

class CodeExecutor:
    @staticmethod
    def execute_code(code: str) -> dict:
        start_time = time.time()
        
        stdout_capture = io.StringIO()
        stderr_capture = io.StringIO()
        
        old_stdout = sys.stdout
        old_stderr = sys.stderr
        
        result = {
            "output": None,
            "error": None,
            "execution_time": 0.0,
            "status": "success"
        }
        
        try:
            sys.stdout = stdout_capture
            sys.stderr = stderr_capture
            
            restricted_builtins = {
                k: v for k, v in __builtins__.items()
                if k not in ['open', 'compile', 'exec', 'eval', '__import__']
            }
            
            safe_globals = {
                "__builtins__": restricted_builtins,
                "print": print,
                "range": range,
                "len": len,
                "str": str,
                "int": int,
                "float": float,
                "list": list,
                "dict": dict,
                "set": set,
                "tuple": tuple,
            }
            
            with time_limit(settings.CODE_EXECUTION_TIMEOUT):
                exec(code, safe_globals, {})
            
            output = stdout_capture.getvalue()
            if len(output) > settings.MAX_OUTPUT_SIZE:
                output = output[:settings.MAX_OUTPUT_SIZE] + "\n... (output truncated)"
            
            result["output"] = output if output else "Code executed successfully (no output)"
            
        except TimeoutException:
            result["error"] = f"Execution timeout ({settings.CODE_EXECUTION_TIMEOUT}s exceeded)"
            result["status"] = "timeout"
            
        except Exception as e:
            error_output = stderr_capture.getvalue()
            if not error_output:
                error_output = traceback.format_exc()
            
            result["error"] = error_output[:settings.MAX_OUTPUT_SIZE]
            result["status"] = "error"
            
        finally:
            sys.stdout = old_stdout
            sys.stderr = old_stderr
            result["execution_time"] = round(time.time() - start_time, 3)
        
        return result