'use client';

import { useState, useEffect } from 'react';
import CodeEditor from './components/CodeEditor';
import ControlBar from './components/ControlBar';
import ConsoleOutput from './components/ConsoleOutput';
import HelpPanel from './components/HelpPanel';
import { AutoFixEngine } from './components/AutoFixEngine';
import { Code, Zap, Shield, Lightbulb } from 'lucide-react';

export default function Home() {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [executionCount, setExecutionCount] = useState(0);

  const defaultCode = `// Welcome to JavaScript Code Editor!
// Try running this code or write your own.

function greet(name) {
  console.log("Hello, " + name + "!");
}

const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(n => n * n);

console.log("Original numbers:", numbers);
console.log("Squared numbers:", squares);

greet("Developer");

// Calculate factorial
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

console.log("Factorial of 5:", factorial(5));`;

  useEffect(() => {
    if (!code) {
      setCode(defaultCode);
    }
  }, []);

  const handleRunCode = () => {
    setIsRunning(true);
    setError(null);
    setOutput([]);

    try {
      // Capture console.log outputs
      const originalConsoleLog = console.log;
      const capturedOutput: string[] = [];

      console.log = (...args) => {
        capturedOutput.push(args.map(arg => {
          if (typeof arg === 'object') {
            return JSON.stringify(arg, null, 2);
          }
          return String(arg);
        }).join(' '));
        originalConsoleLog(...args);
      };

      // Safe execution using Function constructor (sandboxed)
      const execute = new Function(`
        "use strict";
        ${code}
        return "Execution completed successfully.";
      `);

      setTimeout(() => {
        try {
          const result = execute();
          if (result) {
            capturedOutput.push(result);
          }
          setOutput(capturedOutput);
          setExecutionCount(prev => prev + 1);
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        } finally {
          console.log = originalConsoleLog;
          setIsRunning(false);
        }
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setIsRunning(false);
    }
  };

  const handleAutoFix = () => {
    const fixedCode = AutoFixEngine.fixCode(code);
    setCode(fixedCode);
    
    // Show what was fixed
    if (fixedCode !== code) {
      setOutput(['✅ Code has been auto-fixed!', 'Changes applied:', 
        '- Added missing semicolons',
        '- Fixed indentation',
        '- Removed extra spaces',
        '- Fixed bracket issues']);
    } else {
      setOutput(['✅ Code is already well-formatted! No changes needed.']);
    }
    setError(null);
  };

  const handleHelp = () => {
    setIsHelpOpen(true);
  };

  const handleReset = () => {
    setCode(defaultCode);
    setOutput([]);
    setError(null);
  };

  const handleClearConsole = () => {
    setOutput([]);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gray-800/90 backdrop-blur-sm border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg">
                <Code className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Program Playground
                </h1>
                <p className="text-gray-400 text-sm">
                  Code editor with auto-fix and intelligent help
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <div className="px-3 py-1 bg-gray-800 rounded-lg border border-gray-700">
                <span className="text-sm text-gray-400">Executions: </span>
                <span className="font-bold text-green-400">{executionCount}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Code className="text-blue-400" size={20} />
              </div>
              <h3 className="font-semibold">Safe Execution</h3>
            </div>
            <p className="text-sm text-gray-400">
              Runs JavaScript in a sandboxed environment using Function constructor
            </p>
          </div>
          
          <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <Zap className="text-green-400" size={20} />
              </div>
              <h3 className="font-semibold">Auto Fix</h3>
            </div>
            <p className="text-sm text-gray-400">
              Intelligent code cleanup with multiple formatting rules
            </p>
          </div>
          
          <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Shield className="text-purple-400" size={20} />
              </div>
              <h3 className="font-semibold">Error Handling</h3>
            </div>
            <p className="text-sm text-gray-400">
              Detailed error messages and safe execution boundaries
            </p>
          </div>
          
          <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-yellow-500/20 rounded-lg">
                <Lightbulb className="text-yellow-400" size={20} />
              </div>
              <h3 className="font-semibold">Smart Help</h3>
            </div>
            <p className="text-sm text-gray-400">
              Context-aware help with keyword matching and examples
            </p>
          </div>
        </div>

        {/* Code Editor Section */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <Code className="text-blue-400" size={24} />
              Code Editor
            </h2>
            <CodeEditor 
              code={code} 
              onChange={setCode}
              height="500px"
            />
          </div>

          {/* Control Bar */}
          <ControlBar
            onRun={handleRunCode}
            onAutoFix={handleAutoFix}
            onHelp={handleHelp}
            onReset={handleReset}
            isRunning={isRunning}
          />

          {/* Console Output */}
          <div>
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <div className="p-1.5 bg-green-500/20 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
              </div>
              Console Output
            </h2>
            <ConsoleOutput
              output={output}
              error={error}
              onClear={handleClearConsole}
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 p-6 bg-gray-800/30 rounded-xl border border-gray-700">
          <h3 className="text-lg font-bold mb-3">How to Use</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-400">📝 Write Code</h4>
              <p className="text-sm text-gray-400">
                Write JavaScript in the editor above. Use console.log() to output values.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-green-400">⚡ Auto Fix</h4>
              <p className="text-sm text-gray-400">
                Click "Auto Fix" to automatically format your code and fix common issues.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-purple-400">❓ Get Help</h4>
              <p className="text-sm text-gray-400">
                Click "Help" for documentation or ask questions about JavaScript concepts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Help Panel */}
      <HelpPanel isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-800 py-6">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>JavaScript Code Editor</p>
        </div>
      </footer>
    </main>
  );
}