import { useCallback } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  ConnectionMode
} from 'reactflow';
import type { Connection } from 'reactflow';
import 'reactflow/dist/style.css';
import { useStore } from './store/store';
import GlassNode from './components/GlassNode';
import Toolbar from './components/Toolbar';
import { v4 as uuidv4 } from 'uuid';
import { motion, AnimatePresence } from 'framer-motion';

const nodeTypes = {
  glassNode: GlassNode,
};

function App() {
  const { nodes, edges, setFocusedNode, updateNodePos, addEdge, focusedNode } = useStore();

  const onNodesChange = useCallback((changes: any[]) => {
    changes.forEach((change) => {
      if (change.type === 'position' && change.position) {
        updateNodePos(change.id, change.position);
      }
    });
  }, [updateNodePos]);

  const onConnect = useCallback((params: Connection) => {
    const newEdge = {
      ...params,
      id: uuidv4(),
      animated: true,
    };
    addEdge(newEdge as any);
  }, [addEdge]);

  const onNodeClick = useCallback((_: any, node: any) => {
    setFocusedNode(node.id);
  }, [setFocusedNode]);

  const onPaneClick = useCallback(() => {
    setFocusedNode(null);
  }, [setFocusedNode]);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      
      {/* Background Dimmer when focusing */}
      <AnimatePresence>
        {focusedNode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.4)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        )}
      </AnimatePresence>

      <div style={{ width: '100%', height: '100%', zIndex: 2, position: 'relative' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          connectionMode={ConnectionMode.Loose}
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Background color="rgba(255,255,255,0.1)" gap={16} />
          <Controls style={{ background: 'var(--panel-bg)', border: '1px solid var(--panel-border)', fill: 'white' }} />
        </ReactFlow>
      </div>

      <Toolbar />
    </div>
  );
}

export default App;
