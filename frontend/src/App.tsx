import { useState } from 'react';
import { Code2, AlertCircle } from 'lucide-react';
import { CodeEditor } from './components/CodeEditor';
import { OutputPanel } from './components/OutputPanel';
import { ExecutionHistory } from './components/ExecutionHistory';
import { apiService } from './services/api';
import type { CodeExecutionResponse, ExecutionHistoryItem } from './types';

const DEFAULT_CODE = `# Write your Python code here
# Example:
print("Hello, Code Runner!")

# Variables and operations
x = 10
y = 20
print(f"Sum: {x + y}")

# Loops
for i in range(5):
    print(f"Iteration {i}")
`;

function App() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [result, setResult] = useState<CodeExecutionResponse | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleExecute = async () => {
    if (!code.trim()) return;

    setIsExecuting(true);
    setError(null);

    try {
      const response = await apiService.executeCode(code);
      setResult(response);
      setRefreshTrigger((prev) => prev + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setResult(null);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleClear = () => {
    setCode('');
    setResult(null);
    setError(null);
  };

  const handleSelectExecution = (item: ExecutionHistoryItem) => {
    setCode(item.code);
    setResult({
      id: item.id,
      output: item.output,
      error: item.error,
      execution_time: item.execution_time,
      status: item.status,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-600 rounded-lg">
              <Code2 size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Code Runner Sandbox</h1>
              <p className="text-sm text-gray-600">
                Execute Python code securely in a sandboxed environment
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-6 py-6">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="text-sm font-semibold text-red-800">Error</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-180px)]">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex-1 min-h-0">
              <CodeEditor
                code={code}
                onChange={setCode}
                onExecute={handleExecute}
                isExecuting={isExecuting}
                onClear={handleClear}
              />
            </div>
            <div className="flex-1 min-h-0">
              <OutputPanel result={result} />
            </div>
          </div>

          <div className="lg:col-span-1">
            <ExecutionHistory
              refreshTrigger={refreshTrigger}
              onSelectExecution={handleSelectExecution}
            />
          </div>
        </div>
      </main>

      <footer className="max-w-screen-2xl mx-auto px-6 py-4">
        <p className="text-center text-sm text-gray-500">
          Built with React, TypeScript, and FastAPI
        </p>
      </footer>
    </div>
  );
}

export default App;
