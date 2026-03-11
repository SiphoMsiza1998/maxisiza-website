import { NAV_LINKS } from "../constants";
import ScrollReveal from "./AnimatedSection";

const FOOTER_SVCS = [
  "Wash & Fold",
  "Wash & Iron",
  "Stain Removal",
  "Blankets & Duvets",
  "Bedding Sets",
  "Free Delivery",
];

export default function Footer({ scrollTo }) {
  return (
    <footer
      style={{
        background: "#0A0A0A",
        padding: "80px 0 40px",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 48px" }}>
        <ScrollReveal variant="fade-up">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2.2fr 1fr 1fr",
              gap: 48,
              marginBottom: 64,
              paddingBottom: 64,
              borderBottom: "1px solid rgba(255,255,255,0.05)",
            }}
            className="grid-3"
          >
            {/* Brand */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "2px solid #1D6A6A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: "#1D6A6A",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontWeight: 400,
                    fontSize: 18,
                    color: "#E8E0D0",
                    letterSpacing: "0.01em",
                  }}
                >
                  MaxiSiza
                </div>
              </div>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "#333",
                  fontSize: 13,
                  lineHeight: 1.85,
                  maxWidth: 280,
                  fontWeight: 300,
                  marginBottom: 28,
                }}
              >
                Premium laundry care with free pickup and delivery across
                Malmesbury and Cape Town.
              </p>
              <div style={{ marginBottom: 6 }}>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 10,
                    color: "#1D6A6A",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  Call / WhatsApp
                </div>
                {["078 034 XXXX", "078 564 XXXX"].map((n) => (
                  <div
                    key={n}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 13,
                      color: "#555",
                      fontWeight: 300,
                      marginBottom: 4,
                    }}
                  >
                    {n}
                  </div>
                ))}
              </div>
              {/* Deposit reminder */}
              <div
                style={{
                  marginTop: 20,
                  padding: "12px 16px",
                  background: "rgba(184,148,63,0.08)",
                  border: "1px solid rgba(184,148,63,0.2)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 11,
                    color: "#B8943F",
                    fontWeight: 300,
                  }}
                >
                  R50 deposit required to book · Non-refundable
                </span>
              </div>
            </div>

            {/* Nav */}
            <div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  color: "#E8E0D0",
                  fontSize: 11,
                  marginBottom: 24,
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                }}
              >
                Navigation
              </div>
              {NAV_LINKS.map((l) => (
                <div
                  key={l}
                  onClick={() => scrollTo(l)}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    color: "#333",
                    cursor: "pointer",
                    marginBottom: 14,
                    transition: "color 0.2s",
                    fontWeight: 300,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#E8E0D0")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
                >
                  {l}
                </div>
              ))}
            </div>

            {/* Services */}
            <div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  color: "#E8E0D0",
                  fontSize: 11,
                  marginBottom: 24,
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                }}
              >
                Services
              </div>
              {FOOTER_SVCS.map((s) => (
                <div
                  key={s}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    color: "#333",
                    marginBottom: 14,
                    fontWeight: 300,
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-in" delay={1}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                color: "#222",
                fontWeight: 300,
              }}
            >
              © 2024 MaxiSiza Laundry Services. All rights reserved.
            </div>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 14,
                color: "#222",
                fontStyle: "italic",
              }}
            >
              Clean clothes, delivered.
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
