import React, { useMemo } from 'react';
import type { SWCNode } from '../utils/swcParser';

interface ViewerUIProps {
  visibility: Record<number, boolean>;
  onToggleVisibility: (type: number) => void;
  neuronData: SWCNode[];
}

const STRUCTURE_TYPES = [
  { type: 1, name: 'Soma', color: 'bg-red-500' },
  { type: 2, name: 'Axon', color: 'bg-green-500' },
  { type: 3, name: 'Basal Dendrite', color: 'bg-blue-500' },
  { type: 4, name: 'Apical Dendrite', color: 'bg-fuchsia-500' }, // Magenta-like
];

export const ViewerUI: React.FC<ViewerUIProps> = ({ visibility, onToggleVisibility, neuronData }) => {
  const stats = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
    neuronData.forEach((node) => {
      if (counts[node.type] !== undefined) {
        counts[node.type]++;
      }
    });
    return counts;
  }, [neuronData]);

  return (
    <div className="absolute top-4 right-4 bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm z-10 border border-gray-200 min-w-[250px]">
      <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2">Visibility Controls</h2>
      <div className="space-y-3">
        {STRUCTURE_TYPES.map(({ type, name, color }) => (
          <label key={type} className="flex items-center justify-between cursor-pointer group">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={visibility[type] !== false} // Default to true if undefined
                onChange={() => onToggleVisibility(type)}
                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
              />
              <div className={`w-3 h-3 rounded-full ${color}`}></div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{name}</span>
            </div>
            <span className="text-xs text-gray-500 font-mono">{stats[type] || 0} nodes</span>
          </label>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm font-medium text-gray-700">Total Nodes: <span className="font-mono">{neuronData.length}</span></p>
      </div>
    </div>
  );
};
