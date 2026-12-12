import { Link } from "react-router-dom";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <Brand />
          <p>Built around the doctor–patient conversation.</p>
        </div>
        <nav aria-label="Product information">
          <Link to="/patients">For patients</Link>
          <Link to="/platform">For clinics</Link>
          <Link to="/features">Planned features</Link>
          <Link to="/research">Research</Link>
          <Link to="/documentation">Documentation</Link>
          <Link to="/technology">Technology</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <nav aria-label="Policies">
          <Link to="/privacy-policy">Privacy policy</Link>
          <Link to="/terms-of-service">Terms of service</Link>
          <Link to="/compliance-center">Compliance center</Link>
        </nav>
      </div>
    </footer>
  );
}
