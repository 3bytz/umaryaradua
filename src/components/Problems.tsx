import { useReveal } from "../hooks/useReveal";

const problems = [
  {
    image: "/letrightpeopleknowu.avif", 
    heading: "Let The Right People Know About You",
    body: "You're doing everything you can, but it feels like you're shouting into the void. The people who should care don't even know you exist.",
  },
  {
    image: "/letrightpeopleknowu.avif", 
    heading: "Get Them To Pay You",
    body: 'You get attention, messages, and "this is nice"… but when it\'s time to pay, things go quiet.',
  },
  {
    image: "/letrightpeopleknowu.avif", 
    heading: "Deliver Smoothly, Without Stress",
    body: "You're getting clients, but every delivery feels heavy. Too many moving parts. Too much in your head. Too much pressure on you.",
  },
  {
    image: "/letrightpeopleknowu.avif",
    heading: "Brands Need Faces People Trust",
    body: "Audiences don't buy products — they buy people. If you want your brand spoken about authentically to young Nigerians, this is where it starts.",
  },
];

const tags = [
  "Getting Seen",
  "Brand Partnerships",
  "Cultural Storytelling",
  "Audience Growth",
  "Authentic Voice",
  "Community Building",
  "Video Content",
  "Northern Nigeria",
];

export default function Problems() {
  const ref = useReveal();
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        background: "var(--white)",
        fontFamily: "Cabinet Grotesk, sans-serif",
      }}
      className="py-24 px-6 md:px-10"
    >
      <div className="max-w-[97%] mx-auto">
        {/* Intro row */}
        <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-14">
          <div>
            <span className="section-pill mb-6 inline-flex">What I Do</span>
            <h2
              className="font-black leading-[1.05] tracking-[-0.04em]"
              style={{
                color: "var(--ink)",
                fontSize: "clamp(30px,3.4vw,54px)",
              }}
            >
              What Do We{" "}
              <span
                className="italic font-normal"
                style={{
                  fontFamily: "Instrument Serif,serif",
                  color: "var(--green)",
                }}
              >
                Even Do?
              </span>
            </h2>
          </div>
          <p
            className="text-[17px] leading-[1.72] md:mt-auto md:pt-5"
            style={{ color: "var(--ink-mid)" }}
          >
            Most creators post content. I tell stories. Every video is crafted
            to spark a real conversation — rooted in culture, truth, and lived
            Nigerian experience.
          </p>
        </div>

        {/* 2×2 problem cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {problems.map((p, i) => (
            <div
              key={p.heading}
              className={`reveal reveal-d${i} card-hard px-8 py-8`}
            >
              {/* Image container — replaces emoji */}
              <div
                className="w-full rounded-[12px] mb-6 flex items-center justify-center"
                style={{
                  background: "var(--cream)",
                  height: "540px",
                  border: "1.5px solid var(--border)",
                }}
              >
                <img
                  src={p.image}
                  alt={p.heading}
                  className="max-w-[90%] max-h-[85%] object-contain"
                  style={{
                    display: "block",
                  }}
                />
              </div>

              <h3
                className="font-black text-[18px] leading-snug tracking-[-0.02em] mb-2"
                style={{ color: "var(--ink)" }}
              >
                {p.heading}
              </h3>
              <p
                className="text-[14px] leading-[1.7]"
                style={{ color: "var(--ink-mid)" }}
              >
                {p.body}
              </p>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div
          className="reveal flex flex-wrap justify-center gap-2.5 pb-12 border-b-2"
          style={{ borderColor: "var(--border)" }}
        >
          {tags.map((t) => (
            <span
              key={t}
              className="px-5 py-2.5 rounded-full text-[13px] font-black cursor-default transition-all duration-150"
              style={{
                border: "2px solid var(--ink)",
                color: "var(--ink)",
                background: "var(--white)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLSpanElement).style.background =
                  "var(--ink)";
                (e.currentTarget as HTMLSpanElement).style.color =
                  "var(--cream)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLSpanElement).style.background =
                  "var(--white)";
                (e.currentTarget as HTMLSpanElement).style.color = "var(--ink)";
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Dark green CTA band */}
        <div
          className="reveal mt-0 -mx-6 md:-mx-10 py-20 px-6 md:px-10 text-center rounded-lg"
          style={{ background: "var(--green)" }}
        >
          <p
            className="text-[11px] font-black uppercase tracking-[0.14em] mb-4"
            style={{
              color: "rgba(245,242,236,0.5)",
              fontFamily: "Cabinet Grotesk,sans-serif",
            }}
          >
            Ready to move forward?
          </p>
          <h2
            className="font-black leading-tight tracking-[-0.04em] mb-10"
            style={{
              fontFamily: "Cabinet Grotesk,sans-serif",
              color: "var(--cream)",
              fontSize: "clamp(30px,3.8vw,58px)",
            }}
          >
            Ready To Move Forward?
          </h2>
          <button className="btn-cream" onClick={() => go("#contact")}>
            GET STARTED →
          </button>
        </div>
      </div>
    </section>
  );
}