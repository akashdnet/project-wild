"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { debounce } from "lodash";
import { citiesActions } from "@/server/features";
import { ICities } from "@/server/features/cities/cities.interface";

// interface Props {
//   onSelectEvent: (event: ICities | ICities | null) => void;
//   initialEvent?: ICities | ICities;
// }

export default function EventSearchAutocomplete({ onSelectEvent, initialEvent }:any) {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<ICities[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<ICities | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInputVisible, setIsInputVisible] = useState(true);
  const searchContainerRef = useRef<HTMLDivElement>(null);





  useEffect(() => {
    if (initialEvent) {
      setSelectedEvent(initialEvent);
      setIsInputVisible(false);
    }
  }, [initialEvent]);

  const debouncedSearch = useCallback(
    debounce(async (query: string) => {
      if (query.trim().length < 0) {
        setResults([]);
        return;
      }
      setIsLoading(true);
      const data = await citiesActions.searchCitiesAction(query);
      console.log(`
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        cites`, data)
      setResults(data);
      setIsLoading(false);
    }, 300),
    []
  );

  useEffect(() => {
    debouncedSearch(searchTerm);
  }, [searchTerm, debouncedSearch]);
  
  const handleSelect = (event: ICities) => {
    setSelectedEvent(event);
    onSelectEvent(event);
    setIsInputVisible(false);
    setSearchTerm("");
    setResults([]);
  };

  const handleClear = () => {
    setSelectedEvent(null);
    onSelectEvent(null);
    setIsInputVisible(true);
  };

  return (
    <div className="relative" ref={searchContainerRef}>
      {!isInputVisible && selectedEvent ? (
        <div className="flex items-center justify-between p-2 bg-white/20 border border-white/30 rounded-lg">
          <div className="flex items-center gap-3">
            {selectedEvent?.mainImage && (
              <Image src={selectedEvent.mainImage} alt={selectedEvent.title} width={40} height={40} className="rounded-md object-cover" />
            )}
            <span className="text-white">{selectedEvent.title}</span>
          </div>
          <button onClick={handleClear} type="button" className="text-white hover:text-red-400 font-bold text-xl px-2">×</button>
        </div>
      ) : (
        <>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for an event..."
            className="w-full p-2 bg-white/10 border border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {(isLoading || results.length > 0) && (
             <div className="absolute z-10 w-full mt-1 bg-gray-800 border border-gray-600 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {isLoading ? (
                    <div className="p-3 text-center text-gray-400">Searching...</div>
                ) : (
                    <ul>
                    {results.map((event) => (
                        <li key={event.id} onClick={() => handleSelect(event)} className="flex text-stone-50 items-center gap-3 p-3 cursor-pointer hover:bg-gray-700">
                          {event.mainImage && <Image src={event.mainImage} alt={event.title} width={40} height={40} className="rounded-md object-cover" />}
                          <span className="text-stone-50">{event.title}</span>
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