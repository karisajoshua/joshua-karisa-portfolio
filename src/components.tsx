import { useEffect, useRef, useState, type ReactNode } from "react";

export function Arrow({
  direction = "right",
}: {
  direction?: "right" | "up" | "down";
}) {
  return (
    <svg
      className={`arrow arrow-${direction}`}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const element = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (!element.current || !("IntersectionObserver" in window)) {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={element}
      className={`reveal ${revealed ? "is-revealed" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

const links = [
  ["Work", "work"],
  ["About", "about"],
  ["Approach", "method"],
  ["Learning Lab", "lab"],
  ["Toolkit", "tools"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    function pointerdown(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", keydown);
    document.addEventListener("pointerdown", pointerdown);
    return () => {
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("pointerdown", pointerdown);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="header-inner container">
        <a className="brand" href="/" aria-label="Joshua Karisa — Home">
          <span className="brand-mark">
            jk<span>.</span>
          </span>
          <span className="brand-name">
            Joshua Karisa<span>LEARNING DESIGN & TECHNOLOGY</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          ref={menuButton}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
          <span
            className={open ? "menu-icon is-open" : "menu-icon"}
            aria-hidden="true"
          >
            <i />
            <i />
          </span>
        </button>
        <nav
          id="main-navigation"
          className={open ? "main-nav is-open" : "main-nav"}
          aria-label="Main navigation"
        >
          {links.map(([label, id]) => (
            <a key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-cv"
            href="/downloads/Joshua_Karisa_CV.pdf"
            download
            onClick={() => setOpen(false)}
          >
            CV <Arrow direction="down" />
          </a>
          <a
            className="nav-contact"
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <Arrow direction="up" />
          </a>
        </nav>
      </div>
    </header>
  );
}
