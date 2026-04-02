import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");
import model from "../config/GenAi.js";

export const generateResumeQuestion = async (req, res) => {
  try {

    const { role, difficulty } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Resume file is required"
      });
    }

    // 🔹 extract text from resume
    const pdfData = await pdf(req.file.buffer);

    // limit resume size (important for AI tokens)
    const resumeText = pdfData.text.slice(0, 6000);

    const prompt = `
You are a technical interviewer.

Read the candidate resume below and generate ONE interview question.

Role: ${role}
Difficulty: ${difficulty}

Focus on technologies, projects, or experience mentioned in the resume.

Return ONLY valid JSON:

{
  "question": "",
  "requiredConcepts": []
}

Resume:
${resumeText}
`;

    const result = await model.generateContent(prompt);

    const response = await result.response;

    const text = response.text().replace(/```json|```/g, "").trim();

    const data = JSON.parse(text);

    res.json(data);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Resume question generation failed"
    });
  }
};