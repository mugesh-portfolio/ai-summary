// src/components/Summarizer.js
import React, { useState } from "react";
import { getSummary } from "../aiService/openaiService";


function Summarizer() {
  const [input, setInput] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    setLoading(true);
    const result = await getSummary(input);
    setSummary(result);
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>📝 AI Text Summarizer</h2>
      <textarea
        rows="8"
        cols="60"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your text here..."
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <br />
      <button onClick={handleSummarize} disabled={loading || !input}>
        {loading ? "Summarizing..." : "Summarize"}
      </button>
      <h3>✨ Summary:</h3>
      <p>{summary}</p>
    </div>
  );
}

export default Summarizer;
