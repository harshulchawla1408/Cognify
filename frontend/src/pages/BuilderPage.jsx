import React from "react";
import WorkflowCanvas from "../components/WorkflowCanvas";
import ComponentLibrary from "../components/ComponentLibrary";
import ConfigPanel from "../components/ConfigPanel";
import ChatBox from "../components/ChatBox";

const BuilderPage = () => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 1fr", gap: 10 }}>
      <ComponentLibrary />
      <WorkflowCanvas />
      <ConfigPanel />
      <div style={{ gridColumn: "1 / span 3", marginTop: 20 }}>
        <ChatBox />
      </div>
    </div>
  );
};

export default BuilderPage;
