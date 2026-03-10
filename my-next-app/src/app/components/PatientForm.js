"use client";
import { useState } from "react";
import api from "@/utils/axios";

export default function PatientForm() {
    const [formData, setFormData] = useState({
        patient_id: "",
        city: "",
        name: "",
        age: "",
        gender: "",
        height: "",
        weight: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const createPatient = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const response = await api.post("/api/create-patient", {
                patient_id: formData.patient_id,
                city: formData.city,
                name: formData.name,
                age: Number(formData.age),
                gender: formData.gender,
                height: Number(formData.height),
                weight: Number(formData.weight),
            });

            setMessage("✅ Patient created successfully!");
            console.log("Patient created:", response.data);
        } catch (error) {
            if (error.response) {
                console.error("API error:", error.response.data);
                setMessage(`❌ Error: ${error.response.data.message || "Bad Request"}`);
            } else {
                console.error("Unexpected error:", error);
                setMessage("❌ Unexpected error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
            
            <h2 className="text-xl font-bold mb-4">Create Patient</h2>
            <form className="space-y-3" onSubmit={createPatient}>
                {Object.keys(formData).map((field) => (
                    <input
                        key={field}
                        type={field === "age" || field === "height" || field === "weight" ? "number" : "text"}
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        placeholder={field.replace("_", " ").toUpperCase()}
                        className="border p-2 w-full rounded"
                        required
                    />
                ))}
                <button
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded w-full disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? "Creating..." : "Create Patient"}
                </button>
            </form>
            {message && <p className="mt-4 text-center">{message}</p>}
        </div>
    );
}
