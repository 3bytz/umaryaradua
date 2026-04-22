import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

export default function Contact() {
  const ref = useReveal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        background: "var(--white)",
        fontFamily: "Cabinet Grotesk, sans-serif",
      }}
      className="py-24 px-6 md:px-10"
    >
      <div className="max-w-[95%] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* ── Left ── */}
          <div>
            <span className="section-pill-green mb-6 inline-flex">
              Get In Touch
            </span>
            <h2
              className="reveal font-black leading-[1.05] tracking-[-0.04em] mb-5"
              style={{
                color: "var(--ink)",
                fontSize: "clamp(30px,3.4vw,54px)",
              }}
            >
              Let's build something{" "}
              <span
                className="italic font-normal"
                style={{
                  fontFamily: "Instrument Serif,serif",
                  color: "var(--green)",
                }}
              >
                real together.
              </span>
            </h2>
            <p
              className="reveal text-[16px] leading-[1.72] mb-10"
              style={{ color: "var(--ink-mid)" }}
            >
              Whether it's a brand collaboration, appearance inquiry, or just a
              conversation — reach out. Every message is read personally.
            </p>

            {/* Contact info */}
            <div className="reveal flex flex-col mb-8">
              {[
                {
                  icon: "📸",
                  text: "@umar.yaraduaa on Instagram",
                  href: "https://www.instagram.com/umar.yaraduaa/",
                },
                { icon: "🌐", text: "umaryaradua.com", href: "#" },
                { icon: "📍", text: "Based in Nigeria", href: null },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-4 py-4"
                  style={{ borderBottom: "1.5px solid var(--border)" }}
                >
                  <div
                    className="w-10 h-10 rounded-[12px] flex items-center justify-center text-[18px] flex-shrink-0"
                    style={{
                      background: "var(--cream)",
                      border: "2px solid var(--border)",
                    }}
                  >
                    {item.icon}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      className="text-[15px] font-semibold no-underline hover:underline"
                      style={{ color: "var(--ink)" }}
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span
                      className="text-[15px] font-semibold"
                      style={{ color: "var(--ink-soft)" }}
                    >
                      {item.text}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Response time card */}
            <div
              className="reveal rounded-[18px] p-7"
              style={{
                background: "var(--green)",
                border: "2px solid var(--ink)",
                boxShadow: "4px 4px 0 var(--ink)",
              }}
            >
              <p
                className="text-[11px] font-black uppercase tracking-[0.12em] mb-2"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                Response time
              </p>
              <p
                className="font-black text-[32px] leading-tight tracking-[-0.03em] text-white mb-1"
                style={{ fontFamily: "Cabinet Grotesk,sans-serif" }}
              >
                Within 24 hours.
              </p>
              <p
                className="text-[13px]"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                Every message is read personally.
              </p>
            </div>
          </div>

          {/* ── Right: form ── */}
          <div className="reveal reveal-d1">
            <div
              className="rounded-[20px] p-8"
              style={{
                background: "var(--white)",
                border: "2px solid var(--ink)",
                boxShadow: "4px 4px 0 var(--ink)",
              }}
            >
              {submitted ? (
                <div
                  className="rounded-[16px] p-10 text-center"
                  style={{ background: "var(--green)" }}
                >
                  <div className="text-4xl mb-4 text-white">✓</div>
                  <h3 className="font-black text-[24px] text-white mb-2">
                    Message received.
                  </h3>
                  <p
                    className="text-[14px]"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    I'll be in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <p
                    className="font-black text-[18px] mb-1"
                    style={{ color: "var(--ink)" }}
                  >
                    Send a message
                  </p>
                  {[
                    {
                      label: "Your Name",
                      key: "name",
                      type: "text",
                      placeholder: "Full name",
                    },
                    {
                      label: "Email Address",
                      key: "email",
                      type: "email",
                      placeholder: "you@example.com",
                    },
                  ].map((f) => (
                    <div key={f.key}>
                      <label
                        className="block text-[11px] font-black uppercase tracking-[0.08em] mb-2"
                        style={{ color: "var(--ink-soft)" }}
                      >
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        required
                        value={form[f.key as keyof typeof form]}
                        onChange={(e) =>
                          setForm({ ...form, [f.key]: e.target.value })
                        }
                        className="w-full rounded-[12px] px-4 py-3.5 text-[14px] font-semibold outline-none transition-colors"
                        style={{
                          background: "var(--cream)",
                          border: "2px solid var(--border)",
                          color: "var(--ink)",
                          fontFamily: "Cabinet Grotesk,sans-serif",
                        }}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderColor = "var(--green)")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderColor = "var(--border)")
                        }
                      />
                    </div>
                  ))}
                  <div>
                    <label
                      className="block text-[11px] font-black uppercase tracking-[0.08em] mb-2"
                      style={{ color: "var(--ink-soft)" }}
                    >
                      Type of Inquiry
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }
                      className="w-full rounded-[12px] px-4 py-3.5 text-[14px] font-semibold outline-none transition-colors"
                      style={{
                        background: "var(--cream)",
                        border: "2px solid var(--border)",
                        color: "var(--ink)",
                        fontFamily: "Cabinet Grotesk,sans-serif",
                      }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor = "var(--green)")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor = "var(--border)")
                      }
                    >
                      <option value="">Select one…</option>
                      <option>Brand Partnership</option>
                      <option>Long-Term Collaboration</option>
                      <option>Event / Appearance</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block text-[11px] font-black uppercase tracking-[0.08em] mb-2"
                      style={{ color: "var(--ink-soft)" }}
                    >
                      Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="What's on your mind?"
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full rounded-[12px] px-4 py-3.5 text-[14px] font-semibold outline-none transition-colors resize-none"
                      style={{
                        background: "var(--cream)",
                        border: "2px solid var(--border)",
                        color: "var(--ink)",
                        fontFamily: "Cabinet Grotesk,sans-serif",
                      }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderColor = "var(--green)")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderColor = "var(--border)")
                      }
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-green w-full justify-center"
                    style={{ padding: "15px 30px" }}
                  >
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
