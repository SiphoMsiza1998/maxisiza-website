import ScrollReveal from "./AnimatedSection";

/* ── Inline SVG icons — no external dependency ─────────────────── */
const IconPhone = ({ size = 32, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.22 2 2 0 012.1 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
  </svg>
);
const IconTruck = ({ size = 32, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="1"/>
    <path d="M16 8h4l3 4v4h-7V8z"/>
    <circle cx="5.5" cy="18.5" r="2.5"/>
    <circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);
const IconDroplets = ({ size = 32, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
    <path d="M12 6v6l4 2"/>
    <path d="M7 7c.34-.85.82-1.62 1.4-2.3"/>
  </svg>
);
const IconSparkles = ({ size = 32, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/>
    <path d="M19 3l.75 2.25L22 6l-2.25.75L19 9l-.75-2.25L16 6l2.25-.75z"/>
    <path d="M5 15l.75 2.25L8 18l-2.25.75L5 21l-.75-2.25L2 18l2.25-.75z"/>
  </svg>
);
const IconHome = ({ size = 32, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9,22 9,12 15,12 15,22"/>
  </svg>
);

const STEPS = [
  {
    num: "01",
    title: "Book & Pay Deposit",
    desc:  "Call or WhatsApp us to schedule your pickup. A R50 non-refundable deposit confirms your slot.",
    Icon:  IconPhone,
    accent: "#1D6A6A",
    bg:    "rgba(29,106,106,0.12)",
    border:"rgba(29,106,106,0.3)",
  },
  {
    num: "02",
    title: "We Collect",
    desc:  "Our driver arrives at your door at the agreed time and collects your laundry basket.",
    Icon:  IconTruck,
    accent: "#B85C38",
    bg:    "rgba(184,92,56,0.12)",
    border:"rgba(184,92,56,0.3)",
  },
  {
    num: "03",
    title: "We Wash",
    desc:  "Expert washing, drying, folding or ironing — handled with care and the right technique.",
    Icon:  IconDroplets,
    accent: "#B8943F",
    bg:    "rgba(184,148,63,0.12)",
    border:"rgba(184,148,63,0.3)",
  },
  {
    num: "04",
    title: "We Return Clean",
    desc:  "Fresh, clean laundry is delivered back to your door, neatly folded or ironed.",
    Icon:  IconHome,
    accent: "#1D6A6A",
    bg:    "rgba(29,106,106,0.12)",
    border:"rgba(29,106,106,0.3)",
  },
];

const WHY_ICONS = [
  {
    Icon: ({ color }) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title:"Trusted & Secure",
    desc: "Your items are tracked from pickup to delivery and handled with full accountability.",
    accent:"#1D6A6A",
  },
  {
    Icon: ({ color }) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12,6 12,12 16,14"/>
      </svg>
    ),
    title:"Fast Turnaround",
    desc: "Same or next-day service as standard — because you need fresh clothes, not a wait.",
    accent:"#B85C38",
  },
  {
    Icon: ({ color }) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    ),
    title:"Care for Every Fabric",
    desc: "We match the right temperature, detergent and technique to each garment type.",
    accent:"#B8943F",
  },
  {
    Icon: ({ color }) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
      </svg>
    ),
    title:"Easy Booking",
    desc: "Call or WhatsApp — no apps, no accounts. Booking takes under 2 minutes.",
    accent:"#1D6A6A",
  },
  {
    Icon: ({ color }) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9,22 9,12 15,12 15,22"/>
      </svg>
    ),
    title:"Door-to-Door Service",
    desc: "Free pickup and delivery included with every booking — no extra charges.",
    accent:"#B85C38",
  },
  {
    Icon: ({ color }) => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
        <path d="M8 12l3 3 5-5"/>
      </svg>
    ),
    title:"Quality Guaranteed",
    desc: "If you're not happy, we'll rewash at no charge. Your satisfaction is our priority.",
    accent:"#B8943F",
  },
];

