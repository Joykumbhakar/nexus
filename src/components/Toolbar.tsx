import React from 'react';
import { motion } from 'framer-motion';
import { Layout, User, Database, Shield } from 'lucide-react';
import { useStore } from '../store/store';
import { v4 as uuidv4 } from 'uuid';

const Toolbar: React.FC = () => {
  const addNode = useStore(state => state.addNode);

  const handleAddNode = (icon: string, title: string, content: string) => {
    addNode({
      id: uuidv4(),
      type: 'glassNode',
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: { title, icon, content }
    });
  };

  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200, delay: 0.2 }}
      className="glass-panel"
      style={{
        position: 'absolute',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '16px',
        padding: '12px 24px',
        zIndex: 10
      }}
    >
      <button 
        onClick={() => handleAddNode('User', 'New User', 'id: UUID\nrole: string')}
        style={buttonStyle}
      >
        <User size={20} color="var(--text-primary)" />
      </button>
      <button 
        onClick={() => handleAddNode('Database', 'New Schema', 'table new_table {}')}
        style={buttonStyle}
      >
        <Database size={20} color="var(--text-primary)" />
      </button>
      <button 
        onClick={() => handleAddNode('Shield', 'Security Policy', 'allow read, write;')}
        style={buttonStyle}
      >
        <Shield size={20} color="var(--text-primary)" />
      </button>
      <button 
        onClick={() => handleAddNode('Layout', 'UI Component', '<div />')}
        style={buttonStyle}
      >
        <Layout size={20} color="var(--text-primary)" />
      </button>
    </motion.div>
  );
};

const buttonStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '8px',
  padding: '10px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all 0.2s'
};

export default Toolbar;
