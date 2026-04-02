import model from "../config/GenAi.js";
import Interview from "../models/Interview.js";
import Weaktopic from "../models/Weaktopic.js";
import MockSession from "../models/Mock.js";
// 🎯 Generate AI Question (Structured)
export const generateQuestionsAI = async (role, difficulty, count = 10) => {

const prompt = `
You are a strict technical interviewer.

Generate ${count} ${difficulty} level interview questions for a ${role} role.

For each question provide:
1. question
2. short ideal answer
3. required concepts

Return strictly JSON array:
[
 {
   "question": "string",
   "answer": "short clear answer",
   "requiredConcepts": ["concept1","concept2"]
 }
]
`;

const result = await model.generateContent(prompt);
const response = await result.response;

const text = response.text().replace(/```json|```/g, "").trim();

return JSON.parse(text);
};
export const generateQuestion = async (req, res) => {
  try {
    const { role, difficulty,count=10 } = req.body;
   // const questions = await generateQuestionService(role, difficulty, count);

    let interview = await Interview.findOne({
      userId: req.user.id,
      role,
      difficulty
    });

    // 🟢 If interview exists, check unused questions
    if (interview && interview.generatedQuestions?.length > 0) {

      const unusedIndex = interview.generatedQuestions.findIndex(q => !q.used);

      if (unusedIndex !== -1) {

        const question = interview.generatedQuestions[unusedIndex];

        interview.generatedQuestions[unusedIndex].used = true;
        await interview.save();

        return res.json({
          questionId: question._id,
          question: question.question,
          requiredConcepts: question.requiredConcepts
        });
      }
    }

    // 🤖 No unused questions → generate 5 new questions
    

   // const questions = JSON.parse(text);
const questions = await generateQuestionsAI(role, difficulty, count);
    // 🟢 Create interview doc if not exists
    if (!interview) {
      interview = new Interview({
        userId: req.user.id,
        role,
        difficulty,
        generatedQuestions: []
      });
    }

    // 🟢 Store generated questions
    const formattedQuestions = questions.map((q, index) => ({
      question: q.question,
       answer: q.answer,  
      requiredConcepts: q.requiredConcepts,
      used: index === 0 // first question used immediately
    }));

    interview.generatedQuestions.push(...formattedQuestions);

   await interview.save();

const savedQuestion =
  interview.generatedQuestions[
    interview.generatedQuestions.length - formattedQuestions.length
  ];

res.json({
  questionId: savedQuestion._id,
  question: savedQuestion.question,
  requiredConcepts: savedQuestion.requiredConcepts
});

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "AI generation failed" });
  }
};


export const practiceSimilar = async (req, res) => {
  try {
  

    const interview = await Interview.findOne({
      userId: req.user.id,
     "generatedQuestions._id": req.params.id
    });

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    // 🎯 Get current question
    const mainQ = interview.generatedQuestions.id(req.params.id);

    if (!mainQ) {
      return res.status(404).json({ message: "Question not found" });
    }

    // 🟢 STEP 1: check unused similar
    const unusedIndex = mainQ.similarQuestions?.findIndex(q => !q.used);

    if (unusedIndex !== -1) {
      const q = mainQ.similarQuestions[unusedIndex];

      mainQ.similarQuestions[unusedIndex].used = true;
      await interview.save();
console.log( q._id);
 console.log("response" , q._id,
         q.question,
         q.requiredConcepts)
      return res.json({
        mainquesId:req.params.id,
        questionId: q._id,
        question: q.question,
        requiredConcepts: q.requiredConcepts
      });
     
    }

    // 🟡 STEP 2: generate new 3
    const prompt = `
Generate 3 similar interview questions.

Same role: ${interview.role}
Same difficulty: ${interview.difficulty}
Focus on: ${mainQ.requiredConcepts.join(", ")}

Return JSON array:
[
 { "question": "", "answer": "", "requiredConcepts": [] }
]
`;

    const result = await model.generateContent(prompt);
    const text = (await result.response).text().replace(/```json|```/g, "").trim();
    const questions = JSON.parse(text);

    const newSimilar = questions.map((q, i) => ({
      question: q.question,
      answer: q.answer,
      requiredConcepts: q.requiredConcepts,
      used: false
    }));

    // 🟢 append
    mainQ.similarQuestions.push(...newSimilar);

    // 🔥 limit to 5
    if (mainQ.similarQuestions.length > 5) {
      mainQ.similarQuestions = mainQ.similarQuestions.slice(-5);
    }

    await interview.save();
 
/* ✅ get unused mongoose subdocument */
const savedSimilar = mainQ.similarQuestions.find(q => !q.used);

if (!savedSimilar) {
  return res.status(404).json({ message: "No unused similar question found" });
}

/* ✅ mark as used */
savedSimilar.used = true;

await interview.save();

console.log(
  "response new similar",
  savedSimilar._id,
  savedSimilar.question,
  savedSimilar.requiredConcepts
);

return res.json({
    mainquesId:req.params.id,
  questionId: savedSimilar._id,
  question: savedSimilar.question,
  requiredConcepts: savedSimilar.requiredConcepts
});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "AI generation failed" });
  }
};

