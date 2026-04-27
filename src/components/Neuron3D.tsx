import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { SWCNode } from '../utils/swcParser';

interface Neuron3DProps {
  data: SWCNode[];
  visibility: Record<number, boolean>;
}

const TYPE_COLORS: Record<number, string> = {
  1: '#ff0000', // Soma (Red)
  2: '#00ff00', // Axon (Green)
  3: '#0000ff', // Basal dendrite (Blue)
  4: '#ff00ff', // Apical dendrite (Magenta)
};

export const Neuron3D: React.FC<Neuron3DProps> = ({ data, visibility }) => {
  const { nodes, segments } = useMemo(() => {
    const nodeMap = new Map<number, SWCNode>();
    data.forEach((node) => nodeMap.set(node.id, node));

    const somaNodes: SWCNode[] = [];
    const connectionSegments: { start: THREE.Vector3; end: THREE.Vector3; startRadius: number; endRadius: number; color: string; type: number }[] = [];

    data.forEach((node) => {
      if (!visibility[node.type]) return;

      if (node.type === 1) {
        somaNodes.push(node);
      }

      if (node.parentId !== -1) {
        const parent = nodeMap.get(node.parentId);
        if (parent && visibility[parent.type]) {
          connectionSegments.push({
            start: new THREE.Vector3(parent.x, parent.y, parent.z),
            end: new THREE.Vector3(node.x, node.y, node.z),
            startRadius: parent.radius,
            endRadius: node.radius,
            color: TYPE_COLORS[node.type] || '#ffffff',
            type: node.type,
          });
        }
      }
    });

    return { nodes: somaNodes, segments: connectionSegments };
  }, [data, visibility]);

  return (
    <group>
      {/* Render Soma */}
      {nodes.map((node) => (
        <mesh key={node.id} position={[node.x, node.y, node.z]}>
          <sphereGeometry args={[node.radius, 16, 16]} />
          <meshStandardMaterial color={TYPE_COLORS[node.type] || '#ffffff'} />
        </mesh>
      ))}

      {/* Render Segments (Dendrites, Axons) */}
      {segments.map((segment, index) => {
        const distance = segment.start.distanceTo(segment.end);
        // Avoid rendering segments with 0 distance
        if (distance === 0) return null;

        const position = segment.start.clone().lerp(segment.end, 0.5);
        const quaternion = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          segment.end.clone().sub(segment.start).normalize()
        );

        return (
          <mesh key={`segment-${index}`} position={position} quaternion={quaternion}>
            {/* Map cylinder radii to SWC node radii */}
            <cylinderGeometry args={[segment.endRadius, segment.startRadius, distance, 8]} />
            <meshStandardMaterial color={segment.color} />
          </mesh>
        );
      })}
    </group>
  );
};
