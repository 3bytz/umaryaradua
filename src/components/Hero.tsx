import { useEffect, useRef } from "react";

export default function Hero() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const fn = () => {
      if (imgRef.current)
        imgRef.current.style.transform = `translateY(${window.scrollY * 0.06}px)`;
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      style={{
        background: "var(--cream)",
        fontFamily: "Cabinet Grotesk, sans-serif",
      }}
      className="min-h-screen pt-[100px] pb-0 px-6 md:px-10 flex flex-col relative overflow-hidden"
    >
      {/* Subtle dot texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--ink) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="max-w-[98%] mx-auto w-full flex-1 grid grid-cols-1 md:grid-cols-[1fr_420px] gap-10 md:gap-16 items-end relative z-10 ">
        {/* ── Left ── */}
        <div className="flex flex-col pb-12 md:pb-20">
          {/* Operator tag */}
          <div className="section-pill-green mb-7 self-start">
            <span
              className="w-2 h-2 rounded-full animate-blink"
              style={{ background: "var(--green)" }}
            />
            LED BY AN OPERATOR
          </div>

          <h1
            className="font-black leading-[1.0] tracking-[-0.04em] mb-6"
            style={{
              fontFamily: "Cabinet Grotesk, sans-serif",
              color: "var(--ink)",
              fontSize: "clamp(42px,5.6vw,78px)",
            }}
          >
            You're{" "}
            <span
              className="italic font-normal"
              style={{
                fontFamily: "Instrument Serif, serif",
                color: "var(--green)",
              }}
            >
              one story
            </span>{" "}
            away from the world knowing your name.
          </h1>

          <p
            className="text-[17px] leading-[1.72] mb-10 max-w-[440px]"
            style={{ color: "var(--ink-mid)" }}
          >
            I'm Umar Yaradua. Northern Nigerian voice with traditional roots and
            modern reach — creating content that moves people and starts real
            conversations.
          </p>

          {/* CTA row */}
          <div className="flex items-center gap-4 flex-wrap">
            <button className="btn-green" onClick={() => go("#work")}>
              Work With Me →
            </button>
            <button className="btn-outline" onClick={() => go("#about")}>
              Learn More
            </button>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-4 mt-9">
            <div className="flex">
              {[1, 2, 5, 8].map((n, i) => (
                <img
                  key={n}
                  src={`/IMG_8631_(1).PNG`}
                  alt=""
                  loading="lazy"
                  className={`w-9 h-9 rounded-full object-cover ${i > 0 ? "-ml-2.5" : ""}`}
                  style={{
                    border: "2.5px solid var(--cream)",
                    boxShadow: "0 0 0 1.5px var(--border)",
                  }}
                />
              ))}
            </div>
            <p
              className="text-[13px] font-semibold"
              style={{ color: "var(--ink-mid)" }}
            >
              Trusted by{" "}
              <strong style={{ color: "var(--ink)" }}>50+ brands</strong> across
              Nigeria
            </p>
          </div>
        </div>

        {/* ── Right: photo ── */}
        <div className="relative self-end order-first md:order-last">
          <div
            className="relative overflow-hidden"
            style={{
              borderRadius: "18px 18px 0 0",
              border: "2.5px solid var(--ink)",
              borderBottom: "none",
              background: "var(--cream-dk)",
            }}
          >
            <img
              ref={imgRef}
              src="/IMG_8631_(1).PNG"
              alt="Umar Yaradua"
              loading="eager"
              decoding="async"
              className="w-full block object-cover object-top"
              style={{ maxHeight: "620px" }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-20"
              style={{
                background:
                  "linear-gradient(to top, var(--cream-dk), transparent)",
              }}
            />
          </div>

          {/* Float card: Followers */}
          <div className="float-card-1 absolute top-10 -left-4 md:-left-12 card-hard px-5 py-4">
            <p
              className="font-black text-[28px] leading-none tracking-[-0.04em]"
              style={{
                fontFamily: "Cabinet Grotesk,sans-serif",
                color: "var(--ink)",
              }}
            >
              50K+
            </p>
            <p
              className="text-[10px] font-bold uppercase tracking-[0.08em] mt-1 flex items-center gap-1"
              style={{ color: "var(--ink-soft)" }}
            >
              <span className="w-[7px] h-[7px] bg-green-500 rounded-full inline-block" />{" "}
              Followers
            </p>
          </div>

          {/* Float card: Views — green */}
          <div
            className="float-card-2 absolute top-44 -right-4 md:-right-12 rounded-[16px] px-5 py-4"
            style={{
              background: "var(--green)",
              border: "2px solid var(--ink)",
              boxShadow: "4px 4px 0 var(--ink)",
            }}
          >
            <p
              className="font-black text-[28px] leading-none tracking-[-0.04em] text-white"
              style={{ fontFamily: "Cabinet Grotesk,sans-serif" }}
            >
              3M+
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.08em] mt-1 flex items-center gap-1 text-white/70">
              <span className="w-[7px] h-[7px] bg-green-300 rounded-full inline-block" />{" "}
              Total Views
            </p>
          </div>

          {/* Float card: Retention */}
          <div className="float-card-3 absolute bottom-28 -left-4 md:-left-12 card-hard px-5 py-4">
            <p
              className="font-black text-[28px] leading-none tracking-[-0.04em]"
              style={{
                fontFamily: "Cabinet Grotesk,sans-serif",
                color: "var(--ink)",
              }}
            >
              96%
            </p>
            <p
              className="text-[10px] font-bold uppercase tracking-[0.08em] mt-1"
              style={{ color: "var(--ink-soft)" }}
            >
              Retention Rate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
