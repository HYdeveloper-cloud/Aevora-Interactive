import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <Link href="/" aria-label="Aevora Interactive home">
            <Image
              src="/images/aevora-logo-dark.jpg"
              alt="Aevora Interactive"
              width={828}
              height={465}
            />
          </Link>
          <p>
            Design, development and growth for startups and businesses — from
            first sketch to live product.
          </p>
          <div className="site-socials" aria-label="Social media">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <i className="fa-brands fa-instagram" />
            </a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in" />
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f" />
            </a>
          </div>
        </div>

        <div className="site-footer-column">
          <h2>Company</h2>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="site-footer-column">
          <h2>Services</h2>
          <Link href="/services">Web Development</Link>
          <Link href="/services">Mobile Applications</Link>
          <Link href="/services">UI/UX Design</Link>
          <Link href="/services">SEO &amp; Marketing</Link>
          <Link href="/services">AI Solutions</Link>
        </div>

        <div className="site-footer-column">
          <h2>Contact</h2>
          <a href="mailto:AevoraInteractiveAI@gmail.com">
            AevoraInteractiveAI@gmail.com
          </a>
          <Link href="/contact#contact">Karachi, Pakistan</Link>
          <p>Mon–Fri, 9:00–18:00</p>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>© 2026 Aevora Interactive. All rights reserved.</span>
        <div>
          <Link href="/contact">Privacy Policy</Link>
          <Link href="/contact">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
