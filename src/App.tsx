/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Platform from "./pages/Platform";
import Technology from "./pages/Technology";
import Security from "./pages/Security";
import Documentation from "./pages/Documentation";
import About from "./pages/About";
import Login from "./pages/Login";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <main className="min-h-screen flex flex-col text-slate-50">
          <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/95 to-slate-950" />
            <div className="absolute inset-x-0 -top-40 h-80 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.09),_transparent_60%)]" />
            <div className="absolute inset-y-0 right-[-10%] w-[40%] bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.08),_transparent_55%)]" />
          </div>
          <Header />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/platform" element={<Platform />} />
              <Route path="/technology" element={<Technology />} />
              <Route path="/security" element={<Security />} />
              <Route path="/documentation" element={<Documentation />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </div>
          <Footer />
        </main>
      </Router>
    </AuthProvider>
  );
}
