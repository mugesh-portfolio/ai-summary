import React, { useState } from "react";
import { chatWithHF } from "../aiService/openaiService";


export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);

    // Get AI reply
    const reply = await chatWithHF(input);
    setMessages([...newMessages, { sender: "ai", text: reply }]);

    setInput("");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>🤖 Hugging Face Chatbot</h2>

      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "10px",
          height: "300px",
          overflowY: "auto",
          marginBottom: "10px",
        }}
      >
        {messages.map((msg, idx) => (
          <p
            key={idx}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              background: msg.sender === "user" ? "#e0f7fa" : "#f1f1f1",
              padding: "6px 10px",
              borderRadius: "10px",
              display: "inline-block",
              maxWidth: "80%",
              margin: "4px 0",
            }}
          >
            <strong>{msg.sender === "user" ? "You" : "AI"}:</strong> {msg.text}
          </p>
        ))}
      </div>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a message..."
        style={{ width: "75%", padding: "8px" }}
      />
      <button onClick={handleSend} style={{ padding: "8px 12px" }}>
        Send
      </button>
    </div>
  );
}
