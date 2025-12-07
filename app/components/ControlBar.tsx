import { Play, Wand2, HelpCircle, RotateCcw } from 'lucide-react';

interface ControlBarProps {
  onRun: () => void;
  onAutoFix: () => void;
  onHelp: () => void;
  onReset: () => void;
  isRunning: boolean;
}

export default function ControlBar({ 
  onRun, 
  onAutoFix, 
  onHelp, 
  onReset, 
  isRunning 
}: ControlBarProps) {
  return (
    <div className="flex flex-wrap gap-3 items-center justify-between p-4 bg-gray-800 rounded-lg border border-gray-700">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={onRun}
          disabled={isRunning}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            isRunning
              ? 'bg-gray-700 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 active:scale-95'
          }`}
        >
          <Play size={18} />
          {isRunning ? 'Running...' : 'Run Code'}
        </button>
        
        <button
          onClick={onAutoFix}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Wand2 size={18} />
          Auto Fix Code
        </button>
        
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-gray-700 hover:bg-gray-600 active:scale-95 transition-all"
        >
          <RotateCcw size={18} />
          Reset Code
        </button>
      </div>
      
      <button
        onClick={onHelp}
        className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-purple-600 hover:bg-purple-700 active:scale-95 transition-all"
      >
        <HelpCircle size={18} />
        Help
      </button>
    </div>
  );
}