import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, loginWithGoogle } from "../api/authApi";
import FeaturesSection from "../components/FeaturesSection";

const TOOLS = [
  { icon: "🧾", label: "GST Calculator", desc: "CGST + SGST split" },
  { icon: "📊", label: "ITR Calculator", desc: "New regime 2024-25" },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const check = async () => {
      try {
        await getCurrentUser();
        navigate("/dashboard", { replace: true });
      } catch {
        setChecking(false);
      }
    };
    check();
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-tight">
          Tax<span className="text-emerald-600">Mate</span>
        </div>
        <button
          onClick={loginWithGoogle}
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition"
        >
          <GoogleIcon />
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            India's GST & ITR platform
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-gray-900 mb-6">
            Your smart{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-emerald-600">tax companion</span>
              <span className="absolute bottom-1 left-0 w-full h-3 bg-emerald-100 -z-10 rounded" />
            </span>{" "}
            for India
          </h1>

          <p className="text-lg text-gray-500 leading-relaxed mb-10 max-w-md">
            GST breakdown with CGST & SGST. Income tax under the new regime.
            Built for Indian businesses and individuals.
          </p>

          {/* Tool pills */}
          <div className="flex gap-3 mb-10">
            {TOOLS.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl shadow-sm"
              >
                <span className="text-lg">{t.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-gray-800">{t.label}</p>
                  <p className="text-xs text-gray-400">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={loginWithGoogle}
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-emerald-700 text-white text-base font-semibold hover:bg-emerald-800 active:scale-95 transition-all shadow-lg shadow-emerald-200"
          >
            <GoogleIcon />
            Get Started with Google
          </button>

          <div className="flex items-center gap-4 mt-8">
            <div className="flex -space-x-2">
              {["A", "B", "C", "D"].map((l) => (
                <div
                  key={l}
                  className="w-8 h-8 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center border-2 border-white"
                >
                  {l}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500">
              <span className="font-semibold text-gray-800">2,000+</span> users trust TaxMate
            </p>
          </div>
        </div>

        {/* Right card */}
        <div className="relative hidden lg:block">
          <div className="absolute -top-6 -right-6 w-72 h-72 bg-emerald-100 rounded-full blur-3xl opacity-50 -z-10" />
          <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-xl space-y-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
              Tools available
            </p>
            {TOOLS.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50 transition"
              >
                <span className="text-3xl">{t.icon}</span>
                <div>
                  <p className="font-semibold text-gray-800">{t.label}</p>
                  <p className="text-xs text-gray-500">{t.desc}</p>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <span className="text-3xl">🔒</span>
              <div>
                <p className="font-semibold text-gray-800">Secure Login</p>
                <p className="text-xs text-gray-500">Google OAuth · No passwords</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturesSection />

      <footer className="text-center py-8 text-xs text-gray-400 border-t border-gray-100">
        © 2025 TaxMate · Made for India · GST & ITR compliant
      </footer>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}