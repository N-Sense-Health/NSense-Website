import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label="NSENSE home">
      <svg viewBox="0 0 66 38" aria-hidden="true">
        <path fill="currentColor" d="M0 30 10 2h11l24 25L55 0h11L54 38H43L19 14 10 38Z" />
      </svg>
      <span>NSENSE</span>
    </Link>
  );
}
