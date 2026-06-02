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
  { type: 4, name: 'Apical Dendrite', color: 'bg-fuchsia-500' },
];

export const ViewerUI: React.FC<ViewerUIProps> = ({ visibility, onToggleVisibility }) => {
  return (
    <div className="absolute top-4 right-4 bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm z-10 border border-gray-200 min-w-[200px]">
      <div className="flex items-center gap-2 border-b pb-2 mb-4 text-gray-800">
        <Layers className="w-5 h-5" />
        <h2 className="text-lg font-semibold">Visibility Controls</h2>
      </div>
      <div className="space-y-3">
        {STRUCTURE_TYPES.map(({ type, name, color }) => {
          const isVisible = visibility[type] !== false;
          return (
            <button
              key={type}
              onClick={() => onToggleVisibility(type)}
              className={cn(
                "flex items-center w-full space-x-3 p-2 rounded-md transition-colors cursor-pointer",
                "hover:bg-gray-100",
                !isVisible && "opacity-60"
              )}
            >
              <div className="flex-shrink-0 text-gray-500">
                {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </div>
              <div className={cn("w-3 h-3 rounded-full flex-shrink-0", color)}></div>
              <span className="text-sm font-medium text-gray-700">{name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};