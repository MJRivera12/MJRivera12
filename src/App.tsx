import { useState, useMemo, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Brain } from 'lucide-react';
import { Neuron3D } from './components/Neuron3D';
import { ViewerUI } from './components/ViewerUI';
import { parseSWC } from './utils/swcParser';
import type { SWCNode } from './utils/swcParser';

function App() {
  const [swcData, setSwcData] = useState<string | null>(null);
  const [visibility, setVisibility] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const neuronData = useMemo<SWCNode[]>(() => {
    return swcData ? parseSWC(swcData) : [];
  }, [swcData]);

  const handleToggleVisibility = (type: number) => {
    setVisibility((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setSwcData(content);
    };
    reader.readAsText(file);
  }, []);

  return (
    <div className="w-screen h-screen bg-gray-900 overflow-hidden relative">
      <ViewerUI
        visibility={visibility}
        onToggleVisibility={handleToggleVisibility}
        onFileUpload={handleFileUpload}
      />

      {!swcData && (
        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
          <div className="flex flex-col items-center gap-4 text-gray-500 opacity-50">
            <Brain className="w-24 h-24" />
            <h1 className="text-2xl font-bold tracking-wider">UPLOAD .SWC FILE</h1>
            <p className="text-sm">Human Neuronal Morphology Viewer</p>
          </div>
        </div>
      )}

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
