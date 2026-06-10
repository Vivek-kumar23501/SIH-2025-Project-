import React from "react";
import {
  MessageCircle,
  Newspaper,
  Bell,
  Syringe,
  Send,
  UserCheck,
  ArrowRight,
} from "lucide-react";
import WhatsAppHero from "../Components/WhatsAppHero";

const LandingFeatures = () => {
  const features = [
    {
      icon: <MessageCircle size={42} />,
      title: "AI Healthcare Chatbot",
      desc: "Ask medical questions, symptoms, and prevention guidelines in real time.",
      link: "/dashboard/chatbot",
      btn: "Use Chatbot",
    },
    {
      icon: <Newspaper size={42} />,
      title: "Expert Medical Blogs",
      desc: "Read real healthcare articles written by doctors & medical professionals.",
      link: "/dashboard/blog",
      btn: "Read Blogs",
    },
    {
      icon: <Syringe size={42} />,
      title: "Vaccination Updates",
      desc: "Track schedules, reminders & nearby healthcare centers.",
      link: "/dashboard/vaccinations",
      btn: "Check Vaccines",
    },
    {
      icon: <Send size={42} />,
      title: "Ask Health Queries",
      desc: "Submit your personal health concerns securely to verified experts.",
      link: "/dashboard/health-queires",
      btn: "Ask Query",
    },
    {
      icon: <Bell size={42} />,
      title: "Health Alerts",
      desc: "Know which disease is spreading in your city & protect yourself.",
      link: "/dashboard/outbreak",
      btn: "View Alerts",
    },
    {
      icon: <UserCheck size={42} />,
      title: "Profile & Reports",
      desc: "Manage account, health history & medical reports.",
      link: "/dashboard/profile",
      btn: "Go to Profile",
    },
  ];

  return (
    <>
      <WhatsAppHero />

      {/* MAIN SECTION */}
      <div className="relative bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 py-24 px-6 md:px-12 overflow-hidden">

        {/* Professional Glow Background Circles */}
        <div className="absolute top-10 left-20 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-[450px] h-[450px] bg-teal-300/15 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 -left-20 w-[600px] h-[600px] bg-cyan-200/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* HEADING */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-white/80 border border-teal-200 px-5 py-2.5 rounded-full shadow-sm backdrop-blur-sm">
              <span className="text-sm font-medium text-teal-900">
                Digital Healthcare Features
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mt-6 leading-tight">
              Explore Our
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                {" "}Services
              </span>
            </h2>

            <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto mt-4">
              Access modern digital healthcare tools designed to inform, assist, and guide you anytime.
            </p>
          </div>

          {/* FEATURES GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((item, index) => (
              <div
                key={index}
                className="relative bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-slate-200/50 backdrop-blur-sm group overflow-hidden"
              >
                {/* Glow highlight */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-300/20 rounded-full blur-2xl group-hover:opacity-80 transition-opacity"></div>

                {/* Icon container */}
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {item.desc}
                </p>

                {/* Button */}
                <a
                  href={item.link}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-full shadow-md transition-all"
                >
                  {item.btn}
                  <ArrowRight size={18} />
                </a>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
};

export default LandingFeatures;
