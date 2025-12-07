'use client';

import { HelpCircle, X, Search, MessageSquare } from 'lucide-react';
import { useState } from 'react';

interface HelpPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpPanel({ isOpen, onClose }: HelpPanelProps) {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');

  const helpResponses: Record<string, string> = {
    'semicolon': 'Add a semicolon at the end of each JavaScript statement. Example: `const x = 5;`',
    'indentation': 'Indent nested blocks with 2 spaces. Keep your code organized and readable.',
    'error': 'Check console output for syntax or runtime errors. Look for error messages and line numbers.',
    'brackets': 'Ensure each opening bracket has a matching closing bracket. Check: (), {}, [].',
    'function': 'Define functions with: `function name() {}` or `const name = () => {}`.',
    'console': 'Use `console.log()` to output values. Other methods: `error()`, `warn()`, `info()`.',
    'variable': 'Declare variables with: `const` (constant), `let` (changeable), or `var` (old style).',
    'loop': 'Use `for`, `while`, or `forEach()` for iterations over arrays or repeated actions.',
    'array': 'Arrays hold lists of values. Use: `[]` to create, `.push()` to add, `.map()` to transform.',
    'object': 'Objects store key-value pairs. Use: `{}` to create, dot notation to access properties.',
  };

  const handleSearch = () => {
    if (!query.trim()) {
      setResponse('Please enter a help query.');
      return;
    }

    const lowercaseQuery = query.toLowerCase();
    let foundResponse = 'Sorry, no predefined help available for that topic.';

    for (const [keyword, answer] of Object.entries(helpResponses)) {
      if (lowercaseQuery.includes(keyword)) {
        foundResponse = answer;
        break;
      }
    }

    setResponse(foundResponse);
  };

  const handleKeywordClick = (keyword: string) => {
    setQuery(keyword);
    setResponse(helpResponses[keyword]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 flex max-w-full">
        <div className="relative w-screen max-w-md">
          <div className="flex h-full flex-col bg-gray-900 border-l border-gray-700 shadow-xl">
            {/* Header */}
            <div className="px-4 py-6 bg-gray-800 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <HelpCircle className="text-purple-400" size={24} />
                  <h2 className="text-xl font-bold">Help & Documentation</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Search Section */}
            <div className="p-4 border-b border-gray-700">
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Ask for help (e.g., 'semicolon', 'error', 'function')"
                  className="w-full px-4 py-3 pl-12 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <button
                  onClick={handleSearch}
                  className="absolute right-2 top-2 px-4 py-1.5 bg-purple-600 hover:bg-purple-700 rounded-md transition-colors"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Response Section */}
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="mb-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
                  <MessageSquare size={20} className="text-blue-400" />
                  Help Response
                </h3>
                <div className="bg-gray-800 rounded-lg p-4 min-h-[100px] border border-gray-700">
                  {response || 'Enter a query above to get help...'}
                </div>
              </div>

              {/* Keywords Section */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Common Help Topics</h3>
                <div className="grid grid-cols-2 gap-2">
                  {Object.keys(helpResponses).map((keyword) => (
                    <button
                      key={keyword}
                      onClick={() => handleKeywordClick(keyword)}
                      className="px-3 py-2 text-sm bg-gray-800 hover:bg-gray-700 rounded-lg border border-gray-700 transition-colors text-left capitalize"
                    >
                      {keyword}
                    </button>
                  ))}
                </div>
              </div>

              {/* Auto-Fix Rules */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3">Auto-Fix Rules</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                    <span>Adds missing semicolons to statements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                    <span>Fixes indentation to 2 spaces per level</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                    <span>Removes trailing and excessive spaces</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                    <span>Fixes common bracket and punctuation mistakes</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}