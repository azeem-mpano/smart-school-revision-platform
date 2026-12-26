
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function DashboardPage() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const savedHistory = JSON.parse(
        localStorage.getItem("quizHistory") || "[]"
      );

      setHistory(savedHistory);
    } catch (error) {
      console.error("Unable to load quiz history:", error);
      setHistory([]);
    }
  }, []);

  const totalQuizzes = history.length;

  const averageScore =
    totalQuizzes > 0
      ? Math.round(
          history.reduce(
            (total, attempt) => total + attempt.percentage,
            0
          ) / totalQuizzes
        )
      : 0;

  const bestScore =
    totalQuizzes > 0
      ? Math.max(...history.map((attempt) => attempt.percentage))
      : 0;

  const subjects = ["Mathematics", "Physics"];

  const subjectPerformance = subjects.map((subject) => {
    const attempts = history.filter(
      (attempt) => attempt.subject === subject
    );

    const average =
      attempts.length > 0
        ? Math.round(
            attempts.reduce(
              (total, attempt) => total + attempt.percentage,
              0
            ) / attempts.length
          )
        : 0;

    return {
      name: subject,
      attempts: attempts.length,
      average,
    };
  });

  const stats = [
    {
      title: "Total Quizzes",
      value: totalQuizzes,
      description: "Completed attempts",
    },
    {
      title: "Average Score",
      value: `${averageScore}%`,
      description: "Across all attempts",
    },
    {
      title: "Best Score",
      value: `${bestScore}%`,
      description: "Your highest result",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div>
          <p className="font-semibold text-blue-700">
            STUDENT LEARNING OVERVIEW
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            My Dashboard
          </h1>

          <p className="mt-3 text-slate-600">
            Track your quiz results and monitor your academic progress.
          </p>
        </div>

        {/* Statistics */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h2 className="mt-3 text-4xl font-bold text-blue-700">
                {stat.value}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Subject Performance */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            Subject Performance
          </h2>

          <p className="mt-2 text-slate-600">
            Your average quiz scores in each subject.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {subjectPerformance.map((subject) => (
              <div
                key={subject.name}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-slate-900">
                    {subject.name}
                  </h3>

                  <span className="text-xl font-bold text-blue-700">
                    {subject.average}%
                  </span>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-700 transition-all"
                    style={{ width: `${subject.average}%` }}
                  />
                </div>

                <p className="mt-3 text-sm text-slate-500">
                  {subject.attempts} quiz attempts completed
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quiz History */}
        <section className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Recent Quiz History
              </h2>

              <p className="mt-2 text-slate-600">
                Review your previous quiz attempts.
              </p>
            </div>

            <Link
              href="/quiz"
              className="rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Take Another Quiz
            </Link>
          </div>

          {history.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <h3 className="text-lg font-bold text-slate-800">
                No quiz results yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Complete your first quiz to start tracking your progress.
              </p>

              <Link
                href="/quiz"
                className="mt-5 inline-block font-semibold text-blue-700 hover:underline"
              >
                Start your first quiz →
              </Link>
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full min-w-[600px] text-left">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                      Subject
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                      Score
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                      Percentage
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                      Date
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((attempt) => (
                    <tr
                      key={attempt.id}
                      className="border-t border-slate-100"
                    >
                      <td className="px-6 py-4 font-medium text-slate-800">
                        {attempt.subject}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {attempt.score}/{attempt.total}
                      </td>

                      <td className="px-6 py-4">
                        <span className="font-semibold text-blue-700">
                          {attempt.percentage}%
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {attempt.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Quick Actions */}
        <section className="mt-12 rounded-2xl bg-blue-700 p-8 text-white">
          <h2 className="text-2xl font-bold">
            Keep Improving!
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-blue-100">
            Consistent practice helps you identify weaknesses,
            strengthen your knowledge and prepare confidently
            for your national examinations.
          </p>

          <Link
            href="/practice"
            className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-50"
          >
            Practise Questions
          </Link>
        </section>
      </section>
    </main>
  );
}
