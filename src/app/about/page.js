import Link from "next/link";

const principles = [
  ["fa-bullseye", "Our Mission", "To empower businesses through creative technology, innovative solutions, and meaningful digital experiences that make a difference."],
  ["fa-eye", "Our Vision", "To become a trusted digital partner known for creativity, excellence, and transforming ideas into impactful solutions."],
  ["fa-gem", "Our Values", "Innovation, integrity, collaboration, and quality are at the heart of every project we undertake."],
];

export const metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-label"><span className="dot" /> DIGITAL AGENCY FOR MODERN BUSINESSES</div>
          <h1>Building Digital<br /><span>Experiences</span><br />That Inspire.</h1>
          <p>
            We are Aevora Interactive, a creative technology company
            transforming bold ideas into powerful digital solutions. We combine
            innovation, strategy, and technology to help businesses grow in the
            digital world.
          </p>
          <div className="hero-buttons">
            <a href="#about" className="primary-btn">Discover Our Story <i className="fa-solid fa-arrow-right" /></a>
            <a href="#team" className="secondary-btn">Meet Our Team</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="glow" />
          <div className="visual-card">
            <div className="visual-top"><span className="dot purple" /><span className="dot white" /><span className="dot black" /><span className="visual-label">AEVORA / DIGITAL</span></div>
            <div className="visual-center"><div className="big-a">A</div><h3>Think Beyond.</h3><p>Create What&apos;s Next.</p></div>
            <div className="visual-bottom"><span>CREATIVE</span><span>INNOVATIVE</span><span>INTERACTIVE</span></div>
          </div>
          <div className="floating-card"><i className="fa-solid fa-bolt" /><div><h4>Innovation First</h4><p>Ideas into reality</p></div></div>
        </div>
      </section>

      <section className="stats">
        <div className="stat-box"><h2>01<span>+</span></h2><p>Creative Mindset</p></div>
        <div className="stat-box"><h2>100<span>%</span></h2><p>Commitment</p></div>
        <div className="stat-box"><h2>24<span>/7</span></h2><p>Innovation</p></div>
        <div className="stat-box"><h2>∞</h2><p>Possibilities</p></div>
      </section>

      <section className="about-section" id="about">
        <div className="section-label">ABOUT AEVORA</div>
        <div className="about-grid">
          <div className="about-left"><h2>We Turn Vision<br />Into <span>Digital Reality.</span></h2></div>
          <div className="about-right">
            <p>Aevora Interactive is a modern software house dedicated to creating innovative digital experiences. We believe technology should not only solve problems but also inspire people.</p>
            <p>From web development and app solutions to branding and digital experiences, we help businesses establish a strong presence in the digital landscape.</p>
            <Link href="/services" className="text-link">Explore Our Expertise <i className="fa-solid fa-arrow-right" /></Link>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="section-heading"><div className="section-label">OUR PURPOSE</div><h2>Driven By <span>Purpose.</span></h2><p>Our values shape everything we create.</p></div>
        <div className="mission-grid">
          {principles.map(([icon, title, copy], index) => (
            <article className={`mission-card${index === 1 ? " featured" : ""}`} key={title}>
              <div className="card-icon"><i className={`fa-solid ${icon}`} /></div><h3>{title}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading"><div className="section-label">WHAT WE DO</div><h2>Our Digital <span>Expertise.</span></h2><p>We build solutions that move businesses forward.</p></div>
        <div className="services-grid">
          {[
            ["fa-code", "Web Development", "Modern, responsive, and high-performance websites."],
            ["fa-mobile-screen", "App Development", "Smart digital applications built for modern users."],
            ["fa-pen-nib", "UI/UX Design", "Beautiful and intuitive experiences with purpose."],
            ["fa-lightbulb", "Digital Solutions", "Creative strategies to solve business challenges."],
          ].map(([icon, title, copy]) => (
            <article className="service-card" key={title}><i className={`fa-solid ${icon}`} /><h3>{title}</h3><p>{copy}</p><Link href="/services">Learn More <i className="fa-solid fa-arrow-right" /></Link></article>
          ))}
        </div>
      </section>

      <section className="team-section" id="team">
        <div className="section-heading"><div className="section-label">OUR PEOPLE</div><h2>Meet The <span>Minds Behind.</span></h2><p>A team driven by creativity and a passion for technology.</p></div>
        <div className="team-grid">
          {[
            ["fa-user", "Leadership Team", "Strategic Direction & Management"],
            ["fa-laptop-code", "Development Team", "Engineering & Technology"],
            ["fa-palette", "Creative Team", "Design & Digital Experiences"],
          ].map(([icon, title, copy]) => (
            <article className="team-card" key={title}><div className="team-image"><i className={`fa-solid ${icon}`} /></div><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
      </section>

      <section className="why-section">
        <div className="why-content">
          <div className="section-label">WHY AEVORA</div>
          <h2>More Than Technology.<br /><span>A Digital Partner.</span></h2>
          <p>We focus on understanding your goals and building digital solutions that align with your vision.</p>
          <div className="why-list">
            <div><i className="fa-solid fa-circle-check" /> Creative &amp; Modern Approach</div>
            <div><i className="fa-solid fa-circle-check" /> User-Focused Solutions</div>
            <div><i className="fa-solid fa-circle-check" /> Quality-Driven Development</div>
            <div><i className="fa-solid fa-circle-check" /> Collaborative Process</div>
          </div>
        </div>
        <div className="why-visual"><div className="why-circle"><div className="why-inner"><span>A</span><h3>AEVORA</h3><p>INTERACTIVE</p></div></div></div>
      </section>

      <section className="cta-section" id="contact">
        <div className="cta-content">
          <div className="section-label">LET&apos;S CREATE SOMETHING</div>
          <h2>Have An Idea?<br /><span>Let&apos;s Build It.</span></h2>
          <p>Let&apos;s turn your vision into an extraordinary digital experience.</p>
          <Link href="/contact" className="primary-btn">Start A Conversation <i className="fa-solid fa-arrow-right" /></Link>
        </div>
      </section>
    </main>
  );
}
