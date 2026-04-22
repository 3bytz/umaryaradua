const links = [
  { label: "About", href: "#about" },
  { label: "Content", href: "#content" },
  { label: "Work With Me", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer
      style={{
        background: "var(--ink)",
        fontFamily: "Cabinet Grotesk, sans-serif",
      }}
      className="pt-16 pb-10 px-6 md:px-10"
    >
      <div className="max-w-[95%] mx-auto">
        {/* Top grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-12 items-start mb-12 pb-12"
          style={{ borderBottom: "1.5px solid rgba(245,242,236,0.08)" }}
        >
          <div>
            <p
              className="font-black text-[22px] mb-3 tracking-tight"
              style={{ color: "var(--cream)" }}
            >
              Umar Yaradua.
            </p>
            <p
              className="text-[14px] leading-[1.7] max-w-[280px]"
              style={{ color: "rgba(245,242,236,0.35)" }}
            >
              Nigerian Content Creator. We show you what matters, what connects,
              and what moves your brand forward.
            </p>
            <a
              href="mailto:info@umaryaradua.com"
              className="inline-flex items-center gap-2 mt-6 text-[13px] font-semibold no-underline transition-colors"
              style={{ color: "rgba(245,242,236,0.4)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--cream)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(245,242,236,0.4)")
              }
            >
              info@umaryaradua.com
            </a>
          </div>

          {/* Nav */}
          <div>
            <p
              className="text-[11px] font-black uppercase tracking-[0.1em] mb-4"
              style={{ color: "rgba(245,242,236,0.25)" }}
            >
              Navigate
            </p>
            <ul className="flex flex-col gap-3 list-none">
              {links.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => go(l.href)}
                    className="text-[14px] font-semibold border-none cursor-pointer transition-colors"
                    style={{
                      background: "transparent",
                      color: "rgba(245,242,236,0.45)",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--cream)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(245,242,236,0.45)")
                    }
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + CTA */}
          <div className="flex flex-col gap-4">
            <p
              className="text-[11px] font-black uppercase tracking-[0.1em]"
              style={{ color: "rgba(245,242,236,0.25)" }}
            >
              Connect
            </p>
            <a
              href="https://www.instagram.com/umar.yaraduaa/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full text-[13px] font-semibold no-underline transition-all"
              style={{
                border: "1.5px solid rgba(245,242,236,0.15)",
                color: "rgba(245,242,236,0.55)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "var(--green)";
                (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                  "var(--green)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "transparent";
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "rgba(245,242,236,0.55)";
                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                  "rgba(245,242,236,0.15)";
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              @umar.yaraduaa
            </a>
            <button
              onClick={() => go("#contact")}
              className="btn-green"
              style={{ padding: "11px 22px", fontSize: "13px" }}
            >
              Get Started →
            </button>
          </div>
        </div>

        {/* MASSIVE display name — omarfaruc signature style */}
        <div className="mb-10 overflow-hidden">
          <h2
            className="font-black leading-[0.9] tracking-[-0.04em] select-none"
            style={{
              fontFamily: "Cabinet Grotesk, sans-serif",
              fontSize: "clamp(72px, 14vw, 200px)",
              color: "rgba(245,242,236,0.07)",
            }}
          >
            Umar Yaradua
          </h2>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-center">
          <p className="text-[13px]" style={{ color: "rgba(245,242,236,0.2)" }}>
            © {new Date().getFullYear()} Umar Yaradua. All Rights Reserved.
          </p>
          <p className="text-[13px]" style={{ color: "rgba(245,242,236,0.2)" }}>
            umaryaradua.com
          </p>
        </div>
      </div>
    </footer>
  );
}
