"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { debounce } from "lodash";

interface SearchableItem {
  id: string;
  name: string;
  mainImage?: string;
}

interface SearchAutocompleteProps<T extends SearchableItem> {
  initialItem?: T;
  onSelectItem: (item: T | null) => void;
  searchAction: (query: string) => Promise<T[]>;
  placeholder: string;
}

export default function SearchAutocomplete<T extends SearchableItem>({
  initialItem,
  onSelectItem,
  searchAction,
  placeholder,
}: SearchAutocompleteProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<T[]>([]);
  const [selectedItem, setSelectedItem] = useState<T | null>(initialItem || null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInputVisible, setIsInputVisible] = useState(!initialItem);

  useEffect(() => {
    if (initialItem) {
      setSelectedItem(initialItem);
      setIsInputVisible(false);
    }
  }, [initialItem]);

  const debouncedSearch = useCallback(
    debounce(async (query: string) => {
      if (query.trim().length < 2) {
        setResults([]);
        return;
      }
      setIsLoading(true);
      try {
        const data = await searchAction(query);
        setResults(data);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 300),
    [searchAction]
  );

  useEffect(() => {
    debouncedSearch(searchTerm);
    return () => {
      debouncedSearch.cancel(); // Clean up to prevent memory leaks
    };
  }, [searchTerm, debouncedSearch]);

  const handleSelect = (item: T) => {
    setSelectedItem(item);
    onSelectItem(item);
    setIsInputVisible(false);
    setSearchTerm("");
    setResults([]);
  };

  const handleClear = () => {
    setSelectedItem(null);
    onSelectItem(null);
    setIsInputVisible(true);
  };

  return (
    <div className="relative">
      {!isInputVisible && selectedItem ? (
        <div className="flex items-center justify-between p-2 bg-white/20 border border-white/30 rounded-lg">
          <div className="flex items-center gap-3">
            {selectedItem.mainImage && (
              <Image
                src={selectedItem.mainImage || "/fallback.png"}
                alt={selectedItem.name}
                width={40}
                height={40}
                className="rounded-md object-cover"
              />
            )}
            <span className="text-white">{selectedItem.name}</span>
          </div>
          <button
            onClick={handleClear}
            type="button"
            className="text-white hover:text-red-400 font-bold text-xl px-2"
          >
            ×
          </button>
        </div>
      ) : (
        <>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={placeholder}
            className="w-full p-2 bg-white/10 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Search input"
          />
          {(isLoading || results.length > 0) && (
            <div className="absolute z-10 w-full mt-1 bg-gray-800 border border-gray-600 rounded-md shadow-lg max-h-60 overflow-y-auto">
              {isLoading ? (
                <div className="p-3 text-center text-gray-400">Searching...</div>
              ) : results.length === 0 ? (
                <div className="p-3 text-center text-gray-400">No results found</div>
              ) : (
                <ul>
                  {results.map((item) => (
                    <li
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-700"
                    >
                      {item.mainImage && (
                        <Image
                          src={item.mainImage || "/fallback.png"}
                          alt={item.name}
                          width={40}
                          height={40}
                          className="rounded-md object-cover"
                        />
                      )}
                      <span className="text-stone-50">{item.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
