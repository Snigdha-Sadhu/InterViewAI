import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: String,
  requiredConcepts: [String],
  userAnswer: String,
  score: Number,
  missingConcepts: [String],
  
     feedback: {
    strengths: String,
    weaknesses: String,
    improvements: String,
    idealAnswer: String
  }
  
});

const mockSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    role: String,

    difficulty: String,
    weakQuestions: {
  type: Array,
  default: []
},

weakFollowUpsUsed: {
  type: Number,
  default: 0
},
  questions: [questionSchema],
generatedQuestions:[questionSchema],
    totalScore: {
      type: Number,
      default: 0
    },

    averageScore: Number,

    isCompleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

export default mongoose.model("MockSession", mockSessionSchema);