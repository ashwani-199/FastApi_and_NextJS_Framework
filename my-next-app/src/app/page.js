"use client";

import PatientForm from "./components/PatientForm";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold underline">Hello, Next.js 14!</h1>
      <p>Welcome to your Next.js app.</p>

      <PatientForm />
    </div>
  );
}