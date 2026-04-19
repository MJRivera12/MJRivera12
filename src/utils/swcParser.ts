export interface SWCNode {
  id: number;
  type: number;
  x: number;
  y: number;
  z: number;
  radius: number;
  parentId: number;
}

export function parseSWC(swcText: string): SWCNode[] {
  const nodes: SWCNode[] = [];
  const lines = swcText.split('\n');

  for (const line of lines) {
    const trimmedLine = line.trim();
    // Ignore empty lines and comments
    if (!trimmedLine || trimmedLine.startsWith('#')) {
      continue;
    }

    const parts = trimmedLine.split(/\s+/);
    if (parts.length >= 7) {
      nodes.push({
        id: parseInt(parts[0], 10),
        type: parseInt(parts[1], 10),
        x: parseFloat(parts[2]),
        y: parseFloat(parts[3]),
        z: parseFloat(parts[4]),
        radius: parseFloat(parts[5]),
        parentId: parseInt(parts[6], 10),
      });
    }
  }

  return nodes;
}