export default function HowItWorks() {
  return (
    <section id="about" style={{ background:"#111", padding:"128px 0", overflow:"hidden" }}>
      <div style={{ maxWidth:1320, margin:"0 auto", padding:"0 48px" }}>

        {/* ── Section header ────────────────────────────────── */}
        <ScrollReveal variant="fade-up">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, marginBottom:80, alignItems:"end" }} className="grid-2">
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
                <div style={{ width:40, height:1, background:"#1D6A6A" }} />
                <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"#1D6A6A", letterSpacing:"0.22em", textTransform:"uppercase" }}>Simple Process</span>
              </div>
              <h2 className="section-title" style={{ fontFamily:"'Fraunces', serif", fontSize:"3.2rem", fontWeight:300, color:"#E8E0D0", lineHeight:1.08 }}>
                How MaxiSiza<br /><em>Works</em>
              </h2>
            </div>
            <div style={{ alignSelf:"end" }}>
              <p style={{ fontFamily:"'DM Sans', sans-serif", fontSize:14, color:"#7A7060", lineHeight:1.85, fontWeight:300, marginBottom:18 }}>
                Four effortless steps from your front door to fresh laundry and back again.
              </p>
              <div style={{ background:"rgba(29,106,106,0.12)", border:"1px solid rgba(29,106,106,0.3)", padding:"14px 18px", display:"flex", alignItems:"flex-start", gap:12 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1D6A6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, marginTop:2 }}>
                  <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
                </svg>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontSize:12, color:"rgba(232,224,208,0.65)", lineHeight:1.7, fontWeight:300 }}>
                  <strong style={{ color:"#E8E0D0", fontWeight:500 }}>R50 deposit required</strong> — non-refundable, collected at booking to secure your slot.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* ── 4 Steps with icon cards ───────────────────────── */}
        <div className="steps-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:3, marginBottom:80 }}>
          {STEPS.map((step, i) => (
            <ScrollReveal key={i} variant="fade-up" delay={i + 1}>
              <div style={{ background:"#1A1A1A", padding:"36px 28px 32px", height:"100%", position:"relative", overflow:"hidden", borderTop:`3px solid ${step.accent}` }}>
                {/* Big faint number */}
                <div style={{ position:"absolute", top:-8, right:12, fontFamily:"'Fraunces', serif", fontSize:80, fontWeight:300, color:"rgba(232,224,208,0.05)", lineHeight:1, pointerEvents:"none", userSelect:"none" }}>
                  {step.num}
                </div>

                {/* Icon circle */}
                <div style={{ width:60, height:60, borderRadius:"50%", background:step.bg, border:`1.5px solid ${step.border}`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:24 }}>
                  <step.Icon size={26} color={step.accent} />
                </div>

                <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:step.accent, letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:10 }}>
                  Step {step.num}
                </div>
                <h3 style={{ fontFamily:"'Fraunces', serif", fontSize:18, fontWeight:400, color:"#E8E0D0", marginBottom:12, lineHeight:1.2 }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontSize:12, color:"#555", lineHeight:1.75, fontWeight:300 }}>
                  {step.desc}
                </p>

                {/* Connector arrow (not on last) */}
                {i < 3 && (
                  <div style={{ position:"absolute", top:"50%", right:-14, transform:"translateY(-50%)", zIndex:10, display:"flex", alignItems:"center" }} className="hide-mobile">
                    <div style={{ width:28, height:1, background:`${step.accent}60` }} />
                    <div style={{ width:0, height:0, borderTop:"5px solid transparent", borderBottom:"5px solid transparent", borderLeft:`6px solid ${step.accent}60` }} />
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── Why Us icon grid ──────────────────────────────── */}
        <ScrollReveal variant="fade-up">
          <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:48 }}>
            <div style={{ width:40, height:1, background:"#B85C38" }} />
            <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"#B85C38", letterSpacing:"0.22em", textTransform:"uppercase" }}>Why Choose MaxiSiza</span>
          </div>
        </ScrollReveal>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }} className="grid-3">
          {WHY_ICONS.map(({ Icon, title, desc, accent }, i) => (
            <ScrollReveal key={i} variant="scale-up" delay={(i % 3) + 1}>
              <div style={{ background:"#1A1A1A", padding:"28px 26px 30px", borderLeft:`3px solid ${accent}`, height:"100%" }}>
                <div style={{ width:48, height:48, borderRadius:12, background:`${accent}18`, border:`1px solid ${accent}30`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:18 }}>
                  <Icon color={accent} />
                </div>
                <h4 style={{ fontFamily:"'Fraunces', serif", fontSize:16, fontWeight:400, color:"#E8E0D0", marginBottom:8, lineHeight:1.2 }}>{title}</h4>
                <p style={{ fontFamily:"'DM Sans', sans-serif", fontSize:12, color:"#555", lineHeight:1.75, fontWeight:300 }}>{desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
