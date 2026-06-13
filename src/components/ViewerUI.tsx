import React from 'react';
import { Eye, EyeOff, Layers } from 'lucide-react';
import { cn } from '../utils/cn';

interface ViewerUIProps {
  visibility: Record<number, boolean>;
  onToggleVisibility: (type: number) => void;
}

const STRUCTURE_TYPES = [
  { type: 1, name: 'Soma', color: 'bg-red-500' },
  { type: 2, name: 'Axon', color: 'bg-green-500' },
  { type: 3, name: 'Basal Dendrite', color: 'bg-blue-500' },
  { type: 4, name: 'Apical Dendrite', color: 'bg-fuchsia-500' }, // Magenta-like
];

export const ViewerUI: React.FC<ViewerUIProps> = ({ visibility, onToggleVisibility }) => {
  return (
    <div className="absolute top-4 right-4 bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm z-10 border border-gray-200 min-w-[200px]">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2 flex items-center gap-2">
        <Layers className="w-5 h-5 text-gray-700" />
        Visibility Controls
      </h2>
      <div className="space-y-3">
        {STRUCTURE_TYPES.map(({ type, name, color }) => {
          const isVisible = visibility[type] !== false; // Default to true if undefined
          return (
            <button
              key={type}
              onClick={() => onToggleVisibility(type)}
              className="flex items-center space-x-3 w-full text-left group outline-none"
            >
              <div
                className={cn(
                  "p-1 rounded-md transition-colors",
                  isVisible ? "text-gray-700 bg-gray-100 group-hover:bg-gray-200" : "text-gray-400 bg-transparent group-hover:bg-gray-50"
                )}
              >
                {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </div>
              <div className={`w-3 h-3 rounded-full ${color}`}></div>
              <span className={cn(
                "text-sm font-medium transition-colors",
                isVisible ? "text-gray-700 group-hover:text-gray-900" : "text-gray-400 group-hover:text-gray-500"
              )}>
                {name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
