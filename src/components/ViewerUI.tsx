import React from 'react';
import { Upload } from 'lucide-react';
import { cn } from '../utils/cn';

interface ViewerUIProps {
  visibility: Record<number, boolean>;
  onToggleVisibility: (type: number) => void;
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const STRUCTURE_TYPES = [
  { type: 1, name: 'Soma', color: 'bg-red-500' },
  { type: 2, name: 'Axon', color: 'bg-green-500' },
  { type: 3, name: 'Basal Dendrite', color: 'bg-blue-500' },
  { type: 4, name: 'Apical Dendrite', color: 'bg-fuchsia-500' }, // Magenta-like
];

export const ViewerUI: React.FC<ViewerUIProps> = ({ visibility, onToggleVisibility, onFileUpload }) => {
  return (
    <div className="absolute top-4 right-4 flex flex-col gap-4 z-10 w-64">
      {/* Upload Control */}
      <div className="bg-gray-800/90 backdrop-blur-sm p-4 rounded-xl border border-gray-700/50 shadow-2xl">
        <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer hover:bg-gray-700/50 hover:border-gray-500 transition-all group">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="w-6 h-6 mb-2 text-gray-400 group-hover:text-blue-400 transition-colors" />
            <p className="text-xs text-gray-400 font-medium">Upload .swc file</p>
          </div>
          <input type="file" className="hidden" accept=".swc" onChange={onFileUpload} />
        </label>
      </div>

      {/* Visibility Controls */}
      <div className="bg-gray-800/90 backdrop-blur-sm p-4 rounded-xl border border-gray-700/50 shadow-2xl">
        <h2 className="text-sm font-semibold mb-3 text-gray-200 uppercase tracking-wider">Structures</h2>
        <div className="space-y-2">
          {STRUCTURE_TYPES.map(({ type, name, color }) => (
            <label key={type} className="flex items-center space-x-3 cursor-pointer group p-1.5 rounded-md hover:bg-gray-700/50 transition-colors">
              <input
                type="checkbox"
                checked={visibility[type] !== false}
                onChange={() => onToggleVisibility(type)}
                className="w-4 h-4 rounded border-gray-600 text-blue-500 focus:ring-blue-500/50 focus:ring-offset-gray-800 bg-gray-700 transition-all cursor-pointer"
              />
              <div className={cn("w-3 h-3 rounded-full shadow-sm", color)} />
              <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{name}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
