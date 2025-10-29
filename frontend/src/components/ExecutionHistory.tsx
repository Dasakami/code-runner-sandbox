import { useEffect, useState } from 'react';
import { History, Clock, CheckCircle, AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import { apiService } from '../services/api';
import type { ExecutionHistoryItem } from '../types';

interface ExecutionHistoryProps {
  refreshTrigger: number;
  onSelectExecution: (item: ExecutionHistoryItem) => void;
}

export function ExecutionHistory({ refreshTrigger, onSelectExecution }: ExecutionHistoryProps) {
  const [history, setHistory] = useState<ExecutionHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiService.getExecutionHistory(20);
      setHistory(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load history');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [refreshTrigger]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const truncateCode = (code: string, maxLength: number = 50) => {
    const singleLine = code.replace(/\n/g, ' ').trim();
    return singleLine.length > maxLength
      ? singleLine.substring(0, maxLength) + '...'
      : singleLine;
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-2">
          <History size={18} />
          <h2 className="text-lg font-semibold text-gray-800">Execution History</h2>
        </div>
        <button
          onClick={fetchHistory}
          disabled={isLoading}
          className="p-1.5 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50"
          title="Refresh history"
        >
          <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        {isLoading && history.length === 0 ? (
          <div className="flex items-center justify-center h-32">
            <Loader2 className="animate-spin text-gray-400" size={24} />
          </div>
        ) : error ? (
          <div className="p-4 text-center text-red-600">
            <AlertCircle className="mx-auto mb-2" size={24} />
            <p className="text-sm">{error}</p>
          </div>
        ) : history.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-gray-400">
            <p className="text-center text-sm">
              No execution history yet.<br />Run some code to get started!
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {history.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectExecution(item)}
                className="w-full px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <code className="text-xs text-gray-600 font-mono flex-1 truncate">
                    {truncateCode(item.code)}
                  </code>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {item.status === 'success' ? (
                      <CheckCircle size={14} className="text-green-500" />
                    ) : (
                      <AlertCircle size={14} className="text-red-500" />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{formatDate(item.created_at)}</span>
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{item.execution_time.toFixed(3)}s</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
