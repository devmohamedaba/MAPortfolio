import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import SEOMarquee from "./Components/SEOMarquee";
import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Certifications from "./Components/Certifications";
import HowIWork from "./Components/HowIWork";
// import Testimonials from "./Components/Testimonials";
import Projects from "./Components/Projects";
import Services from "./Components/Services";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import TopButton from "./Components/TopButton";
import WhatsAppButton from "./Components/WhatsAppButton";

import BlogPosts from "./Components/BlogPosts";
import CaseStudyLahazat from "./Components/CaseStudyLahazat";
import PrivacyPolicy from "./Components/PrivacyPolicy";
import ProjectsPage from "./Components/ProjectsPage";
import ServicePage from "./Components/ServicePage";

function HomePage() {
  return (
    <div className="pt-20 sm:pt-24">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://mohamedabayazid.vercel.app/",
              },
            ],
          })}
        </script>
      </Helmet>
      <Hero />
      <About />
      <SEOMarquee />
      <Skills />
      <Experience />
      <Certifications />
      <Projects />
      <Services />
      <HowIWork />
      {/* <Testimonials /> */}
      <Contact />
    </div>
  );
}

function BlogPage() {
  return (
    <div className="pt-24 min-h-screen">
      <BlogPosts />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="pt-32 min-h-screen flex flex-col items-center justify-center text-center px-5">
      <h1 className="text-[var(--accent)] text-6xl font-bold mb-4">404</h1>
      <p className="text-[var(--text-secondary)] text-lg mb-8">
        Oops, this page doesn't exist.
      </p>
      <a href="/" className="btn-primary no-underline">
        Back to Home
      </a>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-[var(--bg-page)] min-h-screen text-[var(--text-primary)]">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route
            path="/case-study/lahazat-moments"
            element={<CaseStudyLahazat />}
          />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <Footer />
        <TopButton />
        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
}
