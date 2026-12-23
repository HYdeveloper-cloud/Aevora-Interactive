import Link from "next/link";
import Image from "next/image";

const services = [
  {
    icon: "fa-pen-ruler",
    title: "UI/UX & Graphic Design",
    copy: "We design websites, apps and brand visuals that look modern and feel easy to use.",
  },
  {
    icon: "fa-code",
    title: "Web Design & Development",
    copy: "We build fast, responsive websites that explain your business and help you grow.",
  },
  {
    icon: "fa-mobile-screen-button",
    title: "Web & Mobile App Development",
    copy: "We turn your app idea into a working product for iOS, Android and the web.",
  },
  {
    icon: "fa-chart-line",
    title: "SEO & Digital Marketing",
    copy: "We help people find your website through SEO, social media and digital marketing.",
  },
  {
    icon: "fa-lightbulb",
    title: "Consulting & Client Growth",
    copy: "We help you plan your idea, pricing, strategy and business growth.",
  },
  {
    icon: "fa-brain",
    title: "AI Solutions",
    copy: "Practical AI solutions that automate business tasks and save valuable time.",
  },
];

const projects = [
  ["Mobile App", "WanderAI", "AI-powered mobile travel application", "photo-1551650975-87deedd944c3"],
  ["Dashboard", "Nexoea Cloud", "Modern SaaS landing page & dashboard", "photo-1460925895917-afdab827c52f"],
  ["Brand Identity", "Nexevo Tech", "Complete brand identity & design system", "photo-1559028012-481c04fa702d"],
  ["Web Application", "Somnia Wellness", "Health tracking app with modern UI", "photo-1516321318423-f06f85e504b3"],
];

const articles = [
  ["DEVELOPMENT", "Shopify vs WooCommerce vs Custom: Which Store Platform Fits You?", "Discover the right platform for your business goals.", "photo-1460925895917-afdab827c52f"],
  ["WEB DESIGN", "Custom Website or Website Builder: Which One Fits Your Business?", "Learn which website solution is best for your needs.", "photo-1498050108023-c5249f4df085"],
  ["MARKETING", "Local SEO Services Explained: What They Include and What Works", "Improve your online visibility and reach customers.", "photo-1551288049-bebda4e38f71"],
];

const faqs = [
  ["What services does Aevora Interactive offer?", "We provide website development, mobile app development, UI/UX design, branding, AI solutions, SEO and digital marketing."],
  ["How much does a project cost?", "Project pricing depends on your requirements, features, design and overall scope. Contact us for a custom project estimate."],
  ["How long does it take to build a website?", "A typical business website may take several weeks. The exact timeline depends on project complexity."],
  ["Do you offer SEO services?", "Yes. We offer SEO strategies and optimization to improve your website's online visibility."],
];

