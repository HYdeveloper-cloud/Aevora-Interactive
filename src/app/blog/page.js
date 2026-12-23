import Link from "next/link";

const posts = [
  ["Dec 10, 2026", "10 Essential HTML Tips for Modern Developers", "Improve your HTML skills with these 10 powerful tips and best practices.", "one"],
  ["Dec 08, 2026", "UI/UX Design Trends in 2026", "Discover the latest UI/UX design trends that are shaping the future.", "two"],
  ["Dec 05, 2026", "JavaScript Made Easy: Beginner to Pro", "A simple guide to mastering JavaScript step by step.", "three"],
  ["Dec 03, 2026", "Boost Your Website Speed", "Learn the best ways to make your website faster and improve performance.", "four"],
  ["Nov 30, 2026", "Responsive Web Design Best Practices", "Create stunning websites that work perfectly on all devices.", "five"],
  ["Nov 28, 2026", "The Future of Web Development", "Explore what's next in the world of web development.", "six"],
];

function BlogArtwork({ image }) {
  if (image === "one") return <><div className="code-laptop"><div className="code-screen"><i className="fa-solid fa-code" /></div><div className="code-base" /></div><div className="code-badge"><i className="fa-solid fa-code" /></div></>;
  if (image === "two") return <div className="design-board"><div className="design-panel panel-one"><i className="fa-solid fa-palette" /></div><div className="design-panel panel-two"><i className="fa-solid fa-image" /></div><div className="design-panel panel-three"><i className="fa-solid fa-sliders" /></div></div>;
  if (image === "three") return <div className="js-platform"><div className="js-cube">JS</div><div className="js-base" /></div>;
  if (image === "four") return <><div className="rocket-art"><i className="fa-solid fa-rocket" /></div><div className="rocket-cloud cloud-one" /><div className="rocket-cloud cloud-two" /><div className="rocket-cloud cloud-three" /></>;
  if (image === "five") return <div className="responsive-devices"><div className="device-tablet"><span>A</span></div><div className="device-monitor"><span>A</span></div><div className="device-mobile"><span>A</span></div></div>;
  return <div className="growth-chart"><div className="chart-bar bar-one" /><div className="chart-bar bar-two" /><div className="chart-bar bar-three" /><div className="chart-bar bar-four" /><div className="chart-bar bar-five" /><div className="chart-arrow"><i className="fa-solid fa-arrow-trend-up" /></div></div>;
}

export const metadata = {
  title: "Blog",
};

export default function BlogPage() {
  return (
    <main className="blog-page">
      <section className="blog-section">
        <div className="blog-hero">
          <div className="hero-content">
            <span className="section-tag"><span className="tag-dot" /> OUR BLOG</span>
            <h1>Insights. Ideas.<br /><span>Innovation.</span></h1>
            <p>Explore our latest articles, tips and insights on web development,<br />design and technology.</p>
            <div className="hero-line" />
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-purple-circle" /><div className="code-floating"><i className="fa-solid fa-code" /></div>
            <div className="hero-laptop"><div className="laptop-screen"><div className="screen-logo">A</div></div><div className="laptop-base" /></div>
            <div className="hero-code-card"><span /><span /><span /></div>
            <div className="hero-pen"><i className="fa-solid fa-pen" /></div>
            <div className="hero-image-icon"><i className="fa-regular fa-image" /></div>
          </div>
        </div>

        <div className="blog-grid">
          {posts.map(([date, title, copy, image]) => (
            <article className="blog-card" key={title}>
              <div className={`blog-image image-${image}`}>
                <span className="blog-date"><i className="fa-regular fa-calendar-days" /> {date}</span>
                <BlogArtwork image={image} />
              </div>
              <div className="blog-details">
                <h2>{title}</h2><p>{copy}</p>
                <Link href="/blog">{/* Links to the blog index until article pages exist. */}Read More <i className="fa-solid fa-arrow-right" /></Link>
              </div>
            </article>
          ))}
        </div>

        <section className="newsletter">
          <div className="newsletter-brand"><div className="newsletter-logo"><span>A</span></div><div className="newsletter-brand-name"><h2>Aevora</h2><span>Interactive</span></div></div>
          <div className="newsletter-divider" />
          <div className="newsletter-content"><h2>Stay Updated with Aevora Interactive</h2><p>Subscribe to our newsletter for the latest updates and insights.</p></div>
          <form className="newsletter-form">
            <div className="newsletter-input"><i className="fa-regular fa-envelope" /><input type="email" placeholder="Enter your email" aria-label="Email address" required /><button type="submit">Subscribe</button></div>
          </form>
        </section>
      </section>
    </main>
  );
}
