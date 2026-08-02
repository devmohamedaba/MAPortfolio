import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { FaLinkedin, FaGithubSquare, FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";

const Links = [
  { title: "Home", type: "route", href: "/" },
  { title: "About", type: "anchor", href: "#about" },
  { title: "Skills", type: "anchor", href: "#skills" },
  { title: "Certifications", type: "anchor", href: "#certifications" },
  { title: "Projects", type: "route", href: "/projects" },
  { title: "Services", type: "anchor", href: "#services" },
  { title: "Blog", type: "route", href: "/blog" },
  { title: "Contact", type: "anchor", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[var(--bg-page)]/95 backdrop-blur-md border-[var(--border-default)] shadow-[0_2px_20px_rgba(0,0,0,0.3)]"
          : "bg-[var(--bg-page)] border-[var(--border-default)]"
      }`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 items-center px-4 sm:px-6 py-3">
        <div className="flex items-center justify-self-start">
          <Logo
            variant="full"
            className="hidden sm:block h-12 md:h-14 w-auto text-[var(--accent)]"
          />
          <Logo
            variant="compact"
            className="sm:hidden h-10 w-auto text-[var(--accent)]"
          />
        </div>

        <ul className="hidden md:flex list-none items-center gap-8 text-sm font-semibold justify-self-center">
          {Links.map((link) => {
            const isActive =
              link.type === "route" && location.pathname === link.href;
            return (
              <li key={link.href}>
                {link.type === "route" ? (
                  <Link
                    to={link.href}
                    className={`relative py-1 transition-colors duration-200 after:content-[''] after:absolute after:h-[2px] after:bg-[var(--accent)] after:left-0 after:-bottom-1 after:transition-all after:duration-300 ${
                      isActive
                        ? "text-[var(--accent)] after:w-full"
                        : "text-[var(--text-primary)] after:w-0 hover:text-[var(--accent)] hover:after:w-full"
                    }`}
                  >
                    {link.title}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    className="relative py-1 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-200 after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-[var(--accent)] after:left-0 after:-bottom-1 hover:after:w-full after:transition-all after:duration-300"
                  >
                    {link.title}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-4 justify-self-end">
          <a
            href="https://github.com/devmohamedaba"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-200 text-lg"
          >
            <FaGithubSquare />
          </a>
          <a
            href="https://www.linkedin.com/in/mohamed-abayazid-730b91357/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[#0A66C2] hover:text-[var(--accent)] transition-colors duration-200 text-lg"
          >
            <FaLinkedin />
          </a>
          <ThemeToggle />
        </div>

        <div className="md:hidden flex items-center gap-3 justify-self-end">
          <ThemeToggle />
          <button
            className="text-[var(--accent)] text-2xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-20 flex items-center justify-center md:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setIsOpen(false)}
          />

          <ul className="relative w-[85%] max-w-sm bg-[var(--bg-card)] backdrop-blur-lg text-[var(--text-primary)] border border-[var(--border-default)] rounded-2xl p-6 flex flex-col shadow-2xl">
            {Links.map((link, index) => (
              <li key={link.href} className="w-full">
                {link.type === "route" ? (
                  <Link
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center w-full py-4 px-4 text-[var(--accent)] font-semibold rounded-xl transition-all duration-200 hover:bg-[var(--accent)]/10 active:scale-95"
                  >
                    {link.title}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center w-full py-4 px-4 text-[var(--accent)] font-semibold rounded-xl transition-all duration-200 hover:bg-[var(--accent)]/10 active:scale-95"
                  >
                    {link.title}
                  </a>
                )}

                {index !== Links.length - 1 && (
                  <div className="h-px bg-[var(--border-default)] my-2" />
                )}
              </li>
            ))}

            <li className="w-full flex justify-center gap-6 pt-4 mt-2 border-t border-[var(--border-default)]">
              <a
                href="https://github.com/devmohamedaba"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[var(--text-primary)] hover:text-[var(--accent)] text-xl transition-colors"
              >
                <FaGithubSquare />
              </a>
              <a
                href="https://www.linkedin.com/in/mohamed-abayazid-730b91357/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[#0A66C2] hover:text-[var(--accent)] text-xl transition-colors"
              >
                <FaLinkedin />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
