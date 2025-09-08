import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000", // FastAPI backend
});

export const uploadDocument = (file) => {
  const formData = new FormData();
  formData.append("file", file);
  return API.post("/api/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const runWorkflow = (query, useKB) =>
  API.get("/api/workflow/run", {
    params: { query, use_kb: useKB },
  });
