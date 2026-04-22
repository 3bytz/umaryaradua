import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { Target, TrendingUp, Eye, Lightbulb } from "lucide-react";

const cards = [
  {
    icon: Target,
    title: "You're Already Paying the Price",
    desc: "Not in fees. In wasted time, missed audiences, and deals that don't land. Staying unknown costs more than getting help.",
  },
  {
    icon: TrendingUp,
    title: "We Stop Costly Mistakes",
    desc: "Most creators don't fail suddenly. They bleed from the wrong partnerships made in the wrong order. We help you avoid that.",
  },
  {
    icon: Eye,
    title: "We See What You Can't",
    desc: "When you're inside the content cycle, everything feels urgent. We bring distance and clarity so you stop reacting and start deciding.",
  },
  {
    icon: Lightbulb,
    title: "Values-Driven Brand Selection",
    desc: "I work with brands that align with my audience's values — making every partnership land with authenticity and real trust.",
  },
];

const comparisons = [
  {
    aspect: "Cultural authenticity",
    them: "Surface-level",
    me: "Deep-rooted, lived",
  },
  { aspect: "Audience trust", them: "Paid reach", me: "Organic community" },
  {
    aspect: "Content consistency",
    them: "Trend-chasing",
    me: "Consistent identity",
  },
  {
    aspect: "Brand alignment",
    them: "Anyone who pays",
    me: "Values-driven only",
  },
  { aspect: "Engagement rate", them: "Low, hollow", me: "96% retention" },
];

