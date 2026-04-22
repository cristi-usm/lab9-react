import React, { useState, useEffect, useCallback } from 'react';
import { useQuiz } from '../context/QuizContext';
import { useTimer } from '../hooks/useTimer';

const QuizPage: React.FC = () => {
  const { state, dispatch } = useQuiz();
  const { questions, currentQuestionIndex, config, streak } = state;
  const currentQuestion = questions[currentQuestionIndex];

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = useCallback((answer: string | null) => {
    if (isAnswered) return;
    
    const isCorrect = answer === currentQuestion.answer;
    setIsAnswered(true);
    setSelectedOption(answer);

    setTimeout(() => {
      dispatch({
        type: 'ANSWER_QUESTION',
        payload: {
          questionId: currentQuestion.id,
          selectedAnswer: answer || 'TIMEOUT',
          isCorrect
        }
      });
      setIsAnswered(false);
      setSelectedOption(null);
    }, 1500);
  }, [currentQuestion, dispatch, isAnswered]);

  const onTimeUp = useCallback(() => {
    handleAnswer(null);
  }, [handleAnswer]);

  const { timeLeft, startTimer, stopTimer } = useTimer(config.timeLimit, onTimeUp);

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [currentQuestionIndex, startTimer, stopTimer]);

  useEffect(() => {
    if (isAnswered) stopTimer();
  }, [isAnswered, stopTimer]);

  if (!currentQuestion) return null;

  return (
    <div className="bg-card-bg p-8 rounded-lg shadow-md">
      <div className="flex justify-between text-sm text-secondary mb-5">
        <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
        <span>Category: {currentQuestion.category}</span>
        <span>Difficulty: {currentQuestion.difficulty}</span>
      </div>

      {config.timeLimit && (
        <div className="text-xl font-bold mb-2">
          Time left: <span className={timeLeft && timeLeft < 5 ? 'text-incorrect' : ''}>{timeLeft}s</span>
        </div>
      )}

      {streak >= 2 && <div className="text-orange-500 font-bold mb-2">Streak: {streak} 🔥</div>}

      <div className="mt-4">
        <h2 className="text-2xl font-bold mb-6">{currentQuestion.question}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-5">
          {currentQuestion.options.map((option) => {
            let buttonClasses = "p-4 border-2 rounded transition-all text-left ";
            
            if (isAnswered) {
              if (option === currentQuestion.answer) {
                buttonClasses += "bg-correct text-white border-correct";
              } else if (option === selectedOption) {
                buttonClasses += "bg-incorrect text-white border-incorrect";
              } else {
                buttonClasses += "bg-bg text-text border-border opacity-50";
              }
            } else if (option === selectedOption) {
              buttonClasses += "border-primary bg-primary/10 text-text";
            } else {
              buttonClasses += "bg-bg text-text border-border hover:border-primary/50";
            }

            return (
              <button
                key={option}
                onClick={() => !isAnswered && setSelectedOption(option)}
                className={buttonClasses}
                disabled={isAnswered}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <button 
        className="mt-8 w-full bg-primary text-white py-3 rounded-lg font-bold hover:opacity-90 disabled:bg-secondary disabled:cursor-not-allowed transition-all"
        onClick={() => handleAnswer(selectedOption)} 
        disabled={isAnswered || selectedOption === null}
      >
        Confirm Answer
      </button>
    </div>
  );
};

export default React.memo(QuizPage);
