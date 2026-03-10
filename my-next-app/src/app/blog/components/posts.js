"use client";

import Link from "next/link";
import { use } from "react";

const verdictBadge = (verdict) => {
  const normalized = String(verdict).toLowerCase();
  if (normalized.includes("normal")) return "bg-emerald-500";
  if (normalized.includes("overweight")) return "bg-amber-500";
  if (normalized.includes("obese")) return "bg-rose-500";
  if (normalized.includes("underweight")) return "bg-sky-500";
  return "bg-gray-500";
};

const Posts = ({ promise }) => {
  const posts = use(promise);

  return (
    <div className="mx-auto mt-10 px-4 max-w-6xl">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.patient_id}
            className="group rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <header className="mb-4">
              <h2 className="text-xl font-semibold text-slate-900">{post.name}</h2>
              <p className="text-sm text-slate-500">ID: {post.patient_id}</p>
            </header>

            <div className="space-y-2 text-sm text-slate-700">
              <p>
                <span className="font-medium">City:</span> {post.city}
              </p>
              <p>
                <span className="font-medium">Age:</span> {post.age}
              </p>
              <p>
                <span className="font-medium">Gender:</span> {post.gender}
              </p>
              <p>
                <span className="font-medium">BMI:</span> {post.bmi}
              </p>
              <p className="flex items-center gap-2">
                <span className="font-medium">Verdict:</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${verdictBadge(
                    post.verdict
                  )}`}
                >
                  {post.verdict}
                </span>
              </p>
            </div>

            <div className="mt-6 flex justify-between items-center">
              <Link
                href={`/blog/${post.patient_id}`}
                className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                View details
              </Link>
              <span className="text-xs text-slate-400">Tap to view</span>
            </div>
          </article>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="mt-16 text-center text-slate-500">
          <p className="text-lg font-medium">No patient records found.</p>
          <p className="mt-2">Try creating a patient first using the form.</p>
        </div>
      )}
    </div>
  );
};

export default Posts;