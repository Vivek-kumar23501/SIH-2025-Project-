import React from "react";
import { ArrowRight } from "lucide-react";

const MedicalExpertLanding = () => {
  const features = [
    {
      title: "Outbreak Dashboard",
      desc: "View comprehensive analytics, patient statistics, and health trends at a glance.",
      link: "/Medical-dashboard/Dashboard",
      btn: "View Dashboard",
    },
    {
      title: "Patient Queries",
      desc: "Respond to patient health concerns and provide expert medical guidance.",
      link: "/Medical-dashboard/patient-queries",
      btn: "Answer Queries",
    },
    {
      title: "Create Medical Blogs",
      desc: "Share your medical expertise by writing informative health articles and blogs.",
      link: "/Medical-dashboard/create-blog",
      btn: "Write Blog",
    },
    {
      title: "Daily Health Check",
      desc: "Monitor and record daily health assessments and patient check-ups systematically.",
      link: "/Medical-dashboard/daily-check",
      btn: "Daily Check",
    },
    {
      title: "Outbreak Management",
      desc: "Track and manage disease outbreaks in your region with real-time updates.",
      link: "/Medical-dashboard/all-outbreak",
      btn: "Manage Outbreaks",
    },
    {
      title: "Health Analytics",
      desc: "Access detailed reports and data visualization for better decision making.",
      link: "/Medical-dashboard/Dashboard",
      btn: "View Analytics",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 min-h-screen py-24 px-6 lg:px-12 relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-teal-300/15 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-200/10 rounded-full blur-3xl"></div>

      {/* Intro Section */}
      <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
        <h2 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-4">
          Medical Expert Portal
        </h2>
        <p className="text-emerald-700 text-lg sm:text-xl leading-relaxed">
          Empower your medical practice with tools for patient care, outbreak monitoring, and health education.
        </p>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {features.map((item, i) => (
          <div
            key={i}
            className="relative bg-white/70 backdrop-blur-lg rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden p-8 flex flex-col items-start group hover:-translate-y-1"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-teal-200/20 rounded-full blur-2xl"></div>

            <h3 className="font-bold text-2xl mb-2 text-emerald-800">{item.title}</h3>
            <p className="text-emerald-600 mb-6 flex-grow">{item.desc}</p>

            <a
              href={item.link}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-xl hover:scale-105"
            >
              {item.btn} <ArrowRight size={18} />
            </a>
          </div>
        ))}
      </div>

      
    </div>
  );
};

export default MedicalExpertLanding;
