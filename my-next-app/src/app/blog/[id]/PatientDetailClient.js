"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/utils/axios";

export default function PatientDetailClient({ initialPatient }) {
  const router = useRouter();
  const [patient, setPatient] = useState(initialPatient);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatient((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const payload = {
        name: patient.name,
        city: patient.city,
        age: Number(patient.age),
        gender: patient.gender,
        height: Number(patient.height),
        weight: Number(patient.weight),
      };

      const response = await api.put(`/api/update-patient/${patient.patient_id}`, payload);
      setPatient(response.data.patient);
      setMessage("✅ Patient updated successfully.");
      setIsEditing(false);
    } catch (err) {
      console.error("Update error:", err);
      setMessage("❌ Failed to update patient. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this patient? This action cannot be undone."
    );
    if (!confirmed) return;

    setLoading(true);
    setMessage("");

    try {
      await api.delete(`/api/delete-patient/${patient.patient_id}`);
      router.push("/blog");
    } catch (err) {
      console.error("Delete error:", err);
      setMessage("❌ Failed to delete patient. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col rounded-lg border border-slate-200 bg-white/70 p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{patient.name}</h1>
              <p className="text-sm text-slate-500">ID: {patient.patient_id}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing((prev) => !prev)}
                className="rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
              >
                {isEditing ? "Cancel" : "Edit"}
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="rounded-md bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleUpdate} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-sm">
                  Name
                  <input
                    name="name"
                    value={patient.name}
                    onChange={handleChange}
                    className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                    required
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  City
                  <input
                    name="city"
                    value={patient.city}
                    onChange={handleChange}
                    className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                    required
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-sm">
                  Age
                  <input
                    name="age"
                    type="number"
                    value={patient.age}
                    onChange={handleChange}
                    className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                    required
                    min={0}
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Gender
                  <select
                    name="gender"
                    value={patient.gender}
                    onChange={handleChange}
                    className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                    required
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-sm">
                  Height (cm)
                  <input
                    name="height"
                    type="number"
                    value={patient.height}
                    onChange={handleChange}
                    className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                    required
                    min={0}
                    step="0.1"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Weight (kg)
                  <input
                    name="weight"
                    type="number"
                    value={patient.weight}
                    onChange={handleChange}
                    className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                    required
                    min={0}
                    step="0.1"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Saving…" : "Save changes"}
              </button>
            </form>
          ) : (
            <div className="mt-6 grid gap-3 text-sm text-slate-700">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-medium">City:</span> {patient.city}
                </div>
                <div>
                  <span className="font-medium">Age:</span> {patient.age}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-medium">Gender:</span> {patient.gender}
                </div>
                <div>
                  <span className="font-medium">Height:</span> {patient.height} cm
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-medium">Weight:</span> {patient.weight} kg
                </div>
                <div>
                  <span className="font-medium">BMI:</span> {patient.bmi}
                </div>
              </div>
              <div>
                <span className="font-medium">Verdict:</span>{" "}
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${
                    patient.verdict.toLowerCase().includes("normal")
                      ? "bg-emerald-500"
                      : patient.verdict.toLowerCase().includes("overweight")
                      ? "bg-amber-500"
                      : patient.verdict.toLowerCase().includes("obese")
                      ? "bg-rose-500"
                      : "bg-slate-500"
                  }`}
                >
                  {patient.verdict}
                </span>
              </div>
            </div>
          )}

          {message && (
            <p className="mt-4 rounded border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
