import { useReveal } from "../hooks/useReveal";

const offerings = [
  {
    num: "1",
    tag: "Brand Partnership",
    title: "Sponsored Content",
    desc: "Dedicated videos, integrated mentions, or full campaigns — crafted to feel natural and land authentically with my audience.",
    points: [
      "Instagram & video formats",
      "Full creative direction",
      "Performance reporting",
    ],
    cta: "Inquire Now",
    featured: false,
  },
  {
    num: "2",
    tag: "Deep Integration",
    title: "Long-Term Collaboration",
    desc: "Ongoing brand ambassador relationships that go beyond a single post. Sustained visibility with an audience that genuinely listens.",
    points: [
      "Multi-month campaigns",
      "Exclusive brand alignment",
      "Full content strategy support",
    ],
    cta: "Let's Talk",
    featured: true,
  },
  {
    num: "3",
    tag: "Community",
    title: "Event & Appearance",
    desc: "Live appearances, hosting, panel participation — bringing the online presence into the real world.",
    points: [
      "Speaking engagements",
      "Brand activations",
      "MC & hosting services",
    ],
    cta: "Get In Touch",
    featured: false,
  },
];

export default function WorkWithMe() {
  const ref = useReveal();
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="work"
      ref={ref}
      style={{
        background: "var(--cream)",
        fontFamily: "Cabinet Grotesk, sans-serif",
      }}
      className="py-24 px-6 md:px-10"
    >
      <div className="max-w-[95%] mx-auto">
        
        <div
          className="reveal grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16 pb-16"
          style={{ borderBottom: "2px solid var(--border)" }}
        >
          <div>
            <span className="section-pill-green mb-6 inline-flex">
              Ways to Work Together
            </span>
            <h2
              className="font-black leading-[1.05] tracking-[-0.04em] mb-5"
              style={{
                color: "var(--ink)",
                fontSize: "clamp(30px,3.4vw,54px)",
              }}
            >
              Ready to reach{" "}
              <span
                className="italic font-normal"
                style={{
                  fontFamily: "Instrument Serif,serif",
                  color: "var(--green)",
                }}
              >
                the right audience?
              </span>
            </h2>
            <p
              className="text-[16px] leading-[1.72] mb-8"
              style={{ color: "var(--ink-mid)" }}
            >
              Two ways to work. One goal: authentic reach that actually
              converts.
            </p>

            {/* Stars row */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className="text-[18px]"
                    style={{ color: "var(--green)" }}
                  >
                    ★
                  </span>
                ))}
              </div>
              <p
                className="text-[13px] font-semibold"
                style={{ color: "var(--ink-mid)" }}
              >
                Rated by{" "}
                <strong style={{ color: "var(--ink)" }}>loving clients</strong>
              </p>
            </div>

            <button className="btn-green" onClick={() => go("#contact")}>
              Get Started →
            </button>
          </div>

          {/* Photo */}
          <div className="relative">
            <div
              className="overflow-hidden rounded-[18px]"
              style={{
                border: "2px solid var(--ink)",
                boxShadow: "6px 6px 0 var(--ink)",
              }}
            >
              <img
                src="/IMG_8631_(1).PNG"
                alt="Umar Yaradua in action"
                className="w-full block object-cover object-top"
                style={{ height: "860px" }}
              />
            </div>
          </div>
        </div>

        {/* ── Numbered offering cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {offerings.map((item, i) => (
            <div
              key={item.title}
              className={`reveal reveal-d${i} rounded-[20px] px-7 py-8 flex flex-col transition-all duration-150`}
              style={{
                border: "2px solid var(--ink)",
                background: item.featured ? "var(--green)" : "var(--white)",
                boxShadow: item.featured
                  ? "6px 6px 0 var(--ink)"
                  : "4px 4px 0 var(--ink)",
              }}
            >
              {/* Number + tag */}
              <div className="flex items-start justify-between mb-5">
                <p
                  className="font-black text-[60px] leading-none tracking-[-0.05em]"
                  style={{
                    fontFamily: "Instrument Serif,serif",
                    color: item.featured
                      ? "rgba(255,255,255,0.12)"
                      : "var(--cream-dk)",
                  }}
                >
                  {item.num}
                </p>
                <span
                  className="text-[10px] font-black uppercase tracking-[0.1em] px-3 py-1.5 rounded-full"
                  style={{
                    border: item.featured
                      ? "1.5px solid rgba(255,255,255,0.25)"
                      : "1.5px solid var(--border)",
                    color: item.featured
                      ? "rgba(255,255,255,0.6)"
                      : "var(--ink-soft)",
                  }}
                >
                  {item.tag}
                </span>
              </div>

              <h3
                className="font-black text-[21px] leading-snug tracking-[-0.02em] mb-3"
                style={{ color: item.featured ? "#fff" : "var(--ink)" }}
              >
                {item.title}
              </h3>
              <p
                className="text-[14px] leading-[1.7] flex-1 mb-6"
                style={{
                  color: item.featured
                    ? "rgba(255,255,255,0.55)"
                    : "var(--ink-mid)",
                }}
              >
                {item.desc}
              </p>

              <ul className="mb-8 flex flex-col gap-2.5">
                {item.points.map((pt) => (
                  <li
                    key={pt}
                    className="text-[13px] flex items-center gap-2.5"
                    style={{
                      color: item.featured
                        ? "rgba(255,255,255,0.55)"
                        : "var(--ink-mid)",
                    }}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] flex-shrink-0 font-black"
                      style={{
                        background: item.featured
                          ? "rgba(255,255,255,0.15)"
                          : "var(--green-bg)",
                        color: item.featured ? "#fff" : "var(--green)",
                      }}
                    >
                      ✓
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => go("#contact")}
                className="block w-full text-center py-3.5 rounded-full text-[13px] font-black border-2 cursor-pointer transition-all duration-150"
                style={{
                  borderColor: item.featured ? "#fff" : "var(--ink)",
                  background: item.featured ? "#fff" : "transparent",
                  color: item.featured ? "var(--green)" : "var(--ink)",
                  boxShadow: item.featured
                    ? "3px 3px 0 rgba(0,0,0,0.3)"
                    : "3px 3px 0 var(--border)",
                }}
              >
                {item.cta} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
