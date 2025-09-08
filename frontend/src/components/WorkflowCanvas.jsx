import React, { useState, useCallback } from "react";
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap, 
  addEdge, 
  useNodesState, 
  useEdgesState,
  ConnectionMode
} from "react-flow-renderer";

const initialNodes = [
  { 
    id: "1", 
    type: "input", 
    position: { x: 50, y: 100 }, 
    data: { 
      label: (
        <div className="flex items-center gap-2 p-2">
          <span className="text-lg">💬</span>
          <span className="font-medium">User Query</span>
        </div>
      )
    },
    style: {
      background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      color: 'white',
      border: '2px solid #1e40af',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
    }
  },
  { 
    id: "2", 
    position: { x: 300, y: 100 }, 
    data: { 
      label: (
        <div className="flex items-center gap-2 p-2">
          <span className="text-lg">📚</span>
          <span className="font-medium">Knowledge Base</span>
        </div>
      )
    },
    style: {
      background: 'linear-gradient(135deg, #10b981, #059669)',
      color: 'white',
      border: '2px solid #047857',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
    }
  },
  { 
    id: "3", 
    position: { x: 550, y: 100 }, 
    data: { 
      label: (
        <div className="flex items-center gap-2 p-2">
          <span className="text-lg">🤖</span>
          <span className="font-medium">LLM Engine</span>
        </div>
      )
    },
    style: {
      background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      color: 'white',
      border: '2px solid #6d28d9',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
    }
  },
  { 
    id: "4", 
    type: "output", 
    position: { x: 800, y: 100 }, 
    data: { 
      label: (
        <div className="flex items-center gap-2 p-2">
          <span className="text-lg">📤</span>
          <span className="font-medium">Output</span>
        </div>
      )
    },
    style: {
      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
      color: 'white',
      border: '2px solid #b45309',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
    }
  },
];

const initialEdges = [
  { 
    id: "e1-2", 
    source: "1", 
    target: "2",
    style: { stroke: '#6366f1', strokeWidth: 3 },
    animated: true
  },
  { 
    id: "e2-3", 
    source: "2", 
    target: "3",
    style: { stroke: '#10b981', strokeWidth: 3 },
    animated: true
  },
  { 
    id: "e3-4", 
    source: "3", 
    target: "4",
    style: { stroke: '#8b5cf6', strokeWidth: 3 },
    animated: true
  },
];

const WorkflowCanvas = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({
      ...params,
      style: { stroke: '#6366f1', strokeWidth: 2 },
      animated: true
    }, eds)),
    [setEdges]
  );

  return (
    <div className="card animate-fade-in">
      <div className="card-header">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <span className="text-xl">🎨</span>
          Workflow Canvas
        </h3>
        <p className="text-sm text-secondary mt-1">
          Design and visualize your AI workflow
        </p>
      </div>
      <div className="card-body p-0">
        <div style={{ height: 400, width: '100%' }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            connectionMode={ConnectionMode.Loose}
            fitView
            attributionPosition="bottom-left"
          >
            <Background 
              color="#e5e7eb" 
              gap={20} 
              size={1}
              variant="dots"
            />
            <Controls 
              style={{
                background: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <MiniMap 
              style={{
                background: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
              nodeColor={(node) => {
                switch (node.type) {
                  case 'input': return '#3b82f6';
                  case 'output': return '#f59e0b';
                  default: return '#8b5cf6';
                }
              }}
            />
          </ReactFlow>
        </div>
      </div>
      <div className="card-footer">
        <div className="flex items-center justify-between text-sm text-secondary">
          <span>💡 Drag to move nodes • Click to select</span>
          <span>Nodes: {nodes.length} • Edges: {edges.length}</span>
        </div>
      </div>
    </div>
  );
};

export default WorkflowCanvas;
