"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="site-brand" href="/" onClick={closeMenu}>
          <Image
            src="/images/aevora-logo-light.jpg"
            alt="Aevora Interactive"
            width={737}
            height={223}
          />
        </Link>

        <button
          className="site-menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
        </button>

        <ul className={`site-links${menuOpen ? " is-open" : ""}`}>
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="site-actions">
          <Link className="site-book" href="/contact#contact" onClick={closeMenu}>
            Book a Call
          </Link>
          <Link className="site-cta" href="/contact#contact" onClick={closeMenu}>
            Start Your Project <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
