import mongoose from "mongoose";

const similarQuestionSchema = new mongoose.Schema({
  question: String,
  answer: String,
  requiredConcepts: [String],
  used: {
    type: Boolean,
    default: false
  }
});

const questionSchema = new mongoose.Schema({
  question: String,
  answer: String, 
  requiredConcepts: [String],
  similarQuestions:[similarQuestionSchema],
  used: {
    type: Boolean,
    default: false
  }
});

const attemptSchema = new mongoose.Schema(
  {
    answer: {
      type: String,
      required: true
    },
    aiScore: {
      type: Number,
      required: true,
      min: 0,
      max: 10
    },
   /* keywordScore: {
      type: Number,
      required: true,
      min: 0,
      max: 10
    },*/
    finalScore: {
      type: Number,
      required: true,
      min: 0,
      max: 10
    },
    matchedConcepts: {
      type: [String],
      default: []
    },
    missingConcepts: {
      type: [String],
      default: []
    },
    feedback: {
      type: Object,
      required: true
    }
  },
  { timestamps: true }
);

const interviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
     index: true
    },
    role: {
      type: String,
      required: true
    },
    difficulty: {
      type: String,
      required: true
    },
    generatedQuestions: [questionSchema],
    
    attempts: {
      type: [attemptSchema],
      default: []
    }
  },
  { timestamps: true }
);

// 🔥 Prevent duplicate question entries per user


export default mongoose.model("Interview", interviewSchema);