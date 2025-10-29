import { useState } from 'react';
import { Play, Loader2, Trash2 } from 'lucide-react';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  onExecute: () => void;
  isExecuting: boolean;
  onClear: () => void;
}

export function CodeEditor({ code, onChange, onExecute, isExecuting, onClear }: CodeEditorProps) {
  const [lineCount, setLineCount] = useState(1);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newCode = e.target.value;
    onChange(newCode);
    setLineCount(newCode.split('\n').length);
  };

  const handleKeyDown = (e: React.KeyEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      onChange(newCode);
      setTimeout(() => {
        e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 4;
      }, 0);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-800">Python Code Editor</h2>
        <div className="flex gap-2">
          <button
            onClick={onClear}
            disabled={isExecuting}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            <Trash2 size={16} />
            Clear
          </button>
          <button
            onClick={onExecute}
            disabled={isExecuting || !code.trim()}
            className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {isExecuting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play size={16} />
                Run Code
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-shrink-0 w-12 bg-gray-50 border-r border-gray-200 py-3 px-2 text-right text-sm text-gray-500 font-mono select-none overflow-y-auto">
          {Array.from({ length: Math.max(lineCount, 20) }, (_, i) => (
            <div key={i + 1} className="leading-6">
              {i + 1}
            </div>
          ))}
        </div>

        <textarea
          value={code}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="# Write your Python code here...&#10;print('Hello, Code Runner!')"
          className="flex-1 p-3 font-mono text-sm leading-6 resize-none outline-none bg-white text-gray-800 placeholder-gray-400"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
