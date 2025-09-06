import React, { useState } from "react";
import { runWorkflow } from "../services/api";

const ChatBox = () => {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [useKB, setUseKB] = useState(true);

  const handleSend = async () => {
    if (!query) return;
    const newMessages = [...messages, { role: "user", text: query }];
    setMessages(newMessages);

    try {
      const res = await runWorkflow(query, useKB);
      setMessages([
        ...newMessages,
        { role: "assistant", text: res.data.response },
      ]);
    } catch (err) {
      setMessages([...newMessages, { role: "assistant", text: "Error getting response" }]);
    }
    setQuery("");
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, borderRadius: 8 }}>
      <h4>Chat</h4>
      <div style={{ height: 200, overflowY: "auto", border: "1px solid #eee", padding: 5 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ margin: "5px 0" }}>
            <b>{msg.role}:</b> {msg.text}
          </div>
        ))}
      </div>
      <input
        type="text"
        placeholder="Ask something..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSend}>Send</button>
      <div>
        <label>
          <input
            type="checkbox"
            checked={useKB}
            onChange={() => setUseKB(!useKB)}
          />
          Use Knowledge Base
        </label>
      </div>
    </div>
  );
};

export default ChatBox;