export const showAnswer = async (req,res)=>{
  console.log("here",req.user.id);
   console.log("here in similar",req.params.id);
  
  const interview = await Interview.findOne({
      userId: req.user.id,
       $or: [
      { "generatedQuestions._id": req.params.id },
      { "generatedQuestions.similarQuestions._id": req.params.id }
    ]
    //"generatedQuestions._id": req.params.id
  });
  
    if(!interview){
    return res.status(404).json({message:"Question not found"});
  }

  
let question = null;

/* 🔹 search main questions */
question = interview.generatedQuestions.find(
  q => q._id.toString() === req.params.id
);

/* 🔹 search similar questions */
if (!question) {
  for (const q of interview.generatedQuestions) {
    const similar = q.similarQuestions?.find(
      s => s._id.toString() === req.params.id
    );

    if (similar) {
      question = similar;
      break;
    }
  }
}


console.log("answer is queation",question)
/* ✅ Step 3 — still not found */
if (!question) {
  return res.status(404).json({
    message: "Question not found in interview"
  });
}

  res.json({
    //question: question.question,
    answer: question.answer
  });
};

export const evaluateAnswer = async (reqOrData, res = null) => {
  try {
    // ✅ Detect mode
    
    const isExpress = reqOrData && reqOrData.body;

    const data = isExpress ? reqOrData.body : reqOrData;
    const userId = isExpress ? reqOrData.user?.id : reqOrData.userId;

    const { question, answer, requiredConcepts } = data;

    if (!question || !answer || !requiredConcepts) {
      const error = { message: "Missing required fields" };
      if (res) return res.status(400).json(error);
      throw error;
    }

    // 🔹 AI Prompt
    const prompt = `
You are a strict technical interviewer.

Question:
${question}

Candidate Answer:
${answer}

Required Concepts:
${requiredConcepts.join(", ")}

Return strictly valid JSON:
{
  "score": number,
  "conceptAnalysis": [
    { "concept": "", "mentioned": true/false, "clarityScore": number }
  ],
  "strengths": "",
  "weaknesses": "",
  "improvements": "",
  "idealAnswer": ""
}
`;

    const result = await model.generateContent(prompt);
    const raw = (await result.response).text().replace(/```json|```/g, "").trim();

    let feedback;
    try {
      feedback = JSON.parse(raw);
    } catch {
      const error = { message: "Invalid AI response format" };
      if (res) return res.status(500).json(error);
      throw error;
    }

    // 🔥 Processing
    const matchedConcepts = feedback.conceptAnalysis
      .filter(c => c.mentioned)
      .map(c => c.concept);

    const missingConcepts = feedback.conceptAnalysis
      .filter(c => !c.mentioned)
      .map(c => c.concept);

const finalScore = Math.min(10, Number(feedback.score));
    const newAttempt = {
      answer,
      aiScore: finalScore,
      finalScore,
      matchedConcepts,
      missingConcepts,
      conceptAnalysis: feedback.conceptAnalysis,
      feedback: {
        strengths: feedback.strengths,
        weaknesses: feedback.weaknesses,
        improvements: feedback.improvements,
        idealAnswer: feedback.idealAnswer
      },
      createdAt: new Date()
    };

    // ✅ Only run DB logic if userId exists
    let weakTopics = [];
    let interview = null;
    let beforeScore = 0, improvement = 0, improvementPercent = 0, conceptImprovement = 0;

    if (userId) {

      // 🔥 Weak topic logic
      for (const concept of requiredConcepts) {
        const isMissing = missingConcepts.includes(concept);

        const existing = await Weaktopic.findOne({ userId, concept });

        if (!existing) {
          await Weaktopic.create({
            userId,
            concept,
            frequency: isMissing ? 1 : 0,
            lastSeen: new Date()
          });
        } else {
          if (isMissing) existing.frequency += 1;
          else if (existing.frequency > 0) existing.frequency -= 1;

          existing.lastSeen = new Date();
          await existing.save();
        }
      }

      weakTopics = await Weaktopic.find({
        userId,
        frequency: { $gte: 3 }
      }).select("concept -_id");

      // 🔥 Interview tracking
      interview = await Interview.findOne({
        userId,
        
      });
if (!interview) {
  return res.status(500).json({ message: "Evaluation failed" });
  
}
     
        const attempts = interview.attempts;

        if (attempts.length > 0) {
          const last = attempts[attempts.length - 1];

          beforeScore = last.finalScore;
          improvement = finalScore - beforeScore;

          improvementPercent = beforeScore
            ? ((improvement / beforeScore) * 100).toFixed(2)
            : 0;

          conceptImprovement =
            matchedConcepts.length - last.matchedConcepts.length;
        }

        interview.attempts.push(newAttempt);
        await interview.save();
      
    }

    const responseData = {
      aiScore: finalScore,
      finalScore,
      beforeScore: Number(beforeScore.toFixed(2)),
      improvement: Number(improvement.toFixed(2)),
      improvementPercent,
      conceptImprovement,
      attemptsCount: interview?.attempts?.length || 1,
      matchedConcepts,
      missingConcepts,
      weakTopics: weakTopics.map(t => ({ concept: t.concept })),
      strengths: feedback.strengths,
      weaknesses: feedback.weaknesses,
      improvements: feedback.improvements,
      idealAnswer: feedback.idealAnswer
    };

    // ✅ Dual return
    if (res) return res.json(responseData);
    return responseData;

  } catch (error) {
    console.error(error);

    if (res && typeof res.status === "function") {
    return res.status(500).json({ message: "Evaluation failed" });
  }

    throw error;
  }
};