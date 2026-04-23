import { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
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
  const [swcText, setSwcText] = useState(SAMPLE_SWC);
  const [visibility, setVisibility] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const neuronData = useMemo<SWCNode[]>(() => parseSWC(swcText), [swcText]);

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
          setSwcText(text);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-900 overflow-hidden relative">
      <div className="absolute top-4 left-4 z-10 bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload SWC File
        </label>
        <input
          type="file"
          accept=".swc"
          onChange={handleFileUpload}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-md file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />
      </div>

      <ViewerUI visibility={visibility} onToggleVisibility={handleToggleVisibility} neuronData={neuronData} />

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
