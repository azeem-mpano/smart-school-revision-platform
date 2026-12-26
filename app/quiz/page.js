
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { questions } from "@/data/questions";

export default function QuizPage() {
  const [subject, setSubject] = useState("Mathematics");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);

  const quizQuestions = questions.filter(
    (question) => question.subject === subject
  );

  useEffect(() => {
    const savedHistory = JSON.parse(
      localStorage.getItem("quizHistory") || "[]"
    );
    setHistory(savedHistory);
  }, []);

  function handleAnswer(questionId, selectedOption) {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: selectedOption,
    }));
  }

  function handleSubmit() {
    if (Object.keys(answers).length !== quizQuestions.length) {
      alert("Please answer all questions before submitting.");
      return;
    }

    const finalScore = quizQuestions.filter(
      (question) => answers[question.id] === question.answer
    ).length;

    setScore(finalScore);
    setSubmitted(true);

    const attempt = {
      id: Date.now(),
      subject,
      score: finalScore,
      total: quizQuestions.length,
      percentage: Math.round(
        (finalScore / quizQuestions.length) * 100
      ),
      date: new Date().toLocaleString(),
    };

    const previousHistory = JSON.parse(
      localStorage.getItem("quizHistory") || "[]"
    );

    const updatedHistory = [attempt, ...previousHistory];

    localStorage.setItem(
      "quizHistory",
      JSON.stringify(updatedHistory)
    );

    setHistory(updatedHistory);
  }

  function restartQuiz() {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  }

  function changeSubject(event) {
    setSubject(event.target.value);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="mx-auto max-w-4xl px-6 py-14">
        <div>
          <p className="font-semibold text-blue-700">
            TEST YOUR KNOWLEDGE
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Interactive Quiz
          </h1>

          <p className="mt-3 text-slate-600">
            Answer the questions and evaluate your understanding.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
          <label className="mb-2 block font-semibold text-slate-700">
            Select Subject
          </label>

          <select
            value={subject}
            onChange={changeSubject}
            disabled={submitted}
            className="w-full rounded-lg border border-slate-300 px-4 py-3"
          >
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
          </select>

          <p className="mt-3 text-sm text-slate-500">
            Total questions: {quizQuestions.length}
          </p>
        </div>

        {!submitted ? (
          <>
            <div className="mt-6 space-y-6">
              {quizQuestions.map((question, index) => (
                <article
                  key={question.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-blue-700">
                      Question {index + 1}
                    </span>

                    <span className="text-xs text-slate-500">
                      {question.difficulty}
                    </span>
                  </div>

                  <h2 className="mt-4 font-semibold text-slate-900">
                    {question.question}
                  </h2>

                  <div className="mt-4 space-y-3">
                    {question.options.map((option, optionIndex) => (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
                          answers[question.id] === option
                            ? "border-blue-600 bg-blue-50"
                            : "border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${question.id}`}
                          value={option}
                          checked={answers[question.id] === option}
                          onChange={() =>
                            handleAnswer(question.id, option)
                          }
                          className="h-4 w-4 accent-blue-700"
                        />

                        <span className="text-sm text-slate-700">
                          {String.fromCharCode(65 + optionIndex)}. {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-600">
                Questions answered: {Object.keys(answers).length} /{" "}
                {quizQuestions.length}
              </p>

              <button
                onClick={handleSubmit}
                disabled={
                  Object.keys(answers).length !== quizQuestions.length
                }
                className="mt-4 w-full rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                Submit Quiz
              </button>
            </div>
          </>
        ) : (
          <div className="mt-8">
            <div className="rounded-2xl bg-blue-700 p-8 text-center text-white">
              <p className="text-sm font-semibold text-blue-200">
                QUIZ COMPLETED
              </p>

              <h2 className="mt-3 text-5xl font-bold">
                {score}/{quizQuestions.length}
              </h2>

              <p className="mt-3 text-xl">
                {Math.round((score / quizQuestions.length) * 100)}% Score
              </p>

              <p className="mt-2 text-blue-100">
                {score >= 7
                  ? "Excellent work! Keep it up."
                  : "Keep practising. You can improve!"}
              </p>
            </div>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">
              Answer Review
            </h2>

            <div className="mt-5 space-y-4">
              {quizQuestions.map((question, index) => {
                const isCorrect =
                  answers[question.id] === question.answer;

                return (
                  <article
                    key={question.id}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <p className="font-semibold text-slate-900">
                      {index + 1}. {question.question}
                    </p>

                    <p
                      className={`mt-3 text-sm font-semibold ${
                        isCorrect ? "text-green-700" : "text-red-700"
                      }`}
                    >
                      {isCorrect ? "Correct" : "Incorrect"}
                    </p>

                    <p className="mt-2 text-sm text-slate-700">
                      Your answer: {answers[question.id]}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-green-700">
                      Correct answer: {question.answer}
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      {question.explanation}
                    </p>
                  </article>
                );
              })}
            </div>

            <button
              onClick={restartQuiz}
              className="mt-8 w-full rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Try Again
            </button>
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            Recent Quiz History
          </h2>

          {history.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No quiz attempts yet. Complete your first quiz!
            </p>
          ) : (
            <div className="mt-5 space-y-3">
              {history.slice(0, 5).map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4"
                >
                  <div>
                    <p className="font-semibold text-slate-800">
                      {attempt.subject}
                    </p>
                    <p className="text-xs text-slate-500">
                      {attempt.date}
                    </p>
                  </div>

                  <p className="font-bold text-blue-700">
                    {attempt.score}/{attempt.total} ({attempt.percentage}%)
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
