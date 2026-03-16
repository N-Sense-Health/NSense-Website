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
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#f4f8fc_0%,#eef4fb_100%)]" />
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
