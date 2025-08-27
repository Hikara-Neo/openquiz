import mongoose from "mongoose";
import QuestionDAO from "./questionDAO.js";

export const getAllQuestions = async (req, res) => {
  try {
    const questions = await QuestionDAO.getAllQuestions();
    res.status(200).json({ success: true, data: questions });
  } catch (error) {
    console.error("Error fetching questions:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const createQuestion = async (req, res) => {
  const questionData = req.body;

  if (!questionData.question || !questionData.choices || questionData.correctIndex == null) {
    return res.status(400).json({ success: false, message: "Please provide all fields" });
  }

  try {
    const newQuestion = await QuestionDAO.createQuestion(questionData);
    res.status(201).json({ success: true, data: newQuestion });
  } catch (error) {
    console.error("Error creating question:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateQuestion = async (req, res) => {
  const { id } = req.params;
  const questionData = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ success: false, message: "Invalid Question ID" })
  }

  try {
    const updatedQuestion = await QuestionDAO.updateQuestion(id, questionData);

    if (!updatedQuestion) {
      return res.status(404).json({ success: false, message: "Question not found" })
    }

    res.status(200).json({ success: true, data: updatedQuestion })

  } catch (error) {
    console.error("Error updating question:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const deleteQuestion = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ success: false, message: "Invalid Question ID" })
  }

  try {
    const deleted = await QuestionDAO.deleteQuestion(id);

    if (!deleted) {
      return res.status(404), json({ success: false, message: "Question not found" })
    }
    res.status(200).json({ success: true, message: "Question deleted" });

  } catch (error) {
    console.error("Error in deleting question:", error.message);
    res.status(500).json({ success: false, message: "Server Error" })
  }
};

