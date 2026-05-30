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
      <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2 flex items-center justify-between">
        Visibility
      </h2>
      <div className="space-y-2">
        {STRUCTURE_TYPES.map(({ type, name, color }) => {
          const isVisible = visibility[type] !== false;
          return (
            <button
              key={type}
              onClick={() => onToggleVisibility(type)}
              className={cn(
                "flex items-center justify-between w-full p-2 rounded-md transition-colors cursor-pointer",
                isVisible ? "bg-gray-100 hover:bg-gray-200" : "bg-white hover:bg-gray-50 opacity-70"
              )}
            >
              <div className="flex items-center space-x-3">
                <div className={cn("w-3 h-3 rounded-full", color)}></div>
                <span className="text-sm font-medium text-gray-700">{name}</span>
              </div>
              {isVisible ? <Eye size={16} className="text-gray-600" /> : <EyeOff size={16} className="text-gray-400" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
