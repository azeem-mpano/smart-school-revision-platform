
import Navbar from "@/components/Navbar";
import SubjectCard from "@/components/SubjectCard";
import { subjects } from "@/data/subjects";

export default function SubjectsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h1 className="text-4xl font-bold text-slate-900">
          Explore Subjects
        </h1>

        <p className="mt-3 text-slate-600">
          Choose a subject and explore its learning materials.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </section>
    </main>
  );
}