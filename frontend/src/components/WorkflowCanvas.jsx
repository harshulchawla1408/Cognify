import React, { useState } from "react";
import ReactFlow, { Background, Controls } from "react-flow-renderer";

const initialNodes = [
  { id: "1", type: "input", position: { x: 50, y: 50 }, data: { label: "User Query" } },
  { id: "2", position: { x: 250, y: 50 }, data: { label: "Knowledge Base" } },
  { id: "3", position: { x: 450, y: 50 }, data: { label: "LLM Engine" } },
  { id: "4", type: "output", position: { x: 650, y: 50 }, data: { label: "Output" } },
];

const initialEdges = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
  { id: "e3-4", source: "3", target: "4" },
];

const WorkflowCanvas = () => {
  const [nodes] = useState(initialNodes);
  const [edges] = useState(initialEdges);

  return (
    <div style={{ height: 300, border: "1px solid #ccc", borderRadius: 8 }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};

export default WorkflowCanvas;
