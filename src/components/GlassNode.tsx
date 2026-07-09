import React from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import { motion } from 'framer-motion';
import { User, Shield, Database, Layout } from 'lucide-react';
import { useStore } from '../store/store';

const iconMap = {
  User: <User size={18} color="var(--accent-color)" />,
  Shield: <Shield size={18} color="var(--accent-color)" />,
  Database: <Database size={18} color="var(--accent-color)" />,
  Layout: <Layout size={18} color="var(--accent-color)" />,
};

const GlassNode: React.FC<NodeProps> = ({ id, data, selected }) => {
  const focusedNode = useStore(state => state.focusedNode);
  
  // Calculate if we are blurred due to another node being focused
  const isBlurred = focusedNode !== null && focusedNode !== id;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ 
        scale: selected ? 1.05 : 1,
        opacity: isBlurred ? 0.3 : 1,
        filter: isBlurred ? 'blur(4px)' : 'blur(0px)'
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`glass-panel ${selected ? 'selected' : ''}`}
      style={{ 
        padding: '16px', 
        minWidth: '200px',
        border: selected ? '2px solid var(--accent-color)' : '1px solid var(--panel-border)',
        cursor: 'pointer'
      }}
    >
      <Handle type="target" position={Position.Left} />
      
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px', gap: '8px' }}>
        {iconMap[data.icon as keyof typeof iconMap] || <Layout size={18} />}
        <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>{data.title}</h3>
      </div>
      
      <div style={{ 
        background: 'rgba(0,0,0,0.3)', 
        padding: '8px', 
        borderRadius: '6px',
        fontSize: '12px',
        fontFamily: 'monospace',
        whiteSpace: 'pre-wrap',
        color: 'var(--text-secondary)'
      }}>
        {data.content}
      </div>

      <Handle type="source" position={Position.Right} />
    </motion.div>
  );
};

export default GlassNode;
