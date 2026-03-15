import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
  console.log("Request hit backend");

  try {
    const { destination, days } = req.body;

    const prompt = `
Create a ${days}-day travel itinerary for ${destination}.

Constraints:
- Total budget: ₹${budget}
- Mood level: ${mood}/100
- Energy level: ${energy}
- Travel style: ${style}
- Hotel type: ${hotelType}

Instructions:
- Include estimated cost per day.
- Include 3 food recommendations per day.
- Include travel tips.
- Include Google Maps search link format.
- Keep total cost within budget.
- If mood > 70, make it adventurous.
- If energy is low, avoid packed schedule.
- Return output strictly in JSON format.
`;

    const response = await axios.post(
      "http://127.0.0.1:11434/api/generate",
      {
        model: "mistral",
        prompt: prompt,
        temperature: 0.7,
        stream: false,
      }
    );

    const rawText = response.data.response;
    console.log("RAW OLLAMA RESPONSE:\n", rawText);

    const jsonMatch = rawText.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error("No JSON found in model response");
    }

    const parsed = JSON.parse(jsonMatch[0]);
    res.json(parsed);

  } catch (error) {
    console.error("FULL BACKEND ERROR:", error.message);
    res.status(500).json({ error: "Failed to generate itinerary" });
  }
});

// ✅ THIS MUST BE OUTSIDE
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});