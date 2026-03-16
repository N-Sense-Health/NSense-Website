import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white/70">
      <div className="container mx-auto px-6 md:px-12">
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">NSense</h2>
            <p className="text-slate-600 text-sm max-w-sm leading-relaxed">
              Clinical operations infrastructure for high-volume care environments,
              designed around privacy, reliability, and doctor workflow.
            </p>
          </div>

          <div className="text-sm">
            <p className="text-slate-900 font-semibold mb-3">Company</p>
            <div className="space-y-2 text-slate-600">
              <Link to="/about" className="block hover:text-teal-700 transition-colors">About</Link>
              <Link to="/security" className="block hover:text-teal-700 transition-colors">Security</Link>
              <Link to="/contact" className="block hover:text-teal-700 transition-colors">Contact</Link>
            </div>
          </div>

          <div className="text-sm">
            <p className="text-slate-900 font-semibold mb-3">Legal</p>
            <div className="space-y-2 text-slate-600">
              <Link to="/privacy-policy" className="block hover:text-teal-700 transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="block hover:text-teal-700 transition-colors">Terms of Service</Link>
              <Link to="/compliance-center" className="block hover:text-teal-700 transition-colors">Compliance Center</Link>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>© 2026 NSense Health Technologies Pvt Ltd.</div>
          <div className="flex gap-6 text-slate-600 font-mono">
            <span>ISO 27001</span>
            <span>GDPR Ready</span>
            <span>DPDP Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