export default function WhyMe() {
  const ref = useReveal();
  const [cur, setCur] = useState(0);

  return (
    <section
      id="content"
      ref={ref}
      className="relative py-24 px-6 md:px-10 overflow-x-clip"
      style={{
        background: "var(--white)",
        fontFamily: "Cabinet Grotesk, sans-serif",
      }}
    >
      {/* ===== BACKGROUND OVERLAY (subtle brand pattern) ===== */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              45deg,
              var(--green) 0px,
              var(--green) 1px,
              transparent 1px,
              transparent 40px
            ),
            repeating-linear-gradient(
              135deg,
              var(--green) 0px,
              var(--green) 1px,
              transparent 1px,
              transparent 40px
            )
          `,
          opacity: 0.04,
        }}
      />

      {/* ===== DECORATIVE BLURRED CIRCLES ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -left-40 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--green) 0%, transparent 70%)", opacity: 0.08 }}
        />
        <div
          className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--ink) 0%, transparent 70%)", opacity: 0.05 }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-60 h-60 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--cream) 0%, transparent 70%)", opacity: 0.1 }}
        />
      </div>

      {/* Main content (kept above overlay) */}
      <div className="relative z-10 max-w-[97%] mx-auto">
        {/* Header + arrows */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="section-pill mb-6 inline-flex">Why Even Me</span>
            <h2
              className="font-black leading-[1.05] tracking-[-0.04em]"
              style={{
                color: "var(--ink)",
                fontSize: "clamp(28px,3.2vw,50px)",
              }}
            >
              Because guessing is more{" "}
              <span
                className="italic font-normal"
                style={{
                  fontFamily: "Instrument Serif,serif",
                  color: "var(--green)",
                }}
              >
                expensive than getting this right.
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setCur((c) => Math.max(0, c - 1))}
              disabled={cur === 0}
              className="w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold transition-all duration-150 cursor-pointer"
              style={{
                borderColor: "var(--ink)",
                color: "var(--ink)",
                background: "var(--white)",
                boxShadow: cur === 0 ? "none" : "3px 3px 0 var(--ink)",
                opacity: cur === 0 ? 0.3 : 1,
              }}
            >
              ←
            </button>
            <button
              onClick={() => setCur((c) => Math.min(cards.length - 1, c + 1))}
              disabled={cur === cards.length - 1}
              className="w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold transition-all duration-150 cursor-pointer"
              style={{
                borderColor: "var(--ink)",
                color: "var(--cream)",
                background: "var(--ink)",
                boxShadow: cur === cards.length - 1 ? "none" : "3px 3px 0 #555",
                opacity: cur === cards.length - 1 ? 0.3 : 1,
              }}
            >
              →
            </button>
          </div>
        </div>

        {/* Horizontal slider */}
        <div className="reveal overflow-hidden -mx-2 mb-12">
          <div
            className="flex gap-5 justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(calc(-${cur} * (300px + 20px)))` }}
          >
            {cards.map((c, i) => (
              <div
                key={c.title}
                className="flex-shrink-0 flex flex-col gap-4 card-hard p-4"
                style={{ width: "400px" }}
              >
                <div
                  className="w-14 h-14 rounded-[14px] flex items-center justify-center"
                  style={{
                    background: "var(--cream)",
                    border: "2px solid var(--border)",
                  }}
                >
                  <c.icon className="w-7 h-7" style={{ color: "var(--green)" }} strokeWidth={1.5} />
                </div>
                <div>
                  <h4
                    className="font-black text-[16px] leading-snug tracking-[-0.02em] mb-2"
                    style={{ color: "var(--ink)" }}
                  >
                    {c.title}
                  </h4>
                  <p
                    className="text-[13px] leading-relaxed"
                    style={{ color: "var(--ink-mid)" }}
                  >
                    {c.desc}
                  </p>
                </div>
                <div
                  className="mt-auto pt-4 flex items-center justify-between"
                  style={{ borderTop: "1.5px solid var(--border)" }}
                >
                  <span
                    className="font-black text-[11px] uppercase tracking-[0.1em]"
                    style={{ color: "var(--border)" }}
                  >
                    0{i + 1}
                  </span>
                  <div className="flex gap-1">
                    {cards.map((_, d) => (
                      <button
                        key={d}
                        onClick={() => setCur(d)}
                        className="h-1.5 rounded-full border-none cursor-pointer transition-all duration-200 p-0"
                        style={{
                          width: d === cur ? "16px" : "6px",
                          background:
                            d === cur ? "var(--green)" : "var(--border)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison table */}
        <div
          className="reveal overflow-hidden rounded-[20px]"
          style={{
            border: "2px solid var(--ink)",
            boxShadow: "4px 4px 0 var(--ink)",
          }}
        >
          {/* Head */}
          <div
            className="grid grid-cols-3"
            style={{
              background: "var(--cream)",
              borderBottom: "2px solid var(--ink)",
            }}
          >
            <div
              className="px-5 py-4 text-[11px] font-black uppercase tracking-[0.08em]"
              style={{ color: "var(--ink-soft)" }}
            />
            <div
              className="px-5 py-4 text-[11px] font-black uppercase tracking-[0.08em]"
              style={{ color: "var(--ink-soft)" }}
            >
              Others
            </div>
            <div
              className="px-5 py-4 text-[11px] font-black uppercase tracking-[0.08em]"
              style={{ color: "var(--green)" }}
            >
              Umar Yaradua
            </div>
          </div>
          {comparisons.map((row, i) => (
            <div
              key={row.aspect}
              className={`grid grid-cols-3 ${i < comparisons.length - 1 ? "border-b" : ""}`}
              style={{ borderColor: "var(--border)" }}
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
                {row.aspect}
              </div>
              <div
                className="px-5 py-4 text-[13px] line-through"
                style={{ color: "var(--border)" }}
              >
                {row.them}
              </div>
              <div
                className="px-5 py-4 text-[13px] font-black flex items-center gap-1.5"
                style={{ color: "var(--ink)" }}
              >
                <span
                  className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black flex-shrink-0 text-white"
                  style={{ background: "var(--green)" }}
                >
                  ✓
                </span>
                {row.me}
              </div>
            </div>
          ))}
          {/* CTA footer */}
          <div
            className="px-5 py-5 flex items-center justify-between"
            style={{ background: "var(--green)" }}
          >
            <p className="text-[13px] font-black text-white">
              The choice is clear.
            </p>
            <button
              className="btn-cream"
              style={{ padding: "10px 22px", fontSize: "12px" }}
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Work With Me →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}