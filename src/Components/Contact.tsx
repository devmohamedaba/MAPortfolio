import { MdEmail } from "react-icons/md";
import {
  FaWhatsapp,
  FaLinkedin,
  FaGithubSquare,
  FaEnvelope,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      className="flex flex-col text-center items-center px-6 py-2 bg-[var(--bg-page)] text-[var(--text-primary)] w-full mb-20"
      id="contact"
    >
      <h2 className="text-[var(--accent)] text-3xl text-center font-bold mb-5">
        Tell Me About Your Next Project
      </h2>
      <p className="text-center mb-10 bg-gradient-to-r from-[var(--accent)] to-[var(--text-secondary)] bg-clip-text text-xl font-extrabold text-transparent">
        I'm excited to hear about your ideas and help bring them to life. Let's
        build something amazing together!
      </p>
      <div className="flex max-sm:flex-col flex-col-2 gap-4 w-full p-2">
        <div className="flex flex-col items-center gap-4 w-full sm:w-1/2 bg-[var(--bg-card)] rounded-md border-2 border-[var(--border-default)] p-4">
          <h3 className="mt-2 text-lg font-semibold text-[var(--accent)]">
            Contact Information
          </h3>

          <div className="flex text-left items-center gap-3 bg-[var(--bg-card)] rounded-md border-2 border-[var(--border-default)] w-full p-3 hover:border-[var(--accent)] hover:shadow-[0_0_20px_var(--accent)] transition-all duration-300">
            <MdEmail className="text-[var(--accent)] text-4xl bg-[var(--bg-card)] border-2 border-[var(--border-default)] p-1 rounded-lg" />
            <div className="text-[var(--accent)]">
              <h5 className="font-bold">Email</h5>
              <h6 className="max-sm:text-xs text-sm font-bold break-all">
                dev.mohamedabayazid@gmail.com
              </h6>
            </div>
          </div>

          <div className="flex text-left items-center gap-3 bg-[var(--bg-card)] rounded-md border-2 border-[var(--border-default)] w-full p-3 hover:border-[var(--whatsapp)] hover:shadow-[0_0_20px_var(--whatsapp)] transition-all duration-300">
            <FaWhatsapp className="text-[var(--whatsapp)] text-4xl bg-[var(--bg-card)] border-2 border-[var(--border-default)] p-1 rounded-lg" />
            <div className="text-[var(--whatsapp)]">
              <h5 className="font-bold">WhatsApp</h5>
              <h6 className="text-sm font-bold">+201023179931</h6>
            </div>
          </div>

          <div className="flex text-left items-center gap-3 bg-[var(--bg-card)] rounded-md border-2 border-[var(--border-default)] w-full p-3 hover:border-white hover:shadow-[0_0_20px_#ffffff] transition-all duration-300">
            <FaGithubSquare className="text-white text-4xl bg-[var(--bg-card)] border-2 border-[var(--border-default)] p-1 rounded-lg" />
            <div>
              <h5 className="font-bold">GitHub</h5>
              <a
                href="https://github.com/devmohamedaba"
                target="_blank"
                rel="noopener noreferrer"
              >
                <h6 className="text-sm font-bold break-all">
                  github.com/devmohamedaba
                </h6>
              </a>
            </div>
          </div>

          <div className="flex text-left items-center gap-3 bg-[var(--bg-card)] rounded-md border-2 border-[var(--border-default)] w-full p-3 hover:border-[#0A66C2] hover:shadow-[0_0_20px_#0A66C2] transition-all duration-300">
            <FaLinkedin className="text-[#0A66C2] text-4xl bg-[var(--bg-card)] border-2 border-[var(--border-default)] p-1 rounded-lg" />
            <div className="text-[#0A66C2]">
              <h5 className="font-bold">LinkedIn</h5>
              <a
                href="https://www.linkedin.com/in/mohamed-abayazid-730b91357/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <h6 className="text-sm font-bold">
                  linkedin.com/in/mohamed-abayazid
                </h6>
              </a>
            </div>
          </div>
        </div>

        <form
          className="flex flex-col text-left gap-4 w-full sm:w-1/2 bg-[var(--bg-card)] rounded-md border-2 border-[var(--border-default)] p-5"
          action="mailto:dev.mohamedabayazid@gmail.com"
          method="post"
          aria-label="Project inquiry form"
        >
          <div className="text-center mb-2">
            <h3 className="flex items-center justify-center gap-2 text-lg font-semibold text-[var(--accent)] animate-pulse">
              <FaEnvelope className="text-[var(--accent)]" />
              Let's Work Together
            </h3>

            <div className="flex justify-center mt-3">
              <div className="w-16 h-[3px] bg-[var(--accent)] rounded-full"></div>
              <div className="w-2 h-2 bg-[var(--accent)] rounded-full mx-2"></div>
              <div className="w-16 h-[3px] bg-[var(--accent)] rounded-full"></div>
            </div>
          </div>

          <div>
            <label htmlFor="contact-name" className="sr-only">
              Your Name
            </label>
            <input
              id="contact-name"
              className="pl-3 rounded-md bg-[var(--bg-card)] text-[var(--text-primary)] text-md w-full h-[50px] outline-none border-2 border-[var(--border-default)] focus:border-[var(--accent)] focus:shadow-[0_0_20px_var(--accent)] transition-all duration-300"
              type="text"
              name="name"
              placeholder="Your Name"
              autoComplete="name"
              required
              aria-required="true"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">
              Your Email
            </label>
            <input
              id="contact-email"
              className="pl-3 rounded-md bg-[var(--bg-card)] text-[var(--text-primary)] text-md w-full h-[50px] outline-none border-2 border-[var(--border-default)] focus:border-[var(--accent)] focus:shadow-[0_0_20px_var(--accent)] transition-all duration-300"
              type="email"
              name="email"
              placeholder="Your Email"
              autoComplete="email"
              required
              aria-required="true"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="sr-only">
              Describe your project
            </label>
            <textarea
              id="contact-message"
              className="pl-3 pt-3 rounded-md bg-[var(--bg-card)] text-[var(--text-primary)] text-md w-full h-[150px] outline-none border-2 border-[var(--border-default)] focus:border-[var(--accent)] focus:shadow-[0_0_20px_var(--accent)] transition-all duration-300 resize-none"
              name="message"
              placeholder="Describe your project..."
              required
              aria-required="true"
            ></textarea>
          </div>

          <p className="text-xs text-[var(--text-muted)] -mt-1">
            This opens your default email app with the message pre-filled.
          </p>

          <button className="btn-primary w-full h-[50px]" type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
