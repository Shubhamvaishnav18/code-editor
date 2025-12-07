import { Terminal, X, AlertCircle, CheckCircle } from 'lucide-react';

interface ConsoleOutputProps {
  output: string[];
  error: string | null;
  onClear: () => void;
}

export default function ConsoleOutput({ output, error, onClear }: ConsoleOutputProps) {
  return (
    <div className="rounded-lg overflow-hidden border border-gray-700 bg-gray-900">
      <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal size={18} className="text-green-400" />
          <span className="font-medium">Console Output</span>
          {error && (
            <div className="flex items-center gap-1 text-red-400">
              <AlertCircle size={16} />
              <span className="text-sm">Error</span>
            </div>
          )}
          {!error && output.length > 0 && (
            <div className="flex items-center gap-1 text-green-400">
              <CheckCircle size={16} />
              <span className="text-sm">Success</span>
            </div>
          )}
        </div>
        <button
          onClick={onClear}
          className="p-1 hover:bg-gray-700 rounded transition-colors"
          title="Clear console"
        >
          <X size={18} />
        </button>
      </div>
      
      <div className="p-4 font-mono text-sm min-h-[200px] max-h-[400px] overflow-y-auto whitespace-pre-wrap">
        {error ? (
          <div className="text-red-400">
            <div className="font-bold mb-2">Error:</div>
            <div className="pl-4">{error}</div>
          </div>
        ) : output.length === 0 ? (
          <div className="text-gray-500 italic">
            No output yet. Click "Run Code" to execute your JavaScript.
          </div>
        ) : (
          output.map((line, index) => (
            <div key={index} className="mb-1">
              <span className="text-green-400">$</span>{' '}
              <span className={line.startsWith('Error') ? 'text-red-400' : 'text-gray-300'}>
                {line}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}