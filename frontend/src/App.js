import React from "react";
import BuilderPage from "./pages/BuilderPage";

function App() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container py-6">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-3xl font-bold gradient-text mb-2">
                Cognify AI
              </h1>
              <p className="text-secondary text-lg">
                Build, configure, and deploy intelligent AI workflows with ease
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <BuilderPage />
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-16">
        <div className="container py-8">
          <div className="text-center text-secondary">
            <p className="text-sm">
              Powered by Gemini AI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