export const metadata = {
  title: "Digital Agency",
};

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-label">
            <span className="dot" />
            DIGITAL AGENCY FOR MODERN BUSINESSES
          </div>
          <h1>
            Ideas that become{" "}
            <span className="gradient-text">digital products,</span> websites,
            mobile apps &amp; brands.
          </h1>
          <p className="hero-description">
            We take your idea from first sketch to live product, with design,
            development, marketing and growth under one roof.
          </p>
          <div className="hero-buttons">
            <Link href="/contact#contact" className="primary-btn">
              Start Your Project <i className="fa-solid fa-arrow-right" />
            </Link>
            <Link href="/projects" className="secondary-btn">
              Explore Our Work
            </Link>
          </div>
          <div className="hero-stats">
            <div><h3>9+</h3><p>Years Experience</p></div>
            <div><h3>748+</h3><p>Projects Delivered</p></div>
            <div><h3>694+</h3><p>Happy Clients</p></div>
          </div>
        </div>
        <div className="hero-bottom">
          <span>DESIGN.</span><span>BUILD.</span><span className="purple-text">GROW.</span>
        </div>
      </section>

      <section className="services section-padding" id="services">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">WHAT WE DO</span>
            <h2>We build digital <span className="gradient-text">experiences.</span></h2>
            <p>
              Aevora Interactive helps startups, growing businesses and
              founders turn ideas into products people actually use.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-number">{String(index + 1).padStart(2, "0")}</div>
                <div className="service-icon"><i className={`fa-solid ${service.icon}`} /></div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <Link href="/services">Explore Service <i className="fa-solid fa-arrow-right" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="clients section-padding">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">OUR CLIENTS</span>
            <h2>Brands we&apos;ve <span className="gradient-text">worked with.</span></h2>
          </div>
          <div className="clients-grid">
            <div className="client-logo">Wander<span>AI</span></div>
            <div className="client-logo">Somnia</div>
            <div className="client-logo">Lean<span>AI</span></div>
            <div className="client-logo">CyberGuard</div>
            <div className="client-logo">Monex</div>
            <div className="client-logo">Nexoea</div>
            <div className="client-logo">Boostly</div>
            <div className="client-logo">Nexevo</div>
          </div>
        </div>
      </section>

      <section className="projects section-padding" id="projects">
        <div className="container">
          <div className="section-heading project-heading">
            <div><span className="section-tag">OUR PORTFOLIO</span><h2>Our recent <span className="gradient-text">projects.</span></h2></div>
            <Link href="/projects" className="secondary-btn-2">View All Projects <i className="fa-solid fa-arrow-right" /></Link>
          </div>
          <div className="projects-grid">
            {projects.map(([type, name, description, photo]) => (
              <article className="project-card" key={name}>
                <div className="project-image">
                  <Image src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1000&q=80`} alt={`${name} project preview`} width={1000} height={640} unoptimized />
                  <span className="project-badge">{type}</span>
                </div>
                <div className="project-info">
                  <h3>{name}</h3><p>{description}</p>
                  <span className="project-arrow"><i className="fa-solid fa-arrow-up-right-from-square" /></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials section-padding">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">CLIENT FEEDBACK</span>
            <h2>What our clients <span className="gradient-text">say.</span></h2>
          </div>
          <div className="testimonial-grid">
            {[
              ["MV", "Marcus Vance", "Co-founder, WanderAI", "The team handled our mobile app development with a smooth design and excellent user experience. The final product exceeded our expectations."],
              ["ER", "Elena Rostova", "Head of Product, Somnia", "Aevora Interactive helped us create a clean, modern website that perfectly represents our brand. The entire process was professional."],
              ["JK", "Jason Koury", "Founder, LeanAI", "Our new digital platform looks amazing. Their team understood our requirements and delivered a great user experience."],
            ].map(([initials, name, role, quote]) => (
              <article className="testimonial-card" key={name}>
                <div className="stars">★★★★★</div><p>&quot;{quote}&quot;</p>
                <div className="client-profile"><div className="profile-avatar">{initials}</div><div><h4>{name}</h4><span>{role}</span></div></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about section-padding" id="about">
        <div className="container about-grid">
          <div className="about-content">
            <span className="section-tag">WHY AEVORA</span>
            <h2>Your vision. <span className="gradient-text">Our expertise.</span> Real results.</h2>
            <p>
              We have spent years helping founders and businesses turn
              ambitious ideas into successful digital products. What matters
              most to us is building long-term partnerships and delivering
              results you can measure.
            </p>
            <div className="about-points">
              <div><i className="fa-solid fa-circle-check" /> Trusted by growing businesses</div>
              <div><i className="fa-solid fa-circle-check" /> Design, development and marketing</div>
              <div><i className="fa-solid fa-circle-check" /> Long-term partnerships</div>
            </div>
            <Link href="/about" className="primary-btn">About Our Agency <i className="fa-solid fa-arrow-right" /></Link>
          </div>
          <div className="about-image">
            <Image src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=80" alt="Aevora Interactive team collaborating" width={1000} height={700} unoptimized />
            <div className="about-floating-card"><h3>9+</h3><p>Years of Experience</p></div>
          </div>
        </div>
      </section>

      <section className="blog section-padding" id="blog">
        <div className="container">
          <div className="section-heading project-heading">
            <div><span className="section-tag">LATEST INSIGHTS</span><h2>Ideas worth <span className="gradient-text">sharing.</span></h2></div>
            <Link href="/blog" className="secondary-btn">Visit Blog <i className="fa-solid fa-arrow-right" /></Link>
          </div>
          <div className="blog-grid">
            {articles.map(([category, title, copy, photo]) => (
              <article className="blog-card" key={title}>
                <div className="blog-image"><Image src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=800&q=80`} alt="" width={800} height={500} unoptimized /></div>
                <div className="blog-content"><span className="blog-category">{category}</span><h3>{title}</h3><p>{copy}</p><Link href="/blog">Read Article <i className="fa-solid fa-arrow-right" /></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faq section-padding">
        <div className="container faq-container">
          <div className="section-heading"><span className="section-tag">FAQ</span><h2>Frequently asked <span className="gradient-text">questions.</span></h2></div>
          {faqs.map(([question, answer]) => (
            <div className="faq-item" key={question}><details><summary>{question}</summary><p>{answer}</p></details></div>
          ))}
        </div>
      </section>

      <section className="contact-cta section-padding" id="contact">
        <div className="container cta-content">
          <span className="section-tag">LET&apos;S WORK TOGETHER</span>
          <h2>Have an idea to <span className="gradient-text">build or improve?</span></h2>
          <p>Tell us your idea, your goal and what is slowing you down. Let&apos;s create something amazing together.</p>
          <Link href="/contact" className="primary-btn">Start Your Project <i className="fa-solid fa-arrow-right" /></Link>
        </div>
      </section>
    </main>
  );
}
