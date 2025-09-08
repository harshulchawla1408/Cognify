import React from "react";

const ComponentLibrary = () => {
  const components = [
    {
      id: "user-query",
      name: "User Query",
      icon: "💬",
      description: "Input node for user queries",
      color: "bg-blue-50 border-blue-200 text-blue-700"
    },
    {
      id: "knowledge-base",
      name: "Knowledge Base",
      icon: "📚",
      description: "Vector database for document search",
      color: "bg-green-50 border-green-200 text-green-700"
    },
    {
      id: "llm-engine",
      name: "LLM Engine",
      icon: "🤖",
      description: "AI model for text generation",
      color: "bg-purple-50 border-purple-200 text-purple-700"
    },
    {
      id: "output",
      name: "Output",
      icon: "📤",
      description: "Final response output",
      color: "bg-orange-50 border-orange-200 text-orange-700"
    }
  ];

  return (
    <div className="card animate-fade-in">
      <div className="card-header">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <span className="text-xl">🧩</span>
          Component Library
        </h3>
        <p className="text-sm text-secondary mt-1">
          Drag components to build your workflow
        </p>
      </div>
      <div className="card-body">
        <div className="space-y-3">
          {components.map((component) => (
            <div
              key={component.id}
              className={`p-3 rounded-lg border-2 border-dashed cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-105 ${component.color}`}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("application/json", JSON.stringify(component));
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{component.icon}</span>
                <div>
                  <h4 className="font-medium">{component.name}</h4>
                  <p className="text-xs opacity-75">{component.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-3 bg-gray-50 rounded-lg">
          <h5 className="font-medium text-sm mb-2">💡 Tips</h5>
          <ul className="text-xs text-secondary space-y-1">
            <li>• Drag components to the canvas</li>
            <li>• Connect nodes to create flows</li>
            <li>• Configure each component as needed</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ComponentLibrary;
