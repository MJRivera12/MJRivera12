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
  const [visibility, setVisibility] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const [swcContent, setSwcContent] = useState<string>(SAMPLE_SWC);
  const [fileName, setFileName] = useState<string>('sample.swc');

  const neuronData = useMemo<SWCNode[]>(() => parseSWC(swcContent), [swcContent]);

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result;
      if (typeof content === 'string') {
        setSwcContent(content);
        setFileName(file.name);
      }
    };
    reader.readAsText(file);
  };

  const handleToggleVisibility = (type: number) => {
    setVisibility((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  return (
    <div className="w-screen h-screen bg-gray-900 overflow-hidden relative">
      <ViewerUI
        visibility={visibility}
        onToggleVisibility={handleToggleVisibility}
        onFileUpload={handleFileUpload}
        fileName={fileName}
      />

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
