import Question from "./question.model.js";

const QuestionDAO = {
  async createQuestion(data) {
    return await Question.create(data);
  },

  async getAllQuestions() {
    return await Question.find();
  },

  async getQuestionById(id) {
    return await Question.findById(id);
  },

  async updateQuestion(id, data) {
    return await Question.findByIdAndUpdate(id, data, { new: true });
  },

  async deleteQuestion(id) {
    return await Question.findByIdAndDelete(id);
  },
};

export default QuestionDAO;
