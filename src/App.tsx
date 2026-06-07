import { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Upload } from 'lucide-react';
import { Neuron3D } from './components/Neuron3D';
import { ViewerUI } from './components/ViewerUI';
import { parseSWC } from './utils/swcParser';
import type { SWCNode } from './utils/swcParser';

// Synthetic sample SWC data for testing
const SAMPLE_SWC = `
# id type x y z radius parentId
1 1 0 0 0 10 -1
2 3 0 10 0 2 1
3 3 0 20 0 2 2
4 3 -5 25 0 2 3
5 3 5 25 0 2 3
6 2 0 -10 0 1.5 1
7 2 0 -20 0 1.5 6
8 2 0 -30 0 1.5 7
9 4 10 0 0 2 1
10 4 20 0 0 2 9
11 4 25 5 0 2 10
12 4 25 -5 0 2 10
`;

function App() {
  const [swcData, setSwcData] = useState<string>(SAMPLE_SWC);
  const [visibility, setVisibility] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const neuronData = useMemo<SWCNode[]>(() => parseSWC(swcData), [swcData]);

  const handleToggleVisibility = (type: number) => {
    setVisibility((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result;
        if (typeof text === 'string') {
          setSwcData(text);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-900 overflow-hidden relative">
      <ViewerUI visibility={visibility} onToggleVisibility={handleToggleVisibility} />

      <div className="absolute top-4 left-4 z-10">
        <label className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white text-gray-800 rounded-lg shadow-lg backdrop-blur-sm border border-gray-200 cursor-pointer transition-colors font-medium">
          <Upload size={18} />
          <span>Upload SWC</span>
          <input
            type="file"
            accept=".swc"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      <Canvas camera={{ position: [0, 0, 80], fov: 45 }}>
        <color attach="background" args={['#111827']} />
        <ambientLight intensity={0.5} />
        <pointLight position={[100, 100, 100]} intensity={1} />
        <pointLight position={[-100, -100, -100]} intensity={0.5} />

        <Neuron3D data={neuronData} visibility={visibility} />

        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}

export default App;
