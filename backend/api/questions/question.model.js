import mongoose from "mongoose";

const questionSchema = mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Question text is required."],
    },
    choices: {
      type: [String],
      required: [true, "Choices text is required."],
    },
    correctIndex: {
      type: Number,
      required: [true, "Correct answer index is required."],
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

// Link to "questions" collection (MongoDB auto-pluralizes and lowercases the model name)
const Question = mongoose.model("Question",questionSchema);

export default Question;
