import { create } from 'zustand';
import * as Y from 'yjs';
import { WebrtcProvider } from 'y-webrtc';
import type { Node, Edge } from 'reactflow';

// Create a local Yjs document
export const doc = new Y.Doc();
export const webrtcProvider = new WebrtcProvider('nexus-room', doc);


// Create shared types
export const yNodes = doc.getMap<Node>('nodes');
export const yEdges = doc.getMap<Edge>('edges');

interface AppState {
  nodes: Node[];
  edges: Edge[];
  focusedNode: string | null;
  setFocusedNode: (id: string | null) => void;
  addNode: (node: Node) => void;
  updateNodePos: (id: string, position: { x: number; y: number }) => void;
  addEdge: (edge: Edge) => void;
  syncFromYjs: () => void;
}

export const useStore = create<AppState>((set) => ({
  nodes: [],
  edges: [],
  focusedNode: null,
  
  setFocusedNode: (id) => set({ focusedNode: id }),
  
  addNode: (node) => {
    yNodes.set(node.id, node);
  },
  
  updateNodePos: (id, position) => {
    const node = yNodes.get(id);
    if (node) {
      yNodes.set(id, { ...node, position });
    }
  },
  
  addEdge: (edge) => {
    yEdges.set(edge.id, edge);
  },
  
  syncFromYjs: () => {
    set({
      nodes: Array.from(yNodes.values()),
      edges: Array.from(yEdges.values()),
    });
  }
}));

// Listen for Yjs changes to update Zustand
yNodes.observe(() => {
  useStore.getState().syncFromYjs();
});

yEdges.observe(() => {
  useStore.getState().syncFromYjs();
});

// Setup initial demo data if empty
if (Array.from(yNodes.keys()).length === 0) {
  yNodes.set('1', {
    id: '1',
    type: 'glassNode',
    position: { x: 250, y: 150 },
    data: { title: 'User Entity', icon: 'User', content: 'id: UUID\nname: string\nemail: string' }
  });
  yNodes.set('2', {
    id: '2',
    type: 'glassNode',
    position: { x: 600, y: 150 },
    data: { title: 'Auth Service', icon: 'Shield', content: 'function login() {\n  return token;\n}' }
  });
  yEdges.set('e1-2', {
    id: 'e1-2',
    source: '1',
    target: '2',
    animated: true
  });
}
