import { useEffect, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";
import Logo from "./Logo";
import "./styles/Navbar.css";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-container nav-inner">
        <a
          href="#top"
          className="nav-brand"
          aria-label={`${PROFILE.displayName} — Back to top`}
          onClick={closeMenu}
        >
          <Logo size={40} className="nav-logo-mark" />
          <span className="nav-brand-text">
            <span className="nav-brand-name">{PROFILE.displayName}</span>
            <span className="nav-brand-role">Web &amp; AI Builder</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link${
                activeSection === link.href ? " is-active" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="btn btn-primary btn-sm nav-cta">
            Start a project
            <FiArrowUpRight aria-hidden="true" />
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div
          className="mobile-drawer-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
        <nav className="mobile-drawer-panel" aria-label="Mobile navigation">
          <div className="mobile-drawer-links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`mobile-nav-link${
                  activeSection === link.href ? " is-active" : ""
                }`}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span>{link.label}</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="mobile-drawer-footer">
            <a
              href="#contact"
              className="btn btn-primary mobile-drawer-cta"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              Start a project
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mobile-drawer-email"
              tabIndex={menuOpen ? 0 : -1}
            >
              {PROFILE.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
