import PatientDetailClient from "./PatientDetailClient";
import api from "@/utils/axios";

export default async function Page({ params }) {
  const { id } = await params;

  let patient = null;
  let error = null;

  try {
    const response = await api.get(`/api/view-patient/${id}`);
    patient = response?.data?.patient;
  } catch (err) {
    console.error('Error fetching patient:', err);
    error = 'Patient not found or error loading data';
  }

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold text-center text-red-600">Error</h1>
        <p className="text-center mt-4">{error}</p>
      </div>
    );
  }

  return <PatientDetailClient initialPatient={patient} />;
}

