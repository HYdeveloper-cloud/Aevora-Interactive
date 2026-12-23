import Link from "next/link";

const offerings = [
  ["fa-brain", "AI Solutions", "Smart AI-powered solutions that automate processes, improve efficiency, and help your business work smarter.", ["AI Automation", "Chatbots", "AI Integration"]],
  ["fa-gears", "Maintenance & Support", "Reliable technical support and maintenance to keep your digital products secure, updated, and running smoothly.", ["Website Updates", "Bug Fixing", "Technical Support"]],
  ["fa-laptop-code", "Websites & Platforms", "Modern, responsive, and user-friendly websites designed to represent your brand and convert visitors into customers.", ["Web Design", "Web Development", "E-Commerce"]],
  ["fa-mobile-screen-button", "Mobile Applications", "Powerful mobile applications with smooth experiences, intuitive interfaces, and scalable functionality.", ["Android Apps", "iOS Apps", "UI/UX"]],
  ["fa-pen-nib", "Strategy & Branding", "Build a strong brand identity with strategic planning, creative design, and a clear digital direction.", ["Brand Identity", "Logo Design", "Creative Strategy"]],
  ["fa-chart-line", "Marketing & Growth", "Creative digital marketing strategies that increase visibility, attract audiences, and grow your business.", ["SEO", "Social Media", "Digital Marketing"]],
];

export const metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <main className="services-page">
      <section className="hero">
        <div className="hero-label"><span className="dot" /> DIGITAL AGENCY FOR MODERN BUSINESSES</div>
        <h1>Digital solutions<br />built for <span>growth.</span></h1>
        <p className="hero-text">We combine strategy, creativity, and technology to build digital experiences that help businesses move forward.</p>
        <a href="#services" className="main-btn">Explore Services <i className="fa-solid fa-arrow-down" /></a>
      </section>

      <section className="services" id="services">
        <div className="section-heading"><p className="tag"><span /> OUR EXPERTISE</p><h2>Everything you need.<br /><span>All in one place.</span></h2></div>
        {offerings.map(([icon, title, copy, tags], index) => (
          <article className="service-box" key={title}>
            <div className="service-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="service-content"><h3>{title}</h3><p>{copy}</p><div className="service-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            <div className="service-icon"><i className={`fa-solid ${icon}`} /></div>
          </article>
        ))}
      </section>

      <section className="cta" id="contact">
        <p className="tag"><span /> LET&apos;S WORK TOGETHER</p>
        <h2>Have a project<br />in <span>mind?</span></h2>
        <p>Let&apos;s turn your ideas into meaningful digital experiences.</p>
        <Link href="/contact" className="main-btn">Start a Project <i className="fa-solid fa-arrow-up-right-from-square" /></Link>
      </section>
    </main>
  );
}
