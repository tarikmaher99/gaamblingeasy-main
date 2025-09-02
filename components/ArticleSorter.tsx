import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, SortAsc, Sparkles, Clock, ArrowUpDown, BookOpen, Zap, Calendar } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export type SortOption = 'newest' | 'oldest' | 'title-asc' | 'title-desc' | 'read-time-asc' | 'read-time-desc';

interface ArticleSorterProps {
  currentSort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const sortOptions: { value: SortOption; label: string; icon: React.ReactNode }[] = [
  { value: 'newest', label: 'Newest First', icon: <Zap className="w-4 h-4" /> },
  { value: 'oldest', label: 'Oldest First', icon: <Calendar className="w-4 h-4" /> },
  { value: 'title-asc', label: 'Title A-Z', icon: <ArrowUpDown className="w-4 h-4" /> },
  { value: 'title-desc', label: 'Title Z-A', icon: <ArrowUpDown className="w-4 h-4 rotate-180" /> },
  { value: 'read-time-asc', label: 'Shortest Read', icon: <Clock className="w-4 h-4" /> },
  { value: 'read-time-desc', label: 'Longest Read', icon: <BookOpen className="w-4 h-4" /> },
];

export default function ArticleSorter({ currentSort, onSortChange }: ArticleSorterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useLanguage();
  const currentOption = sortOptions.find(option => option.value === currentSort)!;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center space-x-3 px-6 py-4 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 hover:from-red-900/50 hover:via-red-800/50 hover:to-red-900/50 border-2 border-gray-600 hover:border-red-500 text-white rounded-xl transition-all duration-300 min-w-[200px] shadow-lg hover:shadow-red-500/25 transform hover:scale-105"
      >
                <div className="flex items-center space-x-2">
          <div className="text-red-400 group-hover:text-yellow-400 transition-colors duration-300">
            {React.cloneElement(currentOption.icon as React.ReactElement<any>, { className: "w-5 h-5" })}
          </div>
          <span className="text-sm font-semibold">{currentOption.label}</span>
        </div>
        <div className={`ml-auto transition-all duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
          <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-red-400" />
        </div>
      </button>

      {isOpen && (
                 <div className="absolute right-0 mt-3 w-full bg-gradient-to-b from-gray-900/95 to-gray-800/95 backdrop-blur-xl border border-red-500/30 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in slide-in-from-top-2 duration-200">
          <div className="p-3">
            <div className="text-xs text-gray-400 font-medium mb-3 px-2">Sort Articles By</div>
            <div className="space-y-1">
              {sortOptions
                .filter(option => option.value !== currentSort)
                .map((option, index) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onSortChange(option.value);
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 text-sm rounded-lg transition-all duration-200 flex items-center justify-between group text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-gray-700/50 hover:to-gray-600/50"
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-gray-400 group-hover:text-white transition-colors duration-200">
                      {React.cloneElement(option.icon as React.ReactElement<any>, { className: "w-5 h-5" })}
                    </div>
                    <span className="font-medium">{option.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
