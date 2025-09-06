import React, { useState } from "react";
import { uploadDocument } from "../services/api";

const ConfigPanel = () => {
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  const handleUpload = async () => {
    if (!file) return;
    try {
      setUploadStatus("Uploading...");
      const res = await uploadDocument(file);
      setUploadStatus("Uploaded: " + res.data.filename);
    } catch (err) {
      setUploadStatus("Error uploading file");
    }
  };

  return (
    <div style={{ padding: 10, border: "1px solid #ddd", borderRadius: 8 }}>
      <h4>Config Panel</h4>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload PDF</button>
      <p>{uploadStatus}</p>
    </div>
  );
};

export default ConfigPanel;
