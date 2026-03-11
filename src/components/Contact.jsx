import { useState } from "react";
import { IMAGES } from "../constants";
import ScrollReveal from "./AnimatedSection";

const INFO = [
  { label: "Phone", val: "078 034 XXXX" },
  { label: "WhatsApp", val: "078 564 XXXX" },
  { label: "Area", val: "Malmesbury · Cape Town & Surrounds" },
  { label: "Hours", val: "Mon – Sat · 08:00 – 17:00" },
  { label: "Minimum Order", val: "Small Basket — R80" },
  { label: "Deposit", val: "R50 (non-refundable, deducted from total)" },
];

const FIELDS = [
  { key: "name", label: "Full Name *", ph: "Your name", type: "text" },
  { key: "phone", label: "Phone / WhatsApp *", ph: "+27 ...", type: "tel" },
  { key: "email", label: "Email Address", ph: "your@email.com", type: "email" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  const submit = () => {
    if (!form.name || !form.phone) {
      setErr("Please fill in your name and phone number.");
      return;
    }
    if (!agreed) {
      setErr("Please confirm the R50 deposit policy to proceed.");
      return;
    }
    setErr("");
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: "", phone: "", email: "", message: "" });
    setAgreed(false);
  };

  return (
    <section id="contact" style={{ background: "#111", padding: "0 0 128px" }}>
      {/* Photo banner */}
      <div style={{ height: 300, overflow: "hidden", position: "relative" }}>
        <img
          src={IMAGES.folded}
          alt="Book your pickup"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            filter: "brightness(0.3)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            background: "linear-gradient(90deg,#1D6A6A,#B85C38,#B8943F)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <ScrollReveal variant="fade-up">
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                  marginBottom: 18,
                }}
              >
                <div style={{ width: 40, height: 1, background: "#1D6A6A" }} />
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 11,
                    color: "#1D6A6A",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                  }}
                >
                  Get In Touch
                </span>
                <div style={{ width: 40, height: 1, background: "#1D6A6A" }} />
              </div>
              <h2
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "clamp(2.2rem,5vw,3.6rem)",
                  fontWeight: 300,
                  color: "#E8E0D0",
                  letterSpacing: "-0.01em",
                }}
              >
                Book Your Pickup Today
              </h2>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "80px 48px 0" }}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}
          className="grid-2"
        >
          {/* Info */}
          <ScrollReveal variant="slide-left">
            <div>
              <h3
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 26,
                  fontWeight: 300,
                  color: "#E8E0D0",
                  marginBottom: 40,
                }}
              >
                Contact Information
              </h3>

              {INFO.map(({ label, val }, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    padding: "17px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    gap: 16,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 11,
                      color: "#555",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      flexShrink: 0,
                    }}
                  >
                    {label}
                  </span>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 13,
                      color: label === "Deposit" ? "#B8943F" : "#E8E0D0",
                      fontWeight: label === "Deposit" ? 500 : 300,
                      textAlign: "right",
                    }}
                  >
                    {val}
                  </span>
                </div>
              ))}

              {/* Deposit policy box */}
              <div
                style={{
                  marginTop: 36,
                  background: "rgba(184,148,63,0.1)",
                  border: "1px solid rgba(184,148,63,0.3)",
                  padding: "22px 24px",
                }}
              >
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 10,
                    color: "#B8943F",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  Booking Policy
                </div>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    color: "rgba(232,224,208,0.65)",
                    lineHeight: 1.75,
                    fontWeight: 300,
                  }}
                >
                  A{" "}
                  <strong style={{ color: "#E8E0D0", fontWeight: 500 }}>
                    R50 non-refundable deposit
                  </strong>{" "}
                  is required when booking. This protects our drivers from
                  wasted trips when no one is home. The deposit is deducted from
                  your final bill upon delivery.
                </p>
              </div>

              <div
                style={{
                  marginTop: 24,
                  background: "rgba(29,106,106,0.1)",
                  border: "1px solid rgba(29,106,106,0.25)",
                  padding: "18px 22px",
                }}
              >
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 10,
                    color: "#1D6A6A",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  Pro Tip
                </div>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    color: "rgba(232,224,208,0.55)",
                    lineHeight: 1.7,
                    fontWeight: 300,
                  }}
                >
                  WhatsApp us your address and basket size for the fastest
                  booking confirmation.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal variant="slide-right" delay={1}>
            <div>
              <h3
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 26,
                  fontWeight: 300,
                  color: "#E8E0D0",
                  marginBottom: 40,
                }}
              >
                Request a Pickup
              </h3>

              {sent ? (
                <div
                  style={{
                    padding: "60px 32px",
                    textAlign: "center",
                    border: "1px solid rgba(29,106,106,0.4)",
                    background: "rgba(29,106,106,0.07)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontSize: 52,
                      color: "#1D6A6A",
                      marginBottom: 18,
                    }}
                  >
                    ✓
                  </div>
                  <h4
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontSize: 22,
                      color: "#E8E0D0",
                      fontWeight: 300,
                      marginBottom: 10,
                    }}
                  >
                    Request Sent!
                  </h4>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 13,
                      color: "#7A7060",
                      fontWeight: 300,
                    }}
                  >
                    We'll confirm your slot and send payment details for the R50
                    deposit shortly.
                  </p>
                </div>
              ) : (
                <>
                  {FIELDS.map(({ key, label, ph, type }) => (
                    <div key={key} style={{ marginBottom: 20 }}>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: 10,
                          fontWeight: 500,
                          color: "#555",
                          marginBottom: 8,
                          textTransform: "uppercase",
                          letterSpacing: "0.16em",
                        }}
                      >
                        {label}
                      </label>
                      <input
                        type={type}
                        placeholder={ph}
                        value={form[key]}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, [key]: e.target.value }))
                        }
                        style={{
                          width: "100%",
                          padding: "14px 16px",
                          border: "1px solid rgba(255,255,255,0.1)",
                          background: "rgba(255,255,255,0.04)",
                          color: "#E8E0D0",
                          fontSize: 14,
                          transition: "all 0.2s",
                          fontWeight: 300,
                        }}
                      />
                    </div>
                  ))}

                  <div style={{ marginBottom: 28 }}>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 10,
                        fontWeight: 500,
                        color: "#555",
                        marginBottom: 8,
                        textTransform: "uppercase",
                        letterSpacing: "0.16em",
                      }}
                    >
                      Message
                    </label>
                    <textarea
                      placeholder="Your address, basket size, preferred pickup time..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      rows={4}
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        border: "1px solid rgba(255,255,255,0.1)",
                        background: "rgba(255,255,255,0.04)",
                        color: "#E8E0D0",
                        fontSize: 14,
                        resize: "vertical",
                        transition: "all 0.2s",
                        fontWeight: 300,
                      }}
                    />
                  </div>

                  {/* Deposit checkbox */}
                  <div
                    onClick={() => setAgreed(!agreed)}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 14,
                      marginBottom: 28,
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        border: `2px solid ${agreed ? "#1D6A6A" : "rgba(255,255,255,0.2)"}`,
                        background: agreed ? "#1D6A6A" : "transparent",
                        flexShrink: 0,
                        marginTop: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.2s",
                      }}
                    >
                      {agreed && (
                        <span
                          style={{
                            color: "#fff",
                            fontSize: 11,
                            fontWeight: 700,
                            lineHeight: 1,
                          }}
                        >
                          ✓
                        </span>
                      )}
                    </div>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 12,
                        color: "rgba(232,224,208,0.55)",
                        lineHeight: 1.7,
                        fontWeight: 300,
                      }}
                    >
                      I understand a{" "}
                      <strong style={{ color: "#B8943F", fontWeight: 500 }}>
                        R50 non-refundable deposit
                      </strong>{" "}
                      is required to confirm my booking. This will be deducted
                      from my total bill on delivery.
                    </p>
                  </div>

                  {err && (
                    <div
                      style={{
                        marginBottom: 18,
                        padding: "12px 16px",
                        background: "rgba(184,92,56,0.1)",
                        border: "1px solid rgba(184,92,56,0.3)",
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: 12,
                          color: "#B85C38",
                          fontWeight: 300,
                        }}
                      >
                        {err}
                      </p>
                    </div>
                  )}

                  <button
                    className="btn-teal"
                    onClick={submit}
                    style={{ width: "100%", fontSize: 12, padding: "16px" }}
                  >
                    Confirm & Request Pickup
                  </button>
                </>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
