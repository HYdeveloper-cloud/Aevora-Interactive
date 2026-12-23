"use client";

import { useState } from "react";

const projects = [
  {
    category: "web",
    type: "WEB DESIGN",
    number: "01 / WEBSITE",
    title: "TechNova Website",
    description: "A bold, responsive digital home for a technology brand.",
    artwork: "technova",
  },
  {
    category: "app",
    type: "APP DEVELOPMENT",
    number: "02 / MOBILE",
    title: "FitCentrale App",
    description: "A motivating fitness experience built around progress.",
    artwork: "fitness",
  },
  {
    category: "uiux",
    type: "UI/UX DESIGN",
    number: "03 / INTERFACE",
    title: "Dashboard UI",
    description: "A data-rich interface made simple and intuitive.",
    artwork: "dashboard",
  },
  {
    category: "web",
    type: "WEB DESIGN",
    number: "04 / E-COMMERCE",
    title: "The Book House",
    description: "A premium bookstore concept with a warm editorial feel.",
    artwork: "books",
  },
  {
    category: "software",
    type: "SOFTWARE",
    number: "05 / INTELLIGENCE",
    title: "AI Assistant",
    description: "A smart assistant interface for everyday workflows.",
    artwork: "ai",
  },
  {
    category: "app",
    type: "APP DEVELOPMENT",
    number: "06 / MOBILE",
    title: "Aurora Mobile App",
    description: "A refined mobile concept with a luminous visual identity.",
    artwork: "aurora",
  },
];

const filters = [
  ["all", "All Projects"],
  ["web", "Web Design"],
  ["app", "App Development"],
  ["software", "Software"],
  ["uiux", "UI/UX Design"],
];

