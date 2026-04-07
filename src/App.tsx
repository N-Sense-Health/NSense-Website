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
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import ComplianceCenter from "./pages/ComplianceCenter";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <main className="min-h-screen flex flex-col text-slate-900">
          <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(170deg,#fff7e8_0%,#f6eddf_38%,#eef4f9_76%,#e7f0f8_100%)]" />
            <div className="absolute -left-24 top-8 h-96 w-96 rounded-full bg-[radial-gradient(circle,_rgba(236,166,65,0.26),_transparent_70%)] blur-2xl" />
            <div className="absolute right-[-8rem] top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,_rgba(53,114,183,0.24),_transparent_70%)] blur-2xl" />
            <div className="absolute left-1/3 bottom-[-6rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(14,122,111,0.16),_transparent_70%)] blur-2xl" />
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
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/compliance-center" element={<ComplianceCenter />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
          <Footer />
        </main>
      </Router>
    </AuthProvider>
  );
}
