import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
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
      <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2">Visibility Controls</h2>
      <div className="space-y-3">
        {STRUCTURE_TYPES.map(({ type, name, color }) => {
          const isVisible = visibility[type] !== false; // Default to true if undefined
          return (
            <button
              key={type}
              onClick={() => onToggleVisibility(type)}
              className="w-full flex items-center justify-between group py-1"
            >
              <div className="flex items-center space-x-3">
                <div className={cn("w-3 h-3 rounded-full", color, !isVisible && "opacity-50 grayscale")}></div>
                <span className={cn("text-sm font-medium transition-colors", isVisible ? "text-gray-700 group-hover:text-gray-900" : "text-gray-400")}>
                  {name}
                </span>
              </div>
              <div className="text-gray-500 group-hover:text-gray-700 transition-colors">
                {isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
