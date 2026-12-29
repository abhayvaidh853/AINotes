import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function generateSummary({
  notes,
  language,
  length,
}) {
  const prompt = `
    You are an expert study notes summarizer.

    Summarize the following notes.

    Language: ${language}
    Summary Length: ${length}

    Instructions:
    1. Use simple and easy language.
    2. Cover all important concepts.
    3. Use headings and bullet points where useful.
    4. Do not add irrelevant information.
    5. Make the summary useful for students.

    Notes:
    ${notes}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
  });

  return response.text;
}