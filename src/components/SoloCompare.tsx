import { useReveal } from "../hooks/useReveal";

const rows = [
  "Where money is leaking",
  "The right price point",
  "What to fix first",
  "Cost of every decision",
  "Why growth stalled",
  "What to stop doing",
];

export default function SoloCompare() {
  const ref = useReveal();
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={ref}
      style={{
        background: "var(--cream)",
        fontFamily: "Cabinet Grotesk, sans-serif",
      }}
      className="py-24 px-6 md:px-10"
    >
      <div className="max-w-[95%] mx-auto">
        {/* Headline */}
        <div className="reveal text-center max-w-[700px] mx-auto mb-14">
          <h2
            className="font-black leading-[1.03] tracking-[-0.04em] mb-6"
            style={{ color: "var(--ink)", fontSize: "clamp(32px,4vw,60px)" }}
          >
            Why Not Just Figure It Out{" "}
            <span
              className="italic font-normal"
              style={{
                fontFamily: "Instrument Serif,serif",
                color: "var(--green)",
              }}
            >
              Yourself?
            </span>
          </h2>
          <p
            className="text-[17px] leading-[1.75]"
            style={{ color: "var(--ink-mid)" }}
          >
            You can figure it out yourself. Most creators do… eventually. The
            question is whether your audience survives long enough, and how much
            it costs you along the way. So the real question isn't{" "}
            <em style={{ fontFamily: "Instrument Serif,serif" }}>
              can you figure it out
            </em>
            . It's{" "}
            <em style={{ fontFamily: "Instrument Serif,serif" }}>
              what it's going to cost you before you do
            </em>
            .
          </p>
        </div>

        {/* Comparison table */}
        <div
          className="reveal overflow-hidden rounded-[20px]"
          style={{
            border: "2px solid var(--ink)",
            boxShadow: "5px 5px 0 var(--ink)",
          }}
        >
          {/* Column headers */}
          <div
            className="grid grid-cols-3"
            style={{
              background: "var(--cream-dk)",
              borderBottom: "2px solid var(--ink)",
            }}
          >
            <div
              className="px-5 py-4 text-[11px] font-black uppercase tracking-[0.09em]"
              style={{ color: "var(--ink-soft)" }}
            />
            <div
              className="px-5 py-4 text-[11px] font-black uppercase tracking-[0.09em]"
              style={{
                color: "var(--ink-soft)",
                borderLeft: "1px solid var(--border)",
              }}
            >
              Figuring It Out Alone
            </div>
            <div
              className="px-5 py-4 text-[11px] font-black uppercase tracking-[0.09em]"
              style={{
                color: "#fff",
                background: "var(--green)",
                borderLeft: "2px solid var(--ink)",
              }}
            >
              Working With Umar Yaradua
            </div>
          </div>

          {rows.map((row, i) => (
            <div
              key={row}
              className="grid grid-cols-3"
              style={{
                borderBottom:
                  i < rows.length - 1 ? `1px solid var(--border)` : "none",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.background =
                  "var(--cream)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.background =
                  "var(--white)")
              }
            >
              <div
                className="px-5 py-4 text-[13px] font-semibold"
                style={{ color: "var(--ink-mid)" }}
              >
                {row}
              </div>
              {/* Alone — no checkmark */}
              <div
                className="px-5 py-4 flex items-center"
                style={{ borderLeft: "1px solid var(--border)" }}
              >
                <span
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: "var(--border)" }}
                />
              </div>
              {/* With Umar — green check */}
              <div
                className="px-5 py-4 flex items-center gap-2"
                style={{
                  background: "rgba(45,74,62,0.04)",
                  borderLeft: "2px solid var(--green)",
                }}
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 text-white"
                  style={{ background: "var(--green)" }}
                >
                  ✓
                </span>
                <span
                  className="text-[13px] font-semibold"
                  style={{ color: "var(--green)" }}
                >
                  {row}
                </span>
              </div>
            </div>
          ))}

          {/* Footer CTA row */}
          <div
            className="grid grid-cols-3"
            style={{
              background: "var(--green)",
              borderTop: "2px solid var(--ink)",
            }}
          >
            <div className="px-5 py-5 col-span-2">
              <p className="font-black text-[15px] text-white">
                The choice is clear.
              </p>
              <p
                className="text-[12px] mt-1"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                Stop losing time. Start working with someone who knows the
                space.
              </p>
            </div>
            <div
              className="px-5 py-5 flex items-center justify-end"
              style={{ borderLeft: "2px solid rgba(255,255,255,0.2)" }}
            >
              <button
                className="btn-cream"
                style={{ padding: "11px 24px", fontSize: "13px" }}
                onClick={() => go("#contact")}
              >
                Work With Me →
              </button>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div
          className="reveal mt-12 pt-10 flex flex-wrap gap-x-10 gap-y-3 items-center justify-center"
          style={{ borderTop: "2px solid var(--border)" }}
        >
          {[
            "50K+ Followers",
            "Organic Community",
            "Authentic Voice",
            "Values-Driven",
            "Results That Compound",
            "96% Retention",
          ].map((item) => (
            <span
              key={item}
              className="text-[12px] font-black uppercase tracking-[0.1em] flex items-center gap-2"
              style={{ color: "var(--ink-soft)" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full inline-block"
                style={{ background: "var(--green)" }}
              />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