function ProjectArtwork({ type }) {
  if (type === "technova") {
    return (
      <div className="preview-browser technova-browser">
        <div className="browser-bar"><span /><span /><span /><b>technova.digital</b></div>
        <div className="technova-content">
          <small>INNOVATION STARTS HERE</small>
          <h3>Technology<br /><em>for tomorrow.</em></h3>
          <div className="mini-button">Discover <i className="fa-solid fa-arrow-right" /></div>
          <div className="planet" /><div className="planet-ring" />
        </div>
      </div>
    );
  }

  if (type === "fitness") {
    return (
      <div className="fitness-phone">
        <div className="phone-notch" />
        <div className="fitness-top"><i className="fa-solid fa-bars" /><span>FITCENTRALE</span><i className="fa-regular fa-bell" /></div>
        <small>YOUR DAILY GOAL</small><h3>Stronger<br />every day.</h3>
        <div className="fitness-ring"><i className="fa-solid fa-dumbbell" /><span>72%</span></div>
        <div className="fitness-stats"><span>WORKOUT<b>35 min</b></span><span>CALORIES<b>420</b></span></div>
      </div>
    );
  }

  if (type === "dashboard") {
    return (
      <div className="dash-window">
        <aside className="dash-nav">
          <b>A.</b><i className="fa-solid fa-house" /><i className="fa-solid fa-chart-line" />
          <i className="fa-solid fa-folder" /><i className="fa-solid fa-gear" />
        </aside>
        <div className="dash-content">
          <div className="dash-title"><span><small>OVERVIEW</small><b>Dashboard</b></span><i className="fa-regular fa-user" /></div>
          <div className="dash-metrics">
            {[["Revenue", "$24.8k", "+12.8%"], ["Users", "8,492", "+8.2%"], ["Growth", "64.5%", "+4.6%"]].map(([label, amount, growth]) => (
              <div key={label}><small>{label}</small><b>{amount}</b><i>{growth}</i></div>
            ))}
          </div>
          <div className="dash-chart">
            <div className="chart-head"><b>Performance</b><small>Last 7 days</small></div>
            <div className="chart-bars">
              {["35%", "54%", "42%", "72%", "58%", "88%", "67%"].map((bar, index) => (
                <i style={{ "--bar": bar }} key={`${bar}-${index}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "books") {
    return (
      <div className="book-stage">
        <div className="book book-left"><small>THE</small><b>BOOK<br />HOUSE</b><i>Stories to stay with you</i></div>
        <div className="book book-center"><small>YOUR NEXT</small><b>STORY</b><i>Volume 01</i></div>
        <div className="book book-right"><small>READ</small><b>MORE.</b><i>Discover new worlds</i></div>
        <div className="book-light" />
      </div>
    );
  }

  if (type === "ai") {
    return (
      <>
        <div className="ai-core">
          <div className="ai-ring ring-a" /><div className="ai-ring ring-b" /><div className="ai-ring ring-c" />
          <div className="ai-brain"><i className="fa-solid fa-brain" /></div>
          <span className="ai-node node-a" /><span className="ai-node node-b" /><span className="ai-node node-c" />
        </div>
        <div className="ai-label"><span className="live-dot" /> AI ASSISTANT<small>READY TO HELP</small></div>
      </>
    );
  }

  return (
    <div className="aurora-phone">
      <div className="aurora-notch" />
      <div className="aurora-app">
        <div className="aurora-star"><i className="fa-solid fa-star" /></div>
        <small>WELCOME TO</small><h3>AURORA</h3><p>Your world.<br />Your experience.</p>
        <div className="aurora-app-button">GET STARTED <i className="fa-solid fa-arrow-right" /></div>
        <div className="aurora-sun" />
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const visibleProjects = projects.filter(
    (project) => filter === "all" || project.category === filter,
  );

  return (
    <main className="projects-page">
      <div className="page-noise" aria-hidden="true" />
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow reveal-on-load"><span className="eyebrow-icon"><i className="fa-solid fa-layer-group" /></span> OUR PORTFOLIO <span className="eyebrow-line" /></div>
          <h1 className="hero-title reveal-on-load">Ideas become<br /><span>digital impact.</span></h1>
          <p className="hero-description reveal-on-load">Explore our selected work — thoughtful design, powerful technology, and digital experiences built to move businesses forward.</p>
          <div className="hero-actions reveal-on-load">
            <a className="button button-primary" href="#work">Explore Projects <i className="fa-solid fa-arrow-down" /></a>
            <span className="hero-note"><span className="status-dot" />Design · Development · Innovation</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-grid" /><div className="ambient ambient-one" /><div className="ambient ambient-two" />
          <div className="orbit orbit-large" /><div className="orbit orbit-small" />
          <div className="floating-chip chip-code"><i className="fa-solid fa-code" /><span>Clean code</span></div>
          <div className="floating-chip chip-cube"><i className="fa-solid fa-cube" /></div>
          <div className="floating-chip chip-spark"><i className="fa-solid fa-wand-magic-sparkles" /></div>
          <div className="hero-device">
            <div className="device-frame">
              <div className="device-top"><span /><span /><span /><b>AEVORA.STUDIO</b></div>
              <div className="device-layout">
                <aside className="device-sidebar"><i className="fa-solid fa-grip" /><i className="fa-solid fa-house" /><i className="fa-solid fa-chart-simple" /><i className="fa-solid fa-gear" /></aside>
                <div className="device-screen">
                  <div className="screen-kicker">CREATIVE DIGITAL STUDIO</div>
                  <div className="screen-heading">Build what<br /><span>comes next.</span></div>
                  <div className="screen-copy" /><div className="screen-copy short" />
                  <div className="screen-tiles"><span /><span /><span /></div>
                  <div className="screen-progress"><span /></div>
                </div>
              </div>
            </div>
            <div className="device-base" />
          </div>
          <div className="hero-visual-caption"><span className="caption-line" /> DIGITAL EXPERIENCES, MADE DISTINCT</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-indicator"><i className="fa-solid fa-arrow-down" /></span><span className="hero-index">01 / 04</span></div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading reveal">
          <div><span className="section-kicker">SELECTED WORK</span><h2>Crafted to make<br /><span>an impression.</span></h2></div>
          <p>Every project starts with a challenge.<br />We turn it into a clear, engaging experience.</p>
        </div>

        <div className="filters reveal" aria-label="Filter projects">
          {filters.map(([value, label]) => (
            <button
              className={`filter-btn${filter === value ? " active" : ""}`}
              type="button"
              key={value}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}{value === "all" && <span>{projects.length.toString().padStart(2, "0")}</span>}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article className="project-card reveal is-visible" data-category={project.category} key={project.title}>
              <a href="/contact#contact" className={`project-visual visual-${project.artwork}`}>
                <span className="project-type">{project.type}<i className="fa-solid fa-arrow-up-right-from-square" /></span>
                <ProjectArtwork type={project.artwork} />
                <div className="visual-glint" />
                {project.artwork === "fitness" && <div className="fitness-orb" />}
                {project.artwork === "books" && <div className="visual-glint" />}
                {project.artwork === "aurora" && <div className="aurora-light" />}
              </a>
              <div className="project-meta">
                <div><span className="project-number">{project.number}</span><h3>{project.title}</h3><p>{project.description}</p></div>
                <a className="project-link" href="/contact#contact" aria-label={`Discuss ${project.title}`}><i className="fa-solid fa-arrow-up-right-from-square" /></a>
              </div>
            </article>
          ))}
        </div>

        <div className="work-footer reveal is-visible"><span>SHOWING OUR SELECTED WORK</span><span className="footer-line" /><span>01 — 06</span></div>
      </section>

      <section className="contact-cta" id="contact">
        <div className="cta-grid" aria-hidden="true" /><div className="cta-glow" />
        <div className="cta-copy reveal">
          <span className="section-kicker">HAVE AN IDEA?</span>
          <h2>Let’s make your<br /><span>next move matter.</span></h2>
          <p>Have a project in mind? We bring strategy, design, and technology together to make it happen.</p>
          <a className="button button-light" href="mailto:hello@aevorainteractive.com">Start a Conversation <i className="fa-solid fa-arrow-right" /></a>
        </div>
        <div className="cta-art reveal">
          <div className="launch-ring" /><div className="launch-ring ring-two" />
          <div className="cta-rocket"><i className="fa-solid fa-rocket" /><span className="rocket-flame" /></div>
          <div className="cloud cloud-one" /><div className="cloud cloud-two" />
          <div className="cta-art-label"><span className="live-dot" /> YOUR IDEA, IN MOTION</div>
        </div>
        <div className="cta-bottom"><span>AEVORA INTERACTIVE</span><span>DESIGNING WHAT’S NEXT</span></div>
      </section>
    </main>
  );
}
