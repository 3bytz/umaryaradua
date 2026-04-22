import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

const testimonials = [
  {
    initials: "AK",
    name: "Aminu Kano",
    role: "CEO of Danbawa Foods",
    location: "Kano, Nigeria",
    badge: "Brand Partnership",
    bg: "var(--green)",
    quote:
      "Working with Umar put our brand in front of more people in 2 months than we managed in the last 2 years. Our visibility skyrocketed — content, positioning, everything leveled up.",
  },
  {
    initials: "FM",
    name: "Fatima Musa",
    role: "Founder - Vanilla Salt",
    location: "Abuja, Nigeria",
    badge: "Sponsored Content",
    bg: "#1a1a2e",
    quote:
      "A true professional. His content strategy was translated into compelling results. The process was smooth and the outcome was exceptionally well-executed.",
  },
  {
    initials: "YD",
    name: "Yusuf Danladi",
    role: "Marketing Lead, Arewa Mart",
    location: "Kaduna, Nigeria",
    badge: "Long-Term Collab",
    bg: "#2d3d1b",
    quote:
      "The community trusts him. When Umar talked about our product, the response was immediate. Real comments, real sales. This is what authentic content looks like.",
  },
  {
    initials: "HI",
    name: "Hajiya Ibrahim",
    role: "Northern Youth Initiative",
    location: "Sokoto, Nigeria",
    badge: "Event Appearance",
    bg: "#3d1b1b",
    quote:
      "Umar speaks to young people in a way that makes them feel seen. We partnered with him for our campaign and the reach was incredible.",
  },
  {
    initials: "BM",
    name: "Bashir Mohammed",
    role: "CEO of Savanna Style",
    location: "Lagos, Nigeria",
    badge: "Sponsored Content",
    bg: "#1b2d3d",
    quote:
      "We were skeptical about influencer marketing. After working with Umar, we're believers. The numbers were real, the engagement was real, and the sales followed.",
  },
  {
    initials: "ZA",
    name: "Zainab Abdullahi",
    role: "Founder, Zai Collection",
    location: "Kano, Nigeria",
    badge: "Brand Partnership",
    bg: "#2d1b3d",
    quote:
      "His audience genuinely listens. Not just views — they engage, ask questions, and buy. That's the kind of influence that actually moves a business forward.",
  },
];

const stats = [
  { num: "50K+", label: "Followers across platforms" },
  { num: "96%", label: "Audience retention rate" },
  { num: "200+", label: "Videos published" },
];

export default function Testimonials() {
  const ref = useReveal();
  const [cur, setCur] = useState(0);
  const visible = 3;
  const max = testimonials.length - visible;

  return (
    <section
      ref={ref}
      style={{
        background: "var(--cream)",
        fontFamily: "Cabinet Grotesk, sans-serif",
      }}
      className="py-24 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[95%] mx-auto">
        {/* Header */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="section-pill mb-6 inline-flex">
              In Their Own Words
            </span>
            <h2
              className="font-black leading-[1.05] tracking-[-0.04em]"
              style={{
                color: "var(--ink)",
                fontSize: "clamp(28px,3.2vw,50px)",
              }}
            >
              What partners say{" "}
              <span
                className="italic font-normal"
                style={{
                  fontFamily: "Instrument Serif,serif",
                  color: "var(--green)",
                }}
              >
                after working with me.
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCur((c) => Math.max(0, c - 1))}
              disabled={cur === 0}
              className="w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold cursor-pointer transition-all"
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
              onClick={() => setCur((c) => Math.min(max, c + 1))}
              disabled={cur >= max}
              className="w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold cursor-pointer transition-all"
              style={{
                borderColor: "var(--ink)",
                color: "var(--cream)",
                background: "var(--ink)",
                boxShadow: cur >= max ? "none" : "3px 3px 0 #555",
                opacity: cur >= max ? 0.3 : 1,
              }}
            >
              →
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden -mx-2">
          <div
            className="flex gap-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translateX(calc(-${cur} * (calc(100% / ${visible} + 6.67px))))`,
            }}
          >
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex-shrink-0 flex flex-col gap-5 card-hard p-7"
                style={{ width: "calc(33.333% - 14px)", minWidth: "280px" }}
              >
                {/* Avatar row */}
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-black text-[15px] text-white flex-shrink-0"
                    style={{
                      background: t.bg,
                      border: "2px solid var(--border)",
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p
                      className="font-black text-[14px]"
                      style={{ color: "var(--ink)" }}
                    >
                      {t.name}
                    </p>
                    <p
                      className="text-[12px]"
                      style={{ color: "var(--ink-soft)" }}
                    >
                      {t.role}
                    </p>
                    <p
                      className="text-[11px] font-black uppercase tracking-[0.05em]"
                      style={{ color: "var(--green)" }}
                    >
                      {t.location}
                    </p>
                  </div>
                </div>
                {/* Quote */}
                <p
                  className="text-[14px] leading-[1.7] flex-1"
                  style={{ color: "var(--ink-mid)" }}
                >
                  <span
                    className="text-[40px] leading-none align-[-14px] mr-0.5 font-normal"
                    style={{
                      fontFamily: "Instrument Serif,serif",
                      color: "var(--cream-dk)",
                    }}
                  >
                    "
                  </span>
                  {t.quote}
                </p>
                {/* Badge */}
                <span
                  className="self-start text-[11px] font-black px-3 py-1.5 rounded-full tracking-[0.04em] text-white"
                  style={{ background: "var(--green)" }}
                >
                  {t.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div
          className="reveal grid grid-cols-1 md:grid-cols-3 gap-0 mt-16 pt-12"
          style={{ borderTop: "2px solid var(--ink)" }}
        >
          {stats.map((s, i) => (
            <div
              key={s.num}
              className={`reveal-d${i} text-center py-6 ${i < stats.length - 1 ? "md:border-r-2" : ""}`}
              style={{ borderColor: "var(--border)" }}
            >
              <p
                className="font-black leading-none tracking-[-0.05em]"
                style={{
                  fontSize: "clamp(48px,5vw,68px)",
                  color: "var(--ink)",
                }}
              >
                {s.num}
              </p>
              <p
                className="text-[13px] font-semibold mt-2"
                style={{ color: "var(--ink-soft)" }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
