
import { evaluateAnswer, generateQuestionsAI } from "./InterviewController.js";
import MockSession from "../models/Mock.js";
import model from "../config/GenAi.js";
// ==============================
// Start Mock Session
// ==============================


export const startMockSession = async (req, res) => {
  try {
    const { role, difficulty } = req.body;

    // 🔹 Pre-generate 3 normal questions to reduce AI calls
    const preGeneratedQuestions = await generateQuestionsAI(
  role,
  difficulty,
  5
);
    //const preGeneratedQuestions = await generateQuestion(role, difficulty, 3); // pass number of questions to generate

    const session = await MockSession.create({
       userId: req.user.id,
  role,
  difficulty,
  generatedQuestions: preGeneratedQuestions,
  totalScore: 0,
  questions: [],
  weakFollowUpsUsed: 0,
  weakQuestions: [],
  isCompleted: false
    });

    // Send first question
    res.json({
      sessionId: session._id,
      question: preGeneratedQuestions[0],
      requiredConcepts:preGeneratedQuestions[0].requiredConcepts
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error starting mock session" });
  }
};
//weakconcept based questions generation
export const generateWeakConceptQuestions = async (role, difficulty, concept, count = 2) => {
  try {

    const prompt = `
You are a technical interviewer.

Generate ${count} interview questions for a ${role} role
that test the concept: ${concept}.

Difficulty: ${difficulty}

Return JSON array:

[
 {
   "question": "string",
   "answer": "short clear answer",
   "requiredConcepts": ["${concept}"]
 }
]

Rules:
- Answer 3-5 lines
- No markdown
- Only JSON
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    const text = response.text().replace(/```json|```/g, "").trim();

    return JSON.parse(text);

  } catch (error) {
    console.error("Weak Concept Generation Error:", error);
    throw error;
  }
};
// ==============================
// Submit Mock Answer
// ==============================
export const submitMockAnswer = async (req, res) => {
  try {
    console.log(req.body);
    const { sessionId } = req.params;
    console.log("sessionID",sessionId,"userid",req.user.id)
    const { question, answer, requiredConcepts } = req.body;

    const session = await MockSession.findById(sessionId);

    if (!session || session.isCompleted) {
      return res.status(400).json({ message: "Session not valid or completed" });
    }

    // 🔹 Evaluate user answer (AI call)
   
    const result = await evaluateAnswer({ userId:req.user.id,question, answer, requiredConcepts});
    const { finalScore, missingConcepts, strengths,
      weaknesses,
      improvements,
      idealAnswer } = result;

    // 🔹 Save question result
    session.questions.push({
      question,
  requiredConcepts,
  userAnswer: answer,
  score: finalScore,
  missingConcepts,
  feedback:{
  strengths,
      weaknesses,
      improvements,
      idealAnswer
  }
  //isWeakFollowUp: session.weakFollowUpsUsed > 0
    });

    session.totalScore += finalScore;
    const count = session.questions.length;

    // 🔹 Complete session if 5 questions answered
    if (count === 5) {
      session.averageScore = session.totalScore / count;
      session.isCompleted = true;
      await session.save();

      return res.json({
        sessionId,
        message: "Mock completed",
        averageScore: session.averageScore
      });
    }

    // 🔹 Decide difficulty for next question
    let difficultyLevel;
    if (count < 2) difficultyLevel = "Easy";
    else if (count < 4) difficultyLevel = "Medium";
    else difficultyLevel = "Hard";
let nextQuestion;

// Case 1: first weak follow-up
if (
  missingConcepts?.length > 0 &&
  session.weakFollowUpsUsed === 0
) {

  const weakConcept = missingConcepts[0];

  const weakQuestions = await generateWeakConceptQuestions(
    session.role,
    difficultyLevel,
    weakConcept,
    2
  );

  session.weakQuestions = weakQuestions;
  session.weakFollowUpsUsed = 1;

  nextQuestion = weakQuestions[0];
}

// Case 2: second weak follow-up ONLY if still weak
else if (
  missingConcepts?.length > 0 &&
  session.weakFollowUpsUsed === 1
) {

  session.weakFollowUpsUsed = 2;

  nextQuestion = session.weakQuestions?.[1];
}

// Case 3: go back to normal interview
else {

  session.weakFollowUpsUsed = 0;
  session.weakQuestions = [];

  nextQuestion = session.generatedQuestions?.[count]||null;

}

await session.save();

res.json({
  sessionId,
  question:{question:nextQuestion .question},
  requiredConcepts:nextQuestion.requiredConcepts
});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error submitting answer" });
  }
};

// ==============================
//interview report.....
 export const getMockReport = async (req, res) => {
  try {

  //const sessionId="69c74112fddf414aec792130"
const { sessionId } = req.params;
    const session = await MockSession.findById(sessionId).lean();

    if (!session || !session.isCompleted) {
      return res.status(400).json({
        message: "Interview not completed"
      });
    }

    // Collect weak concepts
    const weakConcepts = [
      ...new Set(
        session.questions.flatMap(q => q.missingConcepts || [])
      )
    ];

    // Performance summary
    let performance;

    if (session.averageScore >= 80)
      performance = "Excellent performance";
    else if (session.averageScore >= 60)
      performance = "Good but needs improvement";
    else
      performance = "Needs more practice";

    res.json({
      role: session.role,
      difficulty: session.difficulty,
      averageScore: session.averageScore,
      weakConcepts,
      performance,
      totalQuestions: session.questions.length,
      questions: session.questions
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Error generating report"
    });

  }
};

export const getInterviewHistory = async (req, res) => {
  try {
    console.log("User ID:", req.user.id);

    const sessions = await MockSession.find({
      userId: req.user.id,
    })
      .sort({ createdAt: -1 })
      .select(
        "role difficulty averageScore isCompleted createdAt questions"
      );

    if (sessions.length === 0) {
      return res.json({
        message: "No interview history",
      });
    }

    const history = sessions.map((session) => ({
      sessionId: session._id,
      role: session.role,
      difficulty: session.difficulty,
      totalQuestions: session.questions.length,
      averageScore: session.averageScore,
      completed: session.isCompleted,
      date: session.createdAt,
    }));

    res.json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch interview history",
    });
  }
};