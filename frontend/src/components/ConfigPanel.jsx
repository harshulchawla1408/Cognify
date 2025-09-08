import React, { useState } from "react";
import { uploadDocument } from "../services/api";

const ConfigPanel = () => {
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    try {
      setIsUploading(true);
      setUploadStatus("Uploading...");
      const res = await uploadDocument(file);
      setUploadStatus("✅ Uploaded: " + res.data.filename);
    } catch (err) {
      setUploadStatus("❌ Error uploading file");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setUploadStatus("");
  };

  return (
    <div className="card animate-fade-in">
      <div className="card-header">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <span className="text-xl">⚙️</span>
          Configuration Panel
        </h3>
        <p className="text-sm text-secondary mt-1">
          Upload documents and configure settings
        </p>
      </div>
      <div className="card-body">
        {/* File Upload Section */}
        <div className="mb-6">
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <span>📄</span>
            Document Upload
          </h4>
          
          <div className="space-y-3">
            <div className="relative">
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                id="file-upload"
              />
              <div className="flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-primary hover:bg-primary/5 transition-colors min-h-[120px]">
                <div className="text-center">
                  <div className="text-2xl mb-2">📁</div>
                  <div className="text-sm text-secondary">
                    {file ? file.name : "Choose PDF file"}
                  </div>
                  <div className="text-xs text-muted mt-1">
                    Click to browse or drag & drop
                  </div>
                </div>
              </div>
            </div>
            
            <button
              onClick={handleUpload}
              disabled={!file || isUploading}
              className="btn btn-primary w-full"
            >
              {isUploading ? (
                <>
                  <span className="animate-pulse">⏳</span>
                  Uploading...
                </>
              ) : (
                <>
                  <span>🚀</span>
                  Upload Document
                </>
              )}
            </button>
            
            {uploadStatus && (
              <div className={`p-3 rounded-lg text-sm ${
                uploadStatus.includes('✅') 
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : uploadStatus.includes('❌')
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : 'bg-blue-50 text-blue-700 border border-blue-200'
              }`}>
                {uploadStatus}
              </div>
            )}
          </div>
        </div>

        {/* Settings Section */}
        <div className="mb-6">
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <span>🔧</span>
            AI Settings
          </h4>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">
                LLM Provider
              </label>
              <select className="input">
                <option value="gemini">Gemini AI</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">
                Embedding Model
              </label>
              <select className="input">
                <option value="gemini-embedding-001">Gemini Embedding 001</option>
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="use-knowledge-base"
                defaultChecked
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <label htmlFor="use-knowledge-base" className="text-sm">
                Use Knowledge Base
              </label>
            </div>
          </div>
        </div>

        {/* Status Section */}
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <span>📊</span>
            System Status
          </h4>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
              <span className="text-sm font-medium">API Connection</span>
              <span className="text-green-600 text-sm">🟢 Connected</span>
            </div>
            
            <div className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
              <span className="text-sm font-medium">Vector Database</span>
              <span className="text-blue-600 text-sm">🟢 Ready</span>
            </div>
            
            <div className="flex items-center justify-between p-2 bg-purple-50 rounded-lg">
              <span className="text-sm font-medium">LLM Engine</span>
              <span className="text-purple-600 text-sm">🟢 Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigPanel;
