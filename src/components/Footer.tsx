import { Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-transparent border-t border-slate-800/70 py-12 mt-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <h2 className="text-xl font-bold text-slate-50 mb-2">NSense</h2>
            <p className="text-slate-400 text-sm max-w-sm">
              Bridging clinical efficiency with emotional intelligence.
            </p>
          </div>
          
          <div className="flex gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-teal-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-teal-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-teal-300 transition-colors">Security</a>
            <a href="#" className="hover:text-teal-300 transition-colors">Contact</a>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/70 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
          <div>© 2026 NSense Health Technologies Pvt Ltd.</div>
          <div className="flex gap-6 text-slate-400">
            <span>ISO 27001</span>
            <span>GDPR Ready</span>
            <span>DPDP Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
