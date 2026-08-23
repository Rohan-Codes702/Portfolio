import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { href: "#home", label: "Home" },
  { href: "#universe", label: "Universe" },
  { href: "#journey", label: "Journey" },
  { href: "#skills", label: "Skills" },
  { href: "#lab", label: "Lab" },
  { href: "#career", label: "Career" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const scroll = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (scroll / total) * 100 : 0);

      // Hide on scroll down, show on scroll up
      if (scroll > 200 && scroll > lastScroll.current + 10) {
        setHidden(true);
      } else if (scroll < lastScroll.current - 10) {
        setHidden(false);
      }
      lastScroll.current = scroll;

      // Active section
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((s) => {
        const top = s.offsetTop - 160;
        if (scroll >= top) current = s.id;
      });
      if (current) setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    document.body.style.overflow = "";
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? "hidden" : "";
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Floating Navbar */}
      <nav
        className="navbar"
        style={{
          transform: `translateX(-50%) translateY(${hidden ? "-100px" : "0"})`,
          opacity: hidden ? 0 : 1,
          transition: "transform 0.4s cubic-bezier(0.23,1,0.32,1), opacity 0.4s",
        }}
        aria-label="Main navigation"
      >
        <span className="navbar-logo">RM</span>

        <ul className="navbar-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={active === item.href.slice(1) ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="navbar-cta"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#contact");
          }}
        >
          Let's Talk
        </a>

        <button
          className={`hamburger${menuOpen ? " open" : ""}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu${menuOpen ? " open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(item.href);
            }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}
