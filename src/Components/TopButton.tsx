import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

export default function TopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="btn-icon fixed bottom-6 right-6 z-40 w-11 h-11 bg-[var(--accent)] text-[var(--bg-page)] shadow-lg hover:shadow-[0_0_35px_var(--accent)] animate-bounce"
    >
      <FaArrowUp className="text-lg" />
    </button>
  );
}
