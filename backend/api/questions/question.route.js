import express from "express"

import { createQuestion, getAllQuestions, updateQuestion, deleteQuestion } from "./question.controller.js"

const router = express.Router();

router.get("/", getAllQuestions);
router.post("/", createQuestion);
router.put("/:id", updateQuestion);
router.delete("/:id", deleteQuestion);

export default router;