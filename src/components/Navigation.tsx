import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Content", href: "#content" },
  { label: "Work With Me", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{ fontFamily: "Cabinet Grotesk, sans-serif" }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-4 flex items-center justify-between transition-all duration-300
          ${scrolled ? "shadow-[0_2px_20px_rgba(15,14,12,0.08)]" : ""}
          border-b-2 border-[#D8D4CC]`}
        style={{
          background: "var(--cream)",
          fontFamily: "Cabinet Grotesk, sans-serif",
        }}
      >
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-black text-[17px] tracking-tight no-underline"
          style={{
            color: "var(--ink)",
            fontFamily: "Cabinet Grotesk, sans-serif",
          }}
        >
          Umar<span style={{ color: "var(--green)" }}>.</span>
        </a>

        {/* Desktop pill nav */}
        <ul
          className="hidden md:flex items-center gap-1 list-none rounded-full px-2 py-2"
          style={{
            background: "var(--cream-dk)",
            border: "2px solid var(--border)",
          }}
        >
          {links.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="text-[13px] font-bold px-4 py-[7px] rounded-full border-none cursor-pointer transition-all duration-150"
                style={{
                  fontFamily: "Cabinet Grotesk, sans-serif",
                  color: "var(--ink-mid)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "var(--white)";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "var(--ink)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "var(--ink-mid)";
                }}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => go("#contact")}
          className="hidden md:flex btn-green text-[13px]"
          style={{ padding: "10px 22px" }}
        >
          Get Started →
        </button>

        <button
          className="md:hidden bg-transparent border-none cursor-pointer p-1"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={22} style={{ color: "var(--ink)" }} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 transition-all duration-300 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        style={{ background: "var(--cream)" }}
      >
        <button
          className="absolute top-5 right-6 rounded-full p-2 border-2 cursor-pointer"
          style={{
            background: "var(--cream-dk)",
            borderColor: "var(--border)",
            color: "var(--ink)",
          }}
          onClick={() => setMenuOpen(false)}
        >
          <X size={20} />
        </button>
        {links.map((l) => (
          <button
            key={l.href}
            onClick={() => go(l.href)}
            className="font-black text-[30px] border-none cursor-pointer"
            style={{
              fontFamily: "Cabinet Grotesk, sans-serif",
              color: "var(--ink)",
              background: "transparent",
            }}
          >
            {l.label}
          </button>
        ))}
        <button onClick={() => go("#contact")} className="btn-green mt-2">
          Get Started →
        </button>
      </div>
    </>
  );
}
