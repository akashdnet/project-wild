"use client";

import { useState, useCallback, useEffect } from "react";
import { debounce } from "lodash";
import EventForm from "./Form";

interface ManagerProps {
  onSearch: (searchTerm: string) => void;
}

export default function Manager({ onSearch }: ManagerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Reset search term when component mounts or unmounts
  useEffect(() => {
    return () => onSearch("");
  }, [onSearch]);

  const debouncedSearch = useCallback(
    debounce((term: string) => {
      onSearch(term);
    }, 500),
    [onSearch]
  );

  return (
    <div className="flex flex-col gap-6 mt-6 px-12 w-full mx-auto">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row sm:justify-between items-center p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20 gap-4">
        {/* Search Input */}
        <div className="w-full sm:w-1/3">
          <label htmlFor="guestlistSearch"
            className="text-sm text-white mb-2 block sm:hidden"
          >
            🔍 Search Guestlist
          </label>
          <input
            id="guestlistSearch"
            name="guestlistSearch"
            type="text"
            placeholder="🔍 Search event title..."
            onChange={(e) => debouncedSearch(e.target.value)}
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder:text-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:bg-white/30"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg shadow-lg hover:from-purple-600 hover:to-indigo-700 transition transform hover:scale-105 whitespace-nowrap"
            title="Create a new guestlist entry"
          >
            ✨ Create Entry
          </button>
        </div>
      </div>

      {/* Create Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-10 flex justify-center items-center bg-black/10 backdrop-blur-sm overflow-y-auto animate-fadeIn">
          <EventForm onClose={() => setIsModalOpen(false)} />
        </div>
      )}
      
    </div>
  );
}
