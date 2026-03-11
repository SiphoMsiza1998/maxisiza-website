import ScrollReveal, { useScrollReveal } from "./AnimatedSection";

const FEATURES = [
  { title:"Eco-Friendly Care",   desc:"Eco detergents available on request for sensitive skin and delicate fabrics.", accent:"#1D6A6A" },
  { title:"Fast Turnaround",     desc:"Same or next-day service — you're never waiting long for fresh clothes.",       accent:"#B85C38" },
  { title:"Secure Handling",     desc:"Every item is tracked from pickup to delivery, handled with full care.",        accent:"#B8943F" },
  { title:"Easy Booking",        desc:"Call or WhatsApp us directly — no apps, no accounts, no friction.",             accent:"#1D6A6A" },
];

function Bar({ label, val, accent, delay }) {
  const [ref, vis] = useScrollReveal();
  return (
    <div ref={ref} style={{ marginBottom:26 }}>
      <div style={{ display:"flex", justifyContent:"space-between", fontFamily:"'DM Sans', sans-serif", fontSize:12, marginBottom:10, color:"#2A2A2A", fontWeight:400 }}>
        <span>{label}</span>
        <span style={{ color:accent, fontWeight:500 }}>{val}%</span>
      </div>
      <div style={{ height:3, background:"#E8E0D0", borderRadius:2 }}>
        <div style={{ height:"100%", background:accent, borderRadius:2, width: vis ? `${val}%` : "0%", transition:`width 1.4s cubic-bezier(0.22,1,0.36,1) ${delay}ms` }} />
      </div>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section style={{ background:"#F8F6F2", padding:"128px 0", overflow:"hidden" }}>
      <div style={{ maxWidth:1320, margin:"0 auto", padding:"0 48px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:96, alignItems:"center" }} className="grid-2">

          {/* Left — photo + floating card */}
          <ScrollReveal variant="slide-left">
            <div style={{ position:"relative" }}>
              <img
                src="https://images.unsplash.com/photo-1567515004624-219c11d31f2e?w=900&q=85&auto=format&fit=crop"
                alt="Our team"
                style={{ width:"100%", height:560, objectFit:"cover", display:"block" }}
                loading="lazy"
                onError={e => {
                  // cascade through fallback images
                  const fallbacks = [
                    "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=900&q=85&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=900&q=85&auto=format&fit=crop",
                  ];
                  const current = e.target.src;
                  const next = fallbacks.find(f => f !== current);
                  if (next) { e.target.src = next; }
                  else { e.target.style.display="none"; e.target.parentElement.style.background="#D4C9B5"; }
                }}
              />
              {/* Floating stat */}
              <div style={{ position:"absolute", bottom:-32, right:-32, background:"#111", padding:"28px 34px", boxShadow:"0 24px 60px rgba(0,0,0,0.22)" }}>
                <div style={{ fontFamily:"'Fraunces', serif", fontWeight:400, fontSize:48, color:"#E8E0D0", lineHeight:1 }}>98%</div>
                <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:"#7A7060", letterSpacing:"0.16em", textTransform:"uppercase", marginTop:8 }}>Satisfied Customers</div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right */}
          <ScrollReveal variant="slide-right" delay={1}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
                <div style={{ width:40, height:1, background:"#1D6A6A" }} />
                <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"#1D6A6A", letterSpacing:"0.22em", textTransform:"uppercase" }}>Why Choose Us</span>
              </div>
              <h2 style={{ fontFamily:"'Fraunces', serif", fontSize:"2.8rem", fontWeight:300, color:"#111", marginBottom:20, lineHeight:1.1 }}>
                Laundry Done Right,<br /><em>Every Time</em>
              </h2>
              <p style={{ fontFamily:"'DM Sans', sans-serif", color:"#7A7060", fontSize:14, lineHeight:1.85, marginBottom:44, fontWeight:300 }}>
                Every garment is treated with precision. We match the right temperature, detergent and technique to each fabric — so your clothes come back looking their best.
              </p>

              {/* Features */}
              <div style={{ marginBottom:48 }}>
                {FEATURES.map(({ title, desc, accent }, i) => (
                  <div key={i} style={{ display:"flex", gap:18, marginBottom:24, paddingBottom:24, borderBottom:"1px solid #E8E0D0" }}>
                    <div style={{ width:32, height:32, borderRadius:"50%", background:accent, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
                      <span style={{ fontFamily:"'Fraunces', serif", fontSize:13, fontWeight:400, color:"#fff" }}>{i + 1}</span>
                    </div>
                    <div>
                      <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:13, fontWeight:500, color:"#111", marginBottom:4 }}>{title}</div>
                      <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:13, color:"#7A7060", lineHeight:1.7, fontWeight:300 }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bars */}
              <Bar label="Customer Satisfaction" val={98} accent="#1D6A6A" delay={0}   />
              <Bar label="On-Time Delivery"       val={96} accent="#B85C38" delay={180} />
              <Bar label="Stain Removal Success"  val={92} accent="#B8943F" delay={360} />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
