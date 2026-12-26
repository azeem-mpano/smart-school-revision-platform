
import Link from "next/link";

export default function SubjectCard({ subject }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h2 className="text-xl font-bold text-slate-900">
        {subject.name}
      </h2>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {subject.description}
      </p>

      <p className="mt-4 text-sm text-blue-700">
        {subject.topics.length} learning topics
      </p>

      <Link
        href={`/subjects/${subject.slug}`}
        className="mt-5 inline-block rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800"
      >
        Explore Subject
      </Link>
    </div>
  );
}
