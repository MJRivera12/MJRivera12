import React from 'react';

interface ViewerUIProps {
  visibility: Record<number, boolean>;
  onToggleVisibility: (type: number) => void;
  onFileUpload: (file: File) => void;
  fileName?: string;
}

const STRUCTURE_TYPES = [
  { type: 1, name: 'Soma', color: 'bg-red-500' },
  { type: 2, name: 'Axon', color: 'bg-green-500' },
  { type: 3, name: 'Basal Dendrite', color: 'bg-blue-500' },
  { type: 4, name: 'Apical Dendrite', color: 'bg-fuchsia-500' }, // Magenta-like
];

export const ViewerUI: React.FC<ViewerUIProps> = ({ visibility, onToggleVisibility, onFileUpload, fileName }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  return (
    <div className="absolute top-4 right-4 bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm z-10 border border-gray-200 min-w-[200px] flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold mb-2 text-gray-800 border-b pb-2">Load SWC File</h2>
        <div className="flex flex-col gap-2">
          <input
            type="file"
            accept=".swc"
            onChange={handleFileChange}
            className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
          />
          {fileName && (
            <p className="text-xs text-gray-500 break-all">
              Loaded: <span className="font-medium text-gray-700">{fileName}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2 text-gray-800 border-b pb-2">Visibility Controls</h2>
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
    </div>
  );
};
