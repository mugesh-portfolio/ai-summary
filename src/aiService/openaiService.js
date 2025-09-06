import axios from "axios";

const HF_API_KEY = process.env.REACT_APP_HF_API_KEY;

export async function summarizeText(text) {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/facebook/bart-large-cnn",
      { inputs: text },
      {
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data[0]?.summary_text || "No summary generated.";
  } catch (err) {
    console.error("HF API error:", err.response?.data || err.message);
    return "⚠️ Error fetching from Hugging Face.";
  }
}


export async function chatWithHF(message) {
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/microsoft/DialoGPT-small", 
      { inputs: message },
      {
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Hugging Face often returns an array of objects
    return response.data[0]?.generated_text || "⚠️ No response from AI";
  } catch (err) {
    console.error("HF Chat API error:", err.response?.data || err.message);
    return "⚠️ Error fetching from Hugging Face Chat.";
  }
}