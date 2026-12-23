export const metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-section" id="contact">
        <div className="hero">
          <div className="hero-content">
            <span className="section-tag"><span className="tag-dot" /> GET IN TOUCH</span>
            <h1>Let&apos;s Build Something<br /><span>Extraordinary.</span></h1>
            <p>Have a project in mind? We&apos;d love to hear from you.<br />Let&apos;s discuss your ideas and turn them into something remarkable.</p>
            <div className="hero-line" />
          </div>
          <div className="hero-illustration" aria-hidden="true">
            <div className="purple-circle" /><div className="email-symbol"><i className="fa-solid fa-envelope" /></div>
            <div className="at-symbol">@</div><div className="paper-plane"><i className="fa-solid fa-paper-plane" /></div>
            <div className="message-symbol"><i className="fa-solid fa-ellipsis" /></div>
          </div>
        </div>

        <div className="contact-content">
          <section className="contact-info">
            <div className="brand-logo">
              <div className="brand-icon"><span>A</span></div>
              <div className="brand-name"><h2>Aevora</h2><span>Interactive</span></div>
            </div>
            <div className="brand-divider" />
            <div className="info-heading"><h2>Contact Information</h2><p>Reach out to us through any of the following channels.</p></div>
            <a className="info-card" href="mailto:AevoraInteractiveAI@gmail.com">
              <div className="info-icon"><i className="fa-solid fa-envelope" /></div><div><h3>Email Us</h3><p>AevoraInteractiveAI@gmail.com</p></div>
            </a>
            <div className="info-card">
              <div className="info-icon"><i className="fa-solid fa-phone" /></div><div><h3>Call Us</h3><p>+92 XXX XXXXXXX</p></div>
            </div>
            <div className="info-card">
              <div className="info-icon"><i className="fa-solid fa-location-dot" /></div><div><h3>Our Location</h3><p>Karachi, Pakistan</p></div>
            </div>
            <div className="social-area">
              <h3>Follow Our Journey</h3>
              <div className="social-links">
                <a href="https://www.linkedin.com/" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a>
                <a href="https://www.instagram.com/" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
                <a href="https://www.facebook.com/" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
                <a href="https://github.com/" aria-label="GitHub"><i className="fa-brands fa-github" /></a>
              </div>
            </div>
          </section>

          <section className="contact-form-box">
            <div className="form-heading"><h2>Send Us a Message</h2><p>Fill out the form below and we&apos;ll get back to you.</p></div>
            <form>
              <div className="form-row">
                <div className="form-group"><label htmlFor="name">Full Name</label><div className="input-box"><i className="fa-regular fa-user" /><input type="text" id="name" name="name" placeholder="Enter your full name" autoComplete="name" required /></div></div>
                <div className="form-group"><label htmlFor="email">Email Address</label><div className="input-box"><i className="fa-regular fa-envelope" /><input type="email" id="email" name="email" placeholder="Enter your email" autoComplete="email" required /></div></div>
              </div>
              <div className="form-group"><label htmlFor="subject">Subject</label><div className="input-box"><i className="fa-regular fa-comment-dots" /><input type="text" id="subject" name="subject" placeholder="What is your project about?" required /></div></div>
              <div className="form-group"><label htmlFor="service">Service Interested In</label><div className="input-box"><i className="fa-solid fa-grip" /><select id="service" name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Web Development</option><option>App Development</option><option>UI/UX Design</option><option>Software Development</option><option>Digital Solutions</option><option>Other</option></select><i className="fa-solid fa-chevron-down dropdown-icon" /></div></div>
              <div className="form-group"><label htmlFor="message">Your Message</label><div className="input-box textarea-box"><i className="fa-solid fa-pen" /><textarea id="message" name="message" rows="4" placeholder="Tell us about your project..." required /></div></div>
              <button type="submit" className="submit-btn">Send Message <i className="fa-solid fa-arrow-right" /></button>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}
