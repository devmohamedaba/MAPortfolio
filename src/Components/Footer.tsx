import { Link } from "react-router-dom";
import { FaLinkedin, FaGithubSquare } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-between items-center gap-3 text-[var(--text-primary)] w-full p-5 border-t-2 border-[var(--accent)]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="font-bold text-sm text-[var(--accent)]">
          &copy; {new Date().getFullYear()} Dev.Mohamed Abayazid
        </span>
        <Link
          to="/privacy-policy"
          className="text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
        >
          Privacy Policy
        </Link>
      </div>
      <ul className="flex items-center gap-2 cursor-pointer list-none text-2xl">
        <li>
          <a
            href="https://www.linkedin.com/in/mohamed-abayazid-730b91357/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="block bg-[var(--bg-card)] border-2 border-[var(--border-default)] p-1 rounded-lg shadow-md hover:scale-110 transition-transform"
          >
            <FaLinkedin className="text-[#0A66C2] text-sm rounded-lg" />
          </a>
        </li>
        <li>
          <a
            href="https://github.com/devmohamedaba"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="block bg-[var(--bg-card)] border-2 border-[var(--border-default)] p-1 rounded-lg shadow-md hover:scale-110 transition-transform"
          >
            <FaGithubSquare className="text-white text-sm rounded-lg" />
          </a>
        </li>
      </ul>
    </footer>
  );
}
