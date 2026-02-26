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

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-3xl font-bold text-center mb-8">Patient Details</h1>

      {patient && (
        <div className=" shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">{patient.name}</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <strong>Patient ID:</strong> {patient.patient_id}
            </div>
            <div>
              <strong>Age:</strong> {patient.age}
            </div>
            <div>
              <strong>Gender:</strong> {patient.gender}
            </div>
            <div>
              <strong>City:</strong> {patient.city}
            </div>
            <div>
              <strong>Height:</strong> {patient.height} cm
            </div>
            <div>
              <strong>Weight:</strong> {patient.weight} kg
            </div>
            <div className="col-span-2">
              <strong>BMI:</strong> {patient.bmi}
            </div>
            <div className="col-span-2">
              <strong>Verdict:</strong>
              <span className={`ml-2 px-2 py-1 rounded text-white ${
                patient.verdict === 'Normal' ? 'bg-green-500' :
                patient.verdict === 'Overweight' ? 'bg-yellow-500' :
                patient.verdict === 'Obese' ? 'bg-red-500' : 'bg-gray-500'
              }`}>
                {patient.verdict}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}