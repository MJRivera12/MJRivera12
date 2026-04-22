import React from 'react';

import type { SWCNode } from '../utils/swcParser';

interface ViewerUIProps {
  visibility: Record<number, boolean>;
  onToggleVisibility: (type: number) => void;
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  data: SWCNode[];
}

const STRUCTURE_TYPES = [
  { type: 1, name: 'Soma', color: 'bg-red-500' },
  { type: 2, name: 'Axon', color: 'bg-green-500' },
  { type: 3, name: 'Basal Dendrite', color: 'bg-blue-500' },
  { type: 4, name: 'Apical Dendrite', color: 'bg-fuchsia-500' }, // Magenta-like
];

export const ViewerUI: React.FC<ViewerUIProps> = ({ visibility, onToggleVisibility, onFileUpload, data }) => {
  const stats = React.useMemo(() => {
    let soma = 0, axon = 0, basal = 0, apical = 0;
    data.forEach(node => {
      if (node.type === 1) soma++;
      else if (node.type === 2) axon++;
      else if (node.type === 3) basal++;
      else if (node.type === 4) apical++;
    });
    return { total: data.length, soma, axon, basal, apical };
  }, [data]);

  return (
    <div className="absolute top-4 right-4 bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm z-10 border border-gray-200 min-w-[200px]">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2">Controls</h2>

      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Statistics</h3>
        <div className="text-xs text-gray-600 space-y-1 mb-4 bg-gray-50 p-2 rounded">
          <div className="flex justify-between"><span>Total Nodes:</span> <span className="font-medium">{stats.total}</span></div>
          <div className="flex justify-between"><span>Soma:</span> <span className="font-medium">{stats.soma}</span></div>
          <div className="flex justify-between"><span>Axon:</span> <span className="font-medium">{stats.axon}</span></div>
          <div className="flex justify-between"><span>Basal Dendrite:</span> <span className="font-medium">{stats.basal}</span></div>
          <div className="flex justify-between"><span>Apical Dendrite:</span> <span className="font-medium">{stats.apical}</span></div>
        </div>

        <h3 className="text-sm font-semibold text-gray-700 mb-2">Upload .swc File</h3>
        <input
          type="file"
          accept=".swc"
          onChange={onFileUpload}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-md file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100
            cursor-pointer"
        />
      </div>

      <h3 className="text-sm font-semibold text-gray-700 mb-2 border-t pt-4">Visibility</h3>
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
