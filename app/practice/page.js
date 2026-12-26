
"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { questions } from "@/data/questions";

export default function PracticePage() {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [revealedAnswers, setRevealedAnswers] = useState([]);

  const filteredQuestions = questions.filter((question) => {
    const matchesSearch =
      question.question.toLowerCase().includes(search.toLowerCase());

    const matchesSubject =
      selectedSubject === "All" ||
      question.subject === selectedSubject;

    const matchesDifficulty =
      selectedDifficulty === "All" ||
      question.difficulty === selectedDifficulty;

    return matchesSearch && matchesSubject && matchesDifficulty;
  });

  function toggleAnswer(id) {
    setRevealedAnswers((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-14">
        <h1 className="text-4xl font-bold text-slate-900">
          Practice Questions
        </h1>

        <p className="mt-3 text-slate-600">
          Test your knowledge with examination-style questions.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600"
          />

          <select
            value={selectedSubject}
            onChange={(event) => setSelectedSubject(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-3"
          >
            <option value="All">All Subjects</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
          </select>

          <select
            value={selectedDifficulty}
            onChange={(event) => setSelectedDifficulty(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-3"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <p className="mt-6 text-sm font-medium text-slate-600">
          Showing {filteredQuestions.length} of {questions.length} questions
        </p>

        <div className="mt-6 space-y-5">
          {filteredQuestions.map((question, index) => (
            <article
              key={question.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-blue-700">
                  {question.subject}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {question.difficulty}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-900">
                Question {index + 1}: {question.question}
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {question.options.map((option, optionIndex) => (
                  <div
                    key={option}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700"
                  >
                    {String.fromCharCode(65 + optionIndex)}. {option}
                  </div>
                ))}
              </div>

              <button
                onClick={() => toggleAnswer(question.id)}
                className="mt-5 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                {revealedAnswers.includes(question.id)
                  ? "Hide Answer"
                  : "Show Answer"}
              </button>

              {revealedAnswers.includes(question.id) && (
                <div className="mt-4 rounded-lg bg-green-50 p-4">
                  <p className="font-bold text-green-800">
                    Correct Answer: {question.answer}
                  </p>
                  <p className="mt-2 text-sm text-green-700">
                    {question.explanation}
                  </p>
                </div>
              )}
            </article>
          ))}

          {filteredQuestions.length === 0 && (
            <div className="rounded-xl bg-white p-10 text-center">
              <p className="font-semibold text-slate-700">
                No questions found.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
