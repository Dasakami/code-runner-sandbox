import { Terminal, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import type { CodeExecutionResponse } from '../types';

interface OutputPanelProps {
  result: CodeExecutionResponse | null;
}

export function OutputPanel({ result }: OutputPanelProps) {
  if (!result) {
    return (
      <div className="flex flex-col h-full bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 bg-gray-50">
          <Terminal size={18} />
          <h2 className="text-lg font-semibold text-gray-800">Output</h2>
        </div>
        <div className="flex-1 flex items-center justify-center text-gray-400">
          <p className="text-center">
            Run your code to see the output here
          </p>
        </div>
      </div>
    );
  }

  const isError = result.status === 'error' || result.status === 'timeout';

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-2">
          <Terminal size={18} />
          <h2 className="text-lg font-semibold text-gray-800">Output</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Clock size={14} />
            <span>{result.execution_time.toFixed(3)}s</span>
          </div>
          <div className="flex items-center gap-1">
            {isError ? (
              <>
                <AlertCircle size={16} className="text-red-500" />
                <span className="text-sm font-medium text-red-600">
                  {result.status === 'timeout' ? 'Timeout' : 'Error'}
                </span>
              </>
            ) : (
              <>
                <CheckCircle size={16} className="text-green-500" />
                <span className="text-sm font-medium text-green-600">Success</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {isError && result.error ? (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <h3 className="text-sm font-semibold text-red-800 mb-2">Error:</h3>
            <pre className="text-sm text-red-700 whitespace-pre-wrap font-mono">
              {result.error}
            </pre>
          </div>
        ) : result.output ? (
          <pre className="text-sm text-gray-800 whitespace-pre-wrap font-mono">
            {result.output}
          </pre>
        ) : (
          <p className="text-gray-500 italic">No output</p>
        )}
      </div>
    </div>
  );
}
