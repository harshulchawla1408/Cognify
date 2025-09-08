import React from "react";
import WorkflowCanvas from "../components/WorkflowCanvas";
import ComponentLibrary from "../components/ComponentLibrary";
import ConfigPanel from "../components/ConfigPanel";
import ChatBox from "../components/ChatBox";

const BuilderPage = () => {
  return (
    <div className="animate-fade-in">
      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        {/* Component Library */}
        <div className="xl:col-span-1 order-1">
          <ComponentLibrary />
        </div>
        
        {/* Workflow Canvas */}
        <div className="xl:col-span-1 order-2">
          <WorkflowCanvas />
        </div>
        
        {/* Config Panel */}
        <div className="xl:col-span-1 order-3">
          <ConfigPanel />
        </div>
      </div>

      {/* Chat Section - Full Width */}
      <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <ChatBox />
      </div>
    </div>
  );
};

export default BuilderPage;
