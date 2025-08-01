 "use client";

import { useState, useCallback } from "react";
import { debounce } from "lodash";

interface ToolbarProps {
  onSearch: (term: string) => void;
  searchPlaceholder?: string;
  buttonOneLabel?: string;
  buttonOneAction?: () => void;
  buttonTwoLabel?: string;
  buttonTwoComponent?: React.ReactNode;
}

export default function ManagerToolbar({
  onSearch,
  searchPlaceholder = "🔍 Search...",
  buttonOneLabel,
  buttonOneAction,
  buttonTwoLabel,
  buttonTwoComponent,
}: ToolbarProps) {
  const [isButtonTwoOpen, setIsButtonTwoOpen] = useState(false);

  const debouncedSearch = useCallback(
    debounce((term: string) => {
      onSearch(term);
    }, 500),
    [onSearch]
  );

  return (
    <div className="flex flex-col gap-6 mt-6 px-4 max-w-5xl mx-auto">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:justify-between items-center p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 gap-4">
        {/* Search Input */}
        <div className="w-full sm:w-1/3">
          <label htmlFor="toolbar-search" className="text-sm text-white mb-2 block sm:hidden">
            Search
          </label>
          <input
            id="toolbar-search"
            type="text"
            placeholder={searchPlaceholder}
            onChange={(e) => debouncedSearch(e.target.value)}
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder:text-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 transition hover:bg-white/30"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          {buttonOneLabel && (
            <button
              onClick={buttonOneAction}
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-lg shadow-lg hover:from-cyan-600 hover:to-teal-600 transition transform hover:scale-105"
            >
              {buttonOneLabel}
            </button>
          )}

          {buttonTwoLabel && (
            <button
              onClick={() => setIsButtonTwoOpen(true)}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg shadow-lg hover:from-purple-600 hover:to-indigo-700 transition transform hover:scale-105"
            >
              {buttonTwoLabel}
            </button>
          )}
        </div>
      </div>

      {/* Button 2 Modal */}
      {isButtonTwoOpen && buttonTwoComponent && (
        <div className="fixed inset-0 z-10 flex justify-center items-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
          {buttonTwoComponent}
        </div>
      )}
    </div>
  );
}
