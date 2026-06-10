import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  ClipboardList,
  Settings,
  BarChart,
  Layers,
  ShieldCheck,
} from "lucide-react";




const AdminDashboard = () => {
  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 font-Poppins">
      
      

      {/* HERO SECTION */}
      <header className="text-center py-14 px-4 bg-gradient-to-r from-[#00796b] to-[#009688] text-white shadow-lg">
        <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-lg">
          Admin Control Center
        </h1>
        <p className="mt-3 text-lg opacity-95">
          Boost productivity & manage operations from a single dashboard
        </p>
      </header>

      {/* MAIN DASHBOARD GRID */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">


        <Link to="/admin-dashboard/daily-check">
          <div className="glass p-6 rounded-2xl shadow hover:shadow-2xl transition hover:-translate-y-1 text-center">
            <ClipboardList className="mx-auto text-[#00796b]" size={50} />
            <h2 className="text-2xl font-bold mt-4">Daily Cheak</h2>
            <p className="text-gray-600 mt-1">Organize and monitor activities</p>
          </div>
        </Link>

        <Link to="/admin-dashboard/manage-users">
          <div className="glass p-6 rounded-2xl shadow hover:shadow-2xl transition hover:-translate-y-1 text-center">
            <ShieldCheck className="mx-auto text-[#00796b]" size={50} />
            <h2 className="text-2xl font-bold mt-4">Role Management</h2>
            <p className="text-gray-600 mt-1">Assign permissions securely</p>
          </div>
        </Link>

     

       

      </section>

      
    </div>


    </>
  );
};

export default AdminDashboard;
