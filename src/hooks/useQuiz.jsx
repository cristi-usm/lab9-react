import { useContext } from "react";
import { QuizContext } from "../context/CreateQuizContext";

export const useQuiz = () => {
    const context = useContext(QuizContext);
    
    if (context === undefined) {
        throw new Error("useQuiz trebuie utilizat în interiorul unui QuizProvider");
    }
    
    return context;
};