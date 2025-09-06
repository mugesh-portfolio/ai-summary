import React, { useState } from "react";
import { summarizeText } from "../aiService/openaiService";


export default function Summarizer() {
  const [input, setInput] = useState("");
  const [summary, setSummary] = useState("");

  const handleSummarize = async () => {
    const result = await summarizeText(input);
    setSummary(result);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📝 AI Summarizer (Hugging Face)</h2>
      <textarea
        rows="6"
        cols="60"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste text here..."
      />
      <br />
      <button onClick={handleSummarize}>Summarize</button>
      <h3>✨ Summary:</h3>
      <p>{summary}</p>
    </div>
  );
}
