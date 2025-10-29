export interface CodeExecutionRequest {
  code: string;
}

export interface CodeExecutionResponse {
  id: number;
  output: string | null;
  error: string | null;
  execution_time: number;
  status: 'success' | 'error' | 'timeout';
}

export interface ExecutionHistoryItem {
  id: number;
  code: string;
  output: string | null;
  error: string | null;
  execution_time: number;
  status: 'success' | 'error' | 'timeout';
  created_at: string;
}

export interface APIError {
  detail: string;
}
