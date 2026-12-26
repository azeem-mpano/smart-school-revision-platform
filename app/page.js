
import Link from "next/link";
import Navbar from "@/components/Navbar";

const features = [
  {
    number: "01",
    title: "Explore Subjects",
    description:
      "Access learning materials and important topics across your subjects.",
  },
  {
    number: "02",
    title: "Practice Questions",
    description:
      "Improve your understanding through national examination-style questions.",
  },
  {
    number: "03",
    title: "Interactive Quizzes",
    description:
      "Test your knowledge and receive your results through automatic marking.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-4 font-semibold text-blue-700">
            YOUR LEARNING JOURNEY STARTS HERE
          </p>

          <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
            Learn Better.
            <span className="block text-blue-700">
              Prepare Smarter.
            </span>
          </h1>

          <p className="mt-6 max-w-xl leading-7 text-slate-600">
            Smart School is a learning and national examination
            revision platform designed to help students access
            learning materials, practise questions, take quizzes
            and track their academic progress.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/subjects"
              className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Explore Subjects
            </Link>

            <Link
              href="/practice"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Start Practising
            </Link>
          </div>
        </div>

        <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-xl md:p-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">
            Your Success Matters
          </p>

          <h2 className="mt-5 text-3xl font-bold">
            Prepare for Excellence
          </h2>

          <p className="mt-4 leading-7 text-blue-100">
            Build confidence, strengthen your knowledge and
            monitor your learning progress in one platform.
          </p>

          <div className="mt-10 border-t border-blue-500 pt-6">
            <p className="text-4xl font-bold">Learn. Practise. Succeed.</p>
            <p className="mt-2 text-sm text-blue-200">
              Every step brings you closer to your goals.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            Everything You Need to Learn
          </h2>
          <p className="mt-3 text-slate-600">
            Discover the tools that support your examination preparation.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <p className="text-sm font-bold text-blue-700">
                {feature.number}
              </p>

              <h3 className="mt-4 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-6 py-8 text-center text-sm text-slate-500">
        © 2026 Smart School Revision Platform. Built for learning and excellence.
      </footer>
    </main>
  );
}
