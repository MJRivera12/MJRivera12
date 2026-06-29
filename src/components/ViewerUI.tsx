import React from 'react';
import { Upload } from 'lucide-react';
import { cn } from '../utils/cn';

interface ViewerUIProps {
  visibility: Record<number, boolean>;
  onToggleVisibility: (type: number) => void;
  onFileLoaded: (text: string) => void;
}

const STRUCTURE_TYPES = [
  { type: 1, name: 'Soma', color: 'bg-red-500' },
  { type: 2, name: 'Axon', color: 'bg-green-500' },
  { type: 3, name: 'Basal Dendrite', color: 'bg-blue-500' },
  { type: 4, name: 'Apical Dendrite', color: 'bg-fuchsia-500' }, // Magenta-like
];

export const ViewerUI: React.FC<ViewerUIProps> = ({ visibility, onToggleVisibility, onFileLoaded }) => {
  return (
    <div className="absolute top-4 right-4 bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm z-10 border border-gray-200 min-w-[200px]">
      <div className="mb-4 pb-4 border-b border-gray-200">
        <label className={cn("flex items-center justify-center w-full p-2 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-blue-500 transition-colors")}>
          <div className="flex flex-col items-center space-y-1">
            <Upload className="w-5 h-5 text-gray-500" />
            <span className="text-sm font-medium text-gray-600">Upload .swc file</span>
          </div>
          <input
            type="file"
            accept=".swc"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = (e) => {
                const text = e.target?.result;
                if (typeof text === 'string') {
                  onFileLoaded(text);
                }
              };
              reader.readAsText(file);
            }}
          />
        </label>
      </div>
      <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2">Visibility Controls</h2>
      <div className="space-y-3">
        {STRUCTURE_TYPES.map(({ type, name, color }) => (
          <label key={type} className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={visibility[type] !== false} // Default to true if undefined
              onChange={() => onToggleVisibility(type)}
              className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
            />
            <div className={`w-3 h-3 rounded-full ${color}`}></div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{name}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
