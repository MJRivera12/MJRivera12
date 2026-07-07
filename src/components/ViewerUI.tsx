import React from 'react';
import { Upload } from 'lucide-react';
import { cn } from '../utils/cn';

interface ViewerUIProps {
  visibility: Record<number, boolean>;
  onToggleVisibility: (type: number) => void;
  onFileUpload: (content: string) => void;
}

const STRUCTURE_TYPES = [
  { type: 1, name: 'Soma', color: 'bg-red-500' },
  { type: 2, name: 'Axon', color: 'bg-green-500' },
  { type: 3, name: 'Basal Dendrite', color: 'bg-blue-500' },
  { type: 4, name: 'Apical Dendrite', color: 'bg-fuchsia-500' }, // Magenta-like
];

export const ViewerUI: React.FC<ViewerUIProps> = ({ visibility, onToggleVisibility, onFileUpload }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        onFileUpload(text);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="absolute top-4 right-4 bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm z-10 border border-gray-200 min-w-[200px]">
      <div className="mb-4 pb-4 border-b border-gray-200">
        <label className={cn(
          "flex items-center justify-center w-full px-4 py-2 text-sm font-medium",
          "text-white bg-blue-600 rounded-md shadow-sm cursor-pointer",
          "hover:bg-blue-700 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2",
          "transition-colors"
        )}>
          <Upload className="w-4 h-4 mr-2" />
          Load SWC File
          <input
            type="file"
            accept=".swc"
            onChange={handleFileChange}
            className="sr-only"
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
