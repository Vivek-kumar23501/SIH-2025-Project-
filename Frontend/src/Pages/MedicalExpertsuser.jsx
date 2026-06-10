import React, { useEffect, useState } from "react";

const MedicalExperts = () => {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExperts = async () => {
      try {
        const response = await fetch("http://localhost:8080/auth/all-users"); // your backend URL
        const data = await response.json();

        if (data.success) {
          // Filter users with role === "medical" or "expert"
          const filtered = data.data.filter(
            (user) => user.role === "medical" || user.role === "expert"
          );
          setExperts(filtered);
        } else {
          setError("Failed to fetch users");
        }
      } catch (err) {
        setError("Server error");
      } finally {
        setLoading(false);
      }
    };

    fetchExperts();
  }, []);

  if (loading) return <p>Loading medical experts...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Medical Experts</h2>
      <table className="border-collapse border border-gray-400 w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 px-4 py-2">Name</th>
            <th className="border border-gray-400 px-4 py-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {experts.map((user, index) => (
            <tr key={index}>
              <td className="border border-gray-400 px-4 py-2">{user.name}</td>
              <td className="border border-gray-400 px-4 py-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MedicalExperts;
