import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../utils/cn';

interface ViewerUIProps {
  visibility: Record<number, boolean>;
  onToggleVisibility: (type: number) => void;
}

const STRUCTURE_TYPES = [
  { type: 1, name: 'Soma', color: 'bg-red-500', textClass: 'text-red-500' },
  { type: 2, name: 'Axon', color: 'bg-green-500', textClass: 'text-green-500' },
  { type: 3, name: 'Basal Dendrite', color: 'bg-blue-500', textClass: 'text-blue-500' },
  { type: 4, name: 'Apical Dendrite', color: 'bg-fuchsia-500', textClass: 'text-fuchsia-500' }, // Magenta-like
];

export const ViewerUI: React.FC<ViewerUIProps> = ({ visibility, onToggleVisibility }) => {
  return (
    <div className="absolute top-4 right-4 bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm z-10 border border-gray-200 min-w-[200px]">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2">Visibility Controls</h2>
      <div className="space-y-3">
        {STRUCTURE_TYPES.map(({ type, name, color, textClass }) => {
          const isVisible = visibility[type] !== false; // Default to true if undefined
          return (
            <button
              key={type}
              onClick={() => onToggleVisibility(type)}
              className={cn(
                "w-full flex items-center space-x-3 cursor-pointer group p-1.5 rounded-md transition-colors",
                isVisible ? "hover:bg-gray-100" : "opacity-60 hover:bg-gray-100 hover:opacity-100"
              )}
            >
              <div className={cn("flex-shrink-0 transition-colors", isVisible ? textClass : "text-gray-400")}>
                {isVisible ? <Eye size={18} /> : <EyeOff size={18} />}
              </div>
              <div className={cn("w-3 h-3 rounded-full", color)}></div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
