import React, { useEffect, useState } from "react";
import axios from "axios";

const ExpertQueryList = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const BASE_URL = "http://localhost:8080";

  const fetchQueries = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/patient-query/all`);
      if (res.data.success) {
        setQueries(res.data.queries);
      } else {
        setError("Failed to fetch queries.");
      }
    } catch (err) {
      console.error("Error fetching queries:", err);
      setError("Server error, please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueries();
  }, []);

  return (
    <div className="p-6 mt-[10vh] bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-center text-[#00796b] mb-10">
        Patient Health Queries
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Loading */}
        {loading && (
          <p className="text-center col-span-2 text-gray-500">Loading queries...</p>
        )}

        {/* Error */}
        {error && (
          <p className="text-center col-span-2 text-red-500">{error}</p>
        )}

        {/* No queries */}
        {!loading && !error && queries.length === 0 && (
          <p className="text-center col-span-2 text-gray-500">No queries found.</p>
        )}

        {/* Display queries */}
        {!loading &&
          !error &&
          queries.map((item) => (
            <div
              key={item._id}
              className="bg-white p-6 rounded-xl shadow-md border-l-8 border-gradient-to-r from-emerald-400 to-teal-400 transform transition duration-300 hover:scale-105 hover:shadow-xl"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-1">{item.fullName}</h3>
              <p className="text-sm text-gray-500 mb-1">
                Age: <span className="font-medium">{item.age}</span> | Gender: <span className="font-medium">{item.gender}</span>
              </p>
              <p className="text-sm text-gray-500 mb-1">Email: <span className="font-medium">{item.email}</span></p>
              <p className="text-sm text-gray-500 mb-3">Mobile: <span className="font-medium">{item.mobile}</span></p>

              <p className="text-gray-700 mb-1">
                <strong>Symptoms Duration:</strong> {item.symptomsDuration} days
              </p>
              <p className="text-gray-700 mb-1">
                <strong>Symptoms:</strong> {item.symptoms}
              </p>
              <p className="text-gray-700 mb-3">
                <strong>Medical History:</strong> {item.medicalHistory}
              </p>

              {item.medicalReport && (
                <a
                  href={`${BASE_URL}/${item.medicalReport}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-lg shadow hover:from-emerald-600 hover:to-teal-600 transition-all"
                >
                  View / Download Report
                </a>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export default ExpertQueryList;
