import React, { useState, useRef, useEffect } from "react";
import { runWorkflow } from "../services/api";

const ChatBox = () => {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "👋 Hello! I'm your AI assistant. I can help you with questions using our knowledge base. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [useKB, setUseKB] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!query.trim() || isLoading) return;
    
    const userMessage = { role: "user", text: query, timestamp: new Date() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setQuery("");
    setIsLoading(true);

    try {
      const res = await runWorkflow(query, useKB);
      setMessages([
        ...newMessages,
        { 
          role: "assistant", 
          text: res.data.response,
          timestamp: new Date(),
          usedContext: res.data.used_context
        },
      ]);
    } catch (err) {
      setMessages([
        ...newMessages, 
        { 
          role: "assistant", 
          text: "❌ Sorry, I encountered an error while processing your request. Please try again.",
          timestamp: new Date(),
          isError: true
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="card animate-fade-in">
      <div className="card-header">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <span className="text-xl">💬</span>
          AI Chat Assistant
        </h3>
        <p className="text-sm text-secondary mt-1">
          Ask questions and get intelligent responses powered by Gemini AI
        </p>
      </div>
      
      <div className="card-body p-0">
        {/* Messages Area */}
        <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50 chat-scrollbar">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  msg.role === "user"
                    ? "bg-primary text-white rounded-br-md"
                    : msg.isError
                    ? "bg-red-50 text-red-700 border border-red-200 rounded-bl-md"
                    : "bg-white text-gray-800 border border-gray-200 rounded-bl-md shadow-sm"
                }`}
              >
                <div className="flex items-start gap-2">
                  {msg.role === "assistant" && !msg.isError && (
                    <span className="text-lg mt-0.5">🤖</span>
                  )}
                  <div className="flex-1">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {msg.text}
                    </p>
                    {msg.usedContext && (
                      <div className="mt-2 text-xs opacity-75 flex items-center gap-1">
                        <span>📚</span>
                        <span>Used knowledge base</span>
                      </div>
                    )}
                    <div className="mt-1 text-xs opacity-60">
                      {formatTime(msg.timestamp)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🤖</span>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="card-footer">
        <div className="space-y-3">
          {/* Settings */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={useKB}
                onChange={() => setUseKB(!useKB)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="flex items-center gap-1">
                <span>📚</span>
                Use Knowledge Base
              </span>
            </label>
            
            <div className="text-xs text-secondary">
              {messages.length - 1} messages
            </div>
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ask me anything..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              className="input flex-1"
            />
            <button
              onClick={handleSend}
              disabled={!query.trim() || isLoading}
              className="btn btn-primary px-6 flex-shrink-0"
            >
              {isLoading ? (
                <span className="animate-pulse">⏳</span>
              ) : (
                <span>🚀</span>
              )}
            </button>
          </div>
          
          <div className="text-xs text-secondary text-center">
            Press Enter to send • Shift+Enter for new line
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
