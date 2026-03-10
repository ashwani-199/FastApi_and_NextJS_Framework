"use client";

import PatientForm from "./components/PatientForm";

export default function Home() {
  return (
    <div>
      <h1 className="text-lg bold text-center font-semibold mb-2">Patient Information</h1>

      <PatientForm />
    </div>
  );
}