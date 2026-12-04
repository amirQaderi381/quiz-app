"use client";

import { useEffect, useState } from "react";
import { quiz } from "../data";
import Loading from "./loading";

export default function Page() {
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState({
    score: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
  });

  const { questions } = quiz;
  const currentQuestion = questions[activeQuestion];
  const { question } = currentQuestion;

  const isLastQuestion = activeQuestion === quiz.questions.length - 1;

  useEffect(() => {
    setTimeout(() => {
      setAnswers(currentQuestion.answers);
      setCorrectAnswer(currentQuestion.correctAnswer);
    }, 2000);
  }, [result]);

  //select and check
  const onAnswerSelected = (answer, index) => {
    setChecked(true);
    setSelectedAnswerIndex(index);
    const isCorrect = answer === correctAnswer;
    isCorrect ? setSelectedAnswer(true) : setSelectedAnswer(false);
  };

  //calculate score and increment to next question
  const handleNextQuestion = () => {
    setSelectedAnswerIndex(null);
    setResult((prev) => {
      return selectedAnswer
        ? {
            ...prev,
            score: prev.score + 5,
            correctAnswers: prev.correctAnswers + 1,
          }
        : {
            ...prev,
            wrongAnswers: prev.wrongAnswers + 1,
          };
    });

    if (activeQuestion !== questions.length - 1) {
      setActiveQuestion((prev) => prev + 1);
      setAnswers([]);
      setCorrectAnswer("");
    } else {
      setActiveQuestion(0);
      setShowResult(true);
    }
    setChecked(false);
  };

  return (
    <main>
      <div className="container">
        <h1>صفحه آزمون</h1>
        <div>
          {!showResult ? (
            <h2>
              آزمون :‌{activeQuestion + 1} از <span>{questions.length}</span>
            </h2>
          ) : null}
        </div>
        {!showResult ? (
          <div className="quiz-container">
            <h3>{question}</h3>
            <ul>
              {answers.length > 0 ? (
                answers.map((answer, index) => (
                  <li
                    key={index}
                    className={
                      selectedAnswerIndex === index ? "li-selected" : "li-hover"
                    }
                    onClick={() => onAnswerSelected(answer, index)}
                  >
                    <span>{answer}</span>
                  </li>
                ))
              ) : (
               <Loading count={4}/>
              )}
            </ul>

            {checked ? (
              <button
                type="button"
                className="btn"
                onClick={handleNextQuestion}
              >
                {isLastQuestion ? "پایان" : " سؤال بعدی"}
              </button>
            ) : (
              <button
                type="button"
                className="btn-disabled"
                disabled
                onClick={handleNextQuestion}
              >
                {isLastQuestion ? "پایان" : " سؤال بعدی"}
              </button>
            )}
          </div>
        ) : (
          <div className="quiz-container">
            <h3>نتایج</h3>
            <h3>بطور کلی{(result.score / 25) * 100}٪ سوالات جواب داده شد</h3>
            <h3>کل سوالات :‌ {questions.length}</h3>
            <h3>کل امتیاز :‌ {result.score}</h3>
            <h3>سوالات درست :‌ {result.correctAnswers}</h3>
            <h3>سوالات اشتباه :‌{result.wrongAnswers}</h3>

            <button onClick={() => window.location.reload()}>
              شروع مجدد آزمون
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
