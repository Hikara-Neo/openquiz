import { create } from "zustand"

export const useQuestionStore = create((set) => ({
    questions: [],
    setQuestions: (questions) => set({ questions }),
    
    createQuestion: async (newQuestion) => {
        const { question, correctChoice, choice1, choice2, choice3 } = newQuestion;

        if (!question || !correctChoice || !choice1 || !choice2 || !choice3) {
            return { success: false, message: "Please fill in all fields." }
        }

        const choices = [correctChoice, choice1, choice2, choice3];

        const correctIndex = choices.findIndex(c => c === correctChoice);

        const payload = {
            question,
            choices,
            correctIndex,
        }

        const res = await fetch("/api/questions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            }
        )
        const data = await res.json();
        set((state) => ({ questions: [...state.questions, data.data] }))
        return { success: true, message: "Question created successfully." }

    },

    fetchQuestions: async () => {
        const res = await fetch("/api/questions");
        const data = await res.json();
        set({ questions: data.data })
    },

    deleteQuestion: async (qid) => {
        const res = await fetch(`/api/questions/${qid}`, {
            method: "DELETE",
        });
        const data = await res.json();
        if (!data.success) return { success: false, message: data.message }

        // update the ui immediately, without needing refresh
        set((state) => ({ questions: state.questions.filter((question) => question._id !== qid) }))
        return { success: true, message: data.message };
    },

    updateQuestion: async (qid, updatedQuestion) => {
        const res = await fetch(`/api/questions/${qid}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedQuestion),
        });
        const data = await res.json();
        if (!data.success) return { success: false, message: data.message }
        // update the ui immediately, without needing a refresh
        set((state) => ({
            questions: state.questions.map((question) => (question._id === qid ? data.data : question))
        }));
        return { success: true, message: data.message };
    },
}))