import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// NOTE: This is a single-file React component (Tailwind + Framer Motion expected).
// To preview locally, put this into a Create React App / Vite project and ensure Tailwind + framer-motion are installed.
// For SEO/OG tags and index-level metadata, add tags to public/index.html. This file programmatically sets a few meta tags for convenience.

export default function PersonalWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "William Bai — Data Analyst & Data Engineer";

    // Basic meta tags for social sharing (also add to public/index.html for best results)
    const setMeta = (name, content, attr = "name") => {
      let el = document.querySelector(`meta[${attr}='${name}']`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta(
      "description",
      "William Bai — Data analyst and engineer. Building ML models, data pipelines, and cloud analytics."
    );
    setMeta(
      "og:title",
      "William Bai — Data Analyst & Data Engineer",
      "property"
    );
    setMeta(
      "og:description",
      "I design data pipelines, build predictive models, and deliver cloud-based analytics solutions.",
      "property"
    );
    setMeta("og:type", "website", "property");
    setMeta(
      "og:image",
      window.location.origin + "/og-image.png",
      "property"
    );

    // Enable smooth scrolling if not set by CSS
    if (!document.documentElement.style.scrollBehavior) {
      document.documentElement.style.scrollBehavior = "smooth";
    }
  }, []);

  // Helper to close mobile menu when link clicked
  const handleNavClick = (hash) => {
    setMenuOpen(false);
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-black dark:text-white transition-colors duration-300 font-sans">
      {/* NAVBAR */}
      <header className="fixed w-full z-50">
        <div className="flex items-center justify-between px-6 py-4 backdrop-blur-md bg-white/60 dark:bg-black/40 border-b border-black/5 dark:border-white/5">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold">William Bai</h1>
            <span className="hidden md:inline-block text-sm opacity-70">
              Data Analyst • Data Engineer
            </span>
          </div>

          <nav className="hidden md:flex gap-6">
            <button
              onClick={() => handleNavClick("#about")}
              className="hover:text-blue-600"
            >
              About
            </button>
            <button
              onClick={() => handleNavClick("#projects")}
              className="hover:text-blue-600"
            >
              Projects
            </button>
            <button
              onClick={() => handleNavClick("#experience")}
              className="hover:text-blue-600"
            >
              Experience
            </button>
            <button
              onClick={() => handleNavClick("#contact")}
              className="hover:text-blue-600"
            >
              Contact
            </button>
            <a
              href="/resume.pdf"
              download
              className="ml-2 px-3 py-1 rounded-md border"
            >
              Resume
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              className="px-3 py-1 rounded-md border"
              onClick={() => document.documentElement.classList.toggle("dark")}
            >
              Toggle
            </button>

            <button
              className="md:hidden p-2 rounded-md border"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open menu"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white/90 dark:bg-black/80 w-full shadow-lg">
            <div className="flex flex-col p-4 gap-3">
              <button
                onClick={() => handleNavClick("#about")}
                className="text-left"
              >
                About
              </button>
              <button
                onClick={() => handleNavClick("#projects")}
                className="text-left"
              >
                Projects
              </button>
              <button
                onClick={() => handleNavClick("#experience")}
                className="text-left"
              >
                Experience
              </button>
              <button
                onClick={() => handleNavClick("#contact")}
                className="text-left"
              >
                Contact
              </button>
              <a href="/resume.pdf" download className="text-left">
                Download Resume
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="pt-24">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden px-6 pt-8 pb-24 flex flex-col items-center text-center">
          <motion.div
            className="absolute -left-20 top-8 w-72 h-72 bg-gradient-to-tr from-blue-400 to-indigo-400 rounded-full opacity-40 blur-3xl"
            animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
          />

          <motion.div
            className="absolute right-8 bottom-0 w-80 h-80 bg-gradient-to-tr from-pink-400 to-purple-400 rounded-full opacity-30 blur-3xl"
            animate={{ y: [0, 30, 0], x: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          <motion.img
            src="/your-photo.jpg"
            alt="William Bai"
            className="w-40 h-40 rounded-full shadow-2xl object-cover border-4 border-white dark:border-gray-800 z-10"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9 }}
          />

          <motion.h1
            className="text-4xl md:text-5xl font-extrabold mt-6 z-10"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            William Bai
          </motion.h1>

          <motion.p
            className="mt-4 max-w-2xl text-base md:text-lg opacity-80 z-10"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            I design data pipelines, build predictive models, and deliver cloud-based
            analytics solutions. Skilled in Python, SQL, ML, and modern data
            engineering.
          </motion.p>

          <div className="mt-6 z-10 flex gap-4">
            <a
              href="#contact"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white"
            >
              Contact
            </a>
            <a
              href="/resume.pdf"
              download
              className="px-4 py-2 rounded-lg border"
            >
              Download Resume
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-semibold mb-4">About</h2>
          <p className="text-base opacity-85">
            Highly motivated Data Analyst/Engineer skilled in ETL, SQL, Python,
            and cloud platforms. Experienced in building scalable pipelines,
            enriching metadata, and delivering actionable business insights.
          </p>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-semibold mb-8 text-center">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              title="Churn Prediction"
              desc="XGBoost model improving accuracy by 28%"
            />
            <Card
              title="Metadata Pipeline"
              desc="Automated ETL across Oracle, SQL Server & MongoDB"
            />
            <Card
              title="Analytics Dashboard"
              desc="Tableau dashboards for customer ROI and segmentation"
            />
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-semibold mb-6">Experience</h2>
          <TimelineItem
            title="PNC Bank – Data Analyst"
            desc="Automated metadata pipelines, enriched Alation metadata."
          />
          <TimelineItem
            title="Incedo Inc. – Associate Data Analyst"
            desc="Built predictive models, automated ML pipelines."
          />
          <TimelineItem
            title="PINGPOD Inc. – Data Engineer"
            desc="Developed automated Spark/EMR pipelines, performed A/B testing."
          />
        </section>

        {/* CONTACT */}
        <section id="contact" className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
          <p className="opacity-80 mb-6">
            Email me at{" "}
            <a href="mailto:wbai0614@gmail.com" className="underline">
              wbai0614@gmail.com
            </a>
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="mailto:wbai0614@gmail.com"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white"
            >
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg border"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="text-center py-8 opacity-60 text-sm">
        © {new Date().getFullYear()} William Bai — All Rights Reserved
      </footer>
    </div>
  );
}

function Card({ title, desc }) {
  return (
    <motion.div
      className="p-6 rounded-2xl shadow-lg bg-white dark:bg-gray-900"
      whileHover={{ y: -6 }}
    >
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="opacity-80">{desc}</p>
      <div className="mt-4">
        <a className="text-sm underline" href="#">
          Case study →
        </a>
      </div>
    </motion.div>
  );
}

function TimelineItem({ title, desc }) {
  return (
    <div className="mb-6">
      <h4 className="font-semibold">{title}</h4>
      <p className="opacity-80">{desc}</p>
    </div>
  );
}

/*
Deployment & preview instructions:

1) Local preview (Vite):
   npm install
   npm run dev

2) Add SEO tags / OG image:
   - Edit public/index.html
   - Add <meta> tags
   - Create public/og-image.png

3) Deploy to Vercel:
   - Push repo to GitHub
   - Import into Vercel
*/
