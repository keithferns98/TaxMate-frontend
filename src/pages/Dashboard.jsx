import { useState } from "react";
import { logoutUser } from "../api/authApi";
import GSTCalculatorCard from "../components/GstCalculatorCard";
import ITRCalculator from "../components/ITRCalculator";

const TOOLS = [
  { id: "gst", label: "GST Calculator", icon: "🧾" },
  { id: "itr", label: "ITR Calculator", icon: "📊" },
];

export default function Dashboard({ user }) {
  const [activeTool, setActiveTool] = useState("gst");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
          {/* Logo */}
          <div className="text-xl font-bold tracking-tight">
            Tax<span className="text-emerald-600">Mate</span>
          </div>

          {/* Tool tabs — center */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            {TOOLS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTool(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTool === t.id
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <span>{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>

          {/* User */}
          <div className="flex items-center gap-3">
            {user?.picture && (
              <img
                src={user.picture}
                alt="avatar"
                referrerPolicy="no-referrer"
                onError={(e) => (e.target.style.display = "none")}
                className="w-8 h-8 rounded-full border border-gray-200"
              />
            )}
            <span className="text-sm text-gray-600 hidden sm:block">{user?.name}</span>
            <button
              onClick={logoutUser}
              className="px-4 py-1.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {activeTool === "gst"
              ? "Calculate GST with CGST & SGST breakdown instantly."
              : "Compute your income tax under the new regime FY 2024-25."}
          </p>
        </div>

        {activeTool === "gst" && <GSTCalculatorCard />}
        {activeTool === "itr" && <ITRCalculator />}
      </main>
    </div>
  );
}