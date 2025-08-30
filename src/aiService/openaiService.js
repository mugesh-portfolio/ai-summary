import axios from "axios";

const API_KEY = process.env.REACT_APP_OPENAI_API_KEY;

export async function getSummary(text) {
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are a helpful assistant that summarizes text." },
          { role: "user", content: `Summarize this text in 3-4 sentences:\n\n${text}` }
        ],
        max_tokens: 150,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("Error fetching summary:", error);
    return "Error: Could not generate summary.";
  }
}
