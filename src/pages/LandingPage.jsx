import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#4f46e5] text-white">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-6">Mood Polling AI</h1>
        <p className="text-lg mb-8">
          Track your mood in real-time and get personalized AI insights to improve your well-being.
        </p>
        <div className="space-x-4">
          <button
            onClick={() => navigate("/submit")}
            className="px-6 py-3 bg-white text-indigo-600 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition"
          >
            Submit Mood
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-3 bg-transparent border border-white rounded-2xl font-semibold hover:bg-white hover:text-indigo-600 transition"
          >
            View Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
