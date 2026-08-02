import { useState, useEffect } from "react";
import { HiShieldCheck } from "react-icons/hi";
import { FaWhatsapp, FaDownload } from "react-icons/fa";

const sentences = [
  "Hi, I'm Mohamed — Front-End Developer & SEO Specialist",
  "I build fast, responsive, and SEO-optimized websites that rank and perform.",
  "I design modern UI experiences focused on user engagement and conversion.",
  "Let's grow your business with clean code and smart digital strategy.",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    const currentSentence = sentences[i];

    const timeout = setTimeout(() => {
      if (deleting) {
        setText(currentSentence.substring(0, j - 1));
        setJ(j - 1);
      } else {
        setText(currentSentence.substring(0, j + 1));
        setJ(j + 1);
      }

      if (!deleting && j === currentSentence.length) {
        setDeleting(true);
        setSpeed(80);
      }

      if (deleting && j === 0) {
        setDeleting(false);
        setI((i + 1) % sentences.length);
        setSpeed(100);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [j, deleting, i, speed]);

  return (
    <div className="relative flex flex-col justify-center items-center gap-5 p-5">
      <div className="img relative w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden transition-transform duration-300 ease-in-out">
        <img
          className="w-[115%] h-[115%] object-cover rounded-full"
          src="/Aipic.png"
          alt="Mohamed Abayazid - Front-End Developer and SEO Specialist"
          loading="eager"
          width={400}
          height={400}
        />
      </div>
      <HiShieldCheck className="check" aria-hidden="true" />

      <div className="flex items-center gap-2 text-[var(--accent)] font-bold border-2 border-[var(--accent)] rounded-xl p-2 sm:p-3 text-sm sm:text-base">
        <div className="relative w-2 h-2 bg-[var(--accent)] rounded-full">
          <span className="absolute inline-flex inset-0 rounded-full bg-[var(--accent)] opacity-75 animate-ping [animation-duration:0.9s]"></span>
        </div>
        Open To Work
      </div>

      <div className="flex items-center gap-2 text-[var(--success)] font-bold border-2 border-[var(--success)] rounded-xl p-2 sm:p-3 text-sm sm:text-base">
        <div className="relative w-2 h-2 bg-[var(--success)] rounded-full">
          <span className="absolute inline-flex inset-0 rounded-full bg-[var(--success)] opacity-75 animate-ping [animation-duration:0.9s]"></span>
        </div>
        Available For New Projects
      </div>

      <h1
        id="type"
        className="text-xl sm:text-2xl md:text-3xl h-[60px] font-bold bg-gradient-to-r from-[var(--accent)] to-[var(--text-secondary)] bg-clip-text tracking-tight text-transparent text-center px-2"
      >
        {text}
      </h1>

      <div className="w-full flex flex-col items-center">
        <p className="max-w-[800px] mx-auto text-sm sm:text-base md:text-lg leading-relaxed text-center bg-gradient-to-r from-[var(--accent)] to-[var(--text-secondary)] bg-clip-text font-semibold tracking-tight text-transparent px-3">
          Front-End Developer focused on building high-performance,
          SEO-optimized web experiences with React and modern front-end
          technologies. I combine responsive UI development with technical SEO
          expertise to create fast, scalable, and search-engine-friendly
          websites that improve both user experience and visibility.
        </p>

        <div className="flex flex-wrap justify-center m-5 gap-4">
          <a
            href="/Mohamed-Abayazid-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary no-underline"
          >
            <FaDownload className="text-lg" />
            Download My CV
          </a>

          <a
            href="https://wa.me/201023179931"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline no-underline"
          >
            <FaWhatsapp className="text-lg" />
            Let's Connect
          </a>
        </div>
      </div>
    </div>
  );
}
