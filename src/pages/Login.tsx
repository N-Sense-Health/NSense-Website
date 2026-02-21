import { useState } from "react";
import React from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-950/80 p-8 rounded-2xl border border-slate-800 shadow-[0_24px_80px_rgba(15,23,42,0.95)] backdrop-blur-xl"
      >
        <div className="text-center mb-8">
          <div className="w-10 h-10 bg-teal-500 rounded mx-auto flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(45,212,191,0.7)]">
            <span className="font-sans font-bold text-white text-xl tracking-tighter">N</span>
          </div>
          <h2 className="text-2xl font-semibold text-slate-50">Welcome back</h2>
          <p className="text-slate-400 text-sm mt-2">Sign in to your NSense workspace</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/40 text-red-300 text-sm rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-slate-700 rounded bg-slate-900 text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              placeholder="doctor@clinic.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-slate-700 rounded bg-slate-900 text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-teal-500 text-slate-950 font-medium rounded hover:bg-teal-400 transition-colors shadow-[0_18px_60px_rgba(45,212,191,0.8)]"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          Don't have an account? <a href="/signup" className="text-teal-300 font-medium hover:underline">Request Access</a>
        </div>
      </motion.div>
    </div>
  );
}
