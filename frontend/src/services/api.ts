import type { CodeExecutionRequest, CodeExecutionResponse, ExecutionHistoryItem } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

class APIService {
  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Unknown error occurred' }));
      throw new Error(error.detail || `HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  async executeCode(code: string): Promise<CodeExecutionResponse> {
    const response = await fetch(`${API_BASE_URL}/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ code } as CodeExecutionRequest),
    });

    return this.handleResponse<CodeExecutionResponse>(response);
  }

  async getExecutionHistory(limit: number = 20): Promise<ExecutionHistoryItem[]> {
    const response = await fetch(`${API_BASE_URL}/history?limit=${limit}`);
    return this.handleResponse<ExecutionHistoryItem[]>(response);
  }

  async getExecutionById(id: number): Promise<ExecutionHistoryItem> {
    const response = await fetch(`${API_BASE_URL}/history/${id}`);
    return this.handleResponse<ExecutionHistoryItem>(response);
  }
}

export const apiService = new APIService();
