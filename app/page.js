import React from "react";
import "./globals.css";
import Image from "next/image";

export default function Home() {
  return (
    <main className="container">

      {/* HEADER */}
      <header className="header">

<Image
  src="/profile.jpeg"
  alt="Subhana Rameez"
  width={200}
  height={200}
  className="profile-img animate-fade-in"
  priority
/>


        <h1 className="animate-slide-in">Subhana Rameez</h1>

        <p className="animate-slide-in-delay">
          Junior AI Developer | AI Robotics Engineer | Full-Stack Web Developer
        </p>

        <a
          href="/Subhana_Rameez_Formatted_CV.pdf"
          download
          className="btn"
        >
          Download Resume
        </a>
      </header>

      {/* ABOUT */}
      <section className="summary">
        <h2>About Me</h2>
        <p>
          Highly motivated AI Robotics Engineer and Junior AI Developer with hands-on
          experience in AI chatbots, Agentic AI workflows, RESTful APIs, and modern web
          applications. Strong skills in FastAPI, Python, React, and AI automation.
        </p>
      </section>

      {/* EXPERIENCE */}
      <section>
        <h2>Experience</h2>
        <div className="card">
          <h3>Junior AI Developer / Web Developer (2024 – Present)</h3>
          <ul>
            <li>Developed AI chatbots with memory using OpenAI API</li>
            <li>Built RESTful APIs using FastAPI</li>
            <li>Developed React & Next.js applications</li>
            <li>Implemented Agentic AI automation workflows</li>
            <li>Used Git & GitHub for version control</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section>
        <h2>Projects</h2>
        <div className="grid">
          <div className="card">AI Chatbot with Memory</div>
          <div className="card">Agentic AI Automation</div>
          <div className="card">FastAPI RESTful APIs</div>
          <div className="card">React & Next.js Applications</div>
            <div className="card">Frontend and Backend Project</div>
              <div className="card">Python Projects</div>
        </div>
      </section>

      {/* SKILLS */}
      <section>
        <h2>Skills</h2>
        <div className="grid">
          <div className="card">Python</div>
          <div className="card">FastAPI</div>
          <div className="card">REST APIs</div>
          <div className="card">OpenAI API</div>
          <div className="card">HTML / CSS / JavaScript</div>
          <div className="card">React / Next.js</div>
          <div className="card">Git & GitHub</div>
        </div>
      </section>

      {/* EDUCATION */}
      <section>
        <h2>Education</h2>
        <ul>
          <li>BS Computer Science — Completed</li>
          <li>AI Robotics Engineering — Ongoing</li>
          <li>DAE — 2013</li>
        </ul>
      </section>

      {/* CONTACT */}
      <section className="contact">
        <h2>Contact</h2>
        <p>📍 Gulbahar, Karachi</p>
        <p>
          📧{" "}
          <a href="mailto:subhana.zaki123@gmail.com">
            subhana.zaki123@gmail.com
          </a>
        </p>
        <p>
          🔗{" "}
          <a
            href="https://github.com/subhana123"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{" "}
          |{" "}
          <a
            href="https://linkedin.com/in/subhana-zaki-54b76a278"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </p>
      </section>

      <footer>© 2026 Subhana Rameez</footer>

    </main>
  );
}
