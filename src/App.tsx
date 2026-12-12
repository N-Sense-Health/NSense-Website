import Patients from "./pages/Patients";
import { PublicMotionProvider } from "./context/PublicMotion";
/** @license SPDX-License-Identifier: Apache-2.0 */

import {
  BrowserRouter as Router,
  Link,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import FeatureScope from "./components/FeatureScope";
import Platform from "./pages/Platform";
import ProductInfo, { Contact } from "./pages/ProductInfo";
import Login from "./pages/Login";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

const ResearchApp = lazy(() => import("./research/ResearchApp"));

function Site() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <div className="page-enter" key={pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/platform" element={<Platform />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/features" element={<FeatureScope full />} />
            <Route
              path="/technology"
              element={<ProductInfo page="technology" />}
            />
            <Route path="/security" element={<ProductInfo page="security" />} />
            <Route
              path="/documentation"
              element={<ProductInfo page="documentation" />}
            />
            <Route path="/about" element={<ProductInfo page="about" />} />
            <Route path="/research" element={<ProductInfo page="research" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route
              path="/compliance-center"
              element={<ProductInfo page="compliance" />}
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signup" element={<Contact />} />
            <Route
              path="*"
              element={
                <div className="wrap info-page">
                  <h1>Page unavailable.</h1>
                  <Link className="button button-dark" to="/">
                    Back to NSENSE
                  </Link>
                </div>
              }
            />
          </Routes>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const isWorkspace =
    window.location.hostname === "research.nsense.co.in" ||
    /^\/workspace(?:\/|$)/.test(window.location.pathname);
  if (isWorkspace)
    return (
      <Suspense fallback={<div role="status">Opening research…</div>}>
        <ResearchApp />
      </Suspense>
    );
  return (
    <AuthProvider>
      <Router>
        <PublicMotionProvider>
          <Site />
        </PublicMotionProvider>
      </Router>
    </AuthProvider>
  );
}
