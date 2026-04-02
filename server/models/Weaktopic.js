import mongoose from "mongoose";

const weakTopicSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    concept: {
      type: String,
      required: true
    },
    frequency: {
      type: Number,
      default: 1
    },
    lastSeen: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Prevent duplicate concept per user
weakTopicSchema.index({ userId: 1, concept: 1 }, { unique: true });

export default mongoose.model("Weaktopic", weakTopicSchema);