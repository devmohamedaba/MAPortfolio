import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaArrowLeft } from "react-icons/fa";

export default function PrivacyPolicy() {
  return (
    <div className="pt-24 pb-16 min-h-screen px-5">
      <Helmet>
        <title>Privacy Policy | Mohamed Abayazid</title>
        <meta
          name="description"
          content="Privacy policy for mohamedabayazid.vercel.app — what information is collected through this site and how it's used."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://mohamedabayazid.vercel.app/privacy-policy"
        />
      </Helmet>

      <div className="max-w-3xl mx-auto text-left">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[var(--accent)] text-sm font-semibold mb-8 hover:underline"
        >
          <FaArrowLeft /> Back to Home
        </Link>

        <h1 className="text-[var(--accent)] text-3xl sm:text-4xl font-bold mb-2">
          Privacy Policy
        </h1>
        <p className="text-[var(--text-muted)] text-sm mb-10">
          Last updated: August 2026
        </p>

        <div className="flex flex-col gap-8 text-[var(--text-secondary)] leading-relaxed">
          <section>
            <h2 className="text-[var(--text-primary)] text-lg font-bold mb-2">
              Overview
            </h2>
            <p>
              This is a personal portfolio site. It doesn't sell, rent, or share
              your personal information with third parties for marketing
              purposes. This page explains what information is collected when
              you use the site and why.
            </p>
          </section>

          <section>
            <h2 className="text-[var(--text-primary)] text-lg font-bold mb-2">
              Information Collected Through the Contact Form
            </h2>
            <p className="mb-3">
              The contact form on this site asks for your name, email address,
              and project message. Submitting the form opens your own email
              client with that information pre-filled — the message is sent
              directly from your device to{" "}
              <span className="text-[var(--text-primary)] font-semibold">
                dev.mohamedabayazid@gmail.com
              </span>
              . This site does not store form submissions on a server or
              database.
            </p>
            <p>
              That information is used only to respond to your inquiry and is
              not added to any mailing list or shared with third parties.
            </p>
          </section>

          <section>
            <h2 className="text-[var(--text-primary)] text-lg font-bold mb-2">
              Third-Party Links & Embedded Content
            </h2>
            <p>
              This site links out to third-party services — GitHub, LinkedIn,
              WhatsApp, and a WordPress-hosted blog. Once you click through to
              any of these, that service's own privacy policy applies, not this
              one. The blog section on this site fetches published post data
              directly from WordPress.com's public API to display article
              previews.
            </p>
          </section>

          <section>
            <h2 className="text-[var(--text-primary)] text-lg font-bold mb-2">
              Cookies & Analytics
            </h2>
            <p>
              This site uses your browser's local storage only to remember your
              dark/light theme preference — nothing is transmitted to a server.
              If analytics tools (such as Google Analytics or Vercel Analytics)
              are added in the future, this section will be updated to reflect
              that before they go live.
            </p>
          </section>

          <section>
            <h2 className="text-[var(--text-primary)] text-lg font-bold mb-2">
              Your Rights
            </h2>
            <p>
              Since no personal data is stored on this site's servers, there's
              nothing to request deletion of beyond your own email client's sent
              messages. If you have any concern about information you've shared
              via the contact form, reach out directly and it will be addressed
              promptly.
            </p>
          </section>

          <section>
            <h2 className="text-[var(--text-primary)] text-lg font-bold mb-2">
              Contact
            </h2>
            <p>
              Questions about this policy can be sent to{" "}
              <a
                href="mailto:dev.mohamedabayazid@gmail.com"
                className="text-[var(--accent)] hover:underline"
              >
                dev.mohamedabayazid@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
