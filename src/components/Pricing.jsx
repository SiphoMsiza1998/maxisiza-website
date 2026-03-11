import { PRICING_DATA } from "../constants";
import ScrollReveal from "./AnimatedSection";

export default function Pricing({ scrollTo }) {
  return (
    <section id="pricing" style={{ background:"#E8E0D0", padding:"128px 0" }}>
      <div style={{ maxWidth:1320, margin:"0 auto", padding:"0 48px" }}>

        {/* Header */}
        <ScrollReveal variant="fade-up">
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:80, flexWrap:"wrap", gap:28 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
                <div style={{ width:40, height:1, background:"#B85C38" }} />
                <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"#B85C38", letterSpacing:"0.22em", textTransform:"uppercase" }}>Transparent Pricing</span>
              </div>
              <h2 className="section-title" style={{ fontFamily:"'Fraunces', serif", fontSize:"3.2rem", fontWeight:300, color:"#111", lineHeight:1.08 }}>
                Simple, Fair Prices
              </h2>
            </div>
            {/* Deposit callout */}
            <div style={{ background:"#111", padding:"20px 28px", maxWidth:320 }}>
              <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:"#1D6A6A", letterSpacing:"0.18em", textTransform:"uppercase", marginBottom:8 }}>Booking Policy</div>
              <div style={{ fontFamily:"'Fraunces', serif", fontSize:20, color:"#E8E0D0", fontWeight:300, marginBottom:6 }}>R50 Upfront Deposit</div>
              <p style={{ fontFamily:"'DM Sans', sans-serif", fontSize:12, color:"#7A7060", lineHeight:1.7, fontWeight:300 }}>
                Non-refundable. Protects our drivers from missed pickups — deducted from your final bill.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Pricing cards */}
        <div className="pricing-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
          {PRICING_DATA.map((cat, i) => (
            <ScrollReveal key={i} variant="fade-up" delay={(i % 3) + 1}>
              <div className="price-card" style={{ background:"#F8F6F2", overflow:"hidden", boxShadow:"0 2px 20px rgba(0,0,0,0.06)", height:"100%" }}>
                <div style={{ height:4, background:cat.accent }} />
                <div style={{ padding:"28px 30px 34px" }}>
                  <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:cat.accent, letterSpacing:"0.18em", textTransform:"uppercase", marginBottom:10 }}>Service</div>
                  <h3 style={{ fontFamily:"'Fraunces', serif", fontSize:18, fontWeight:400, color:"#111", marginBottom:24, lineHeight:1.25 }}>{cat.category}</h3>
                  <div style={{ borderTop:"1px solid #E8E0D0", paddingTop:20 }}>
                    {cat.items.map((item, j) => (
                      <div key={j} style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", padding:"11px 0", borderBottom: j < cat.items.length - 1 ? "1px solid #EDE6D6" : "none" }}>
                        <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:13, color:"#7A7060", fontWeight:300 }}>{item.name}</span>
                        <span style={{ fontFamily:"'Fraunces', serif", fontWeight:400, fontSize:22, color:"#111" }}>{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Add-on + CTA */}
        <ScrollReveal variant="fade-up" delay={2}>
          <div style={{ marginTop:40, display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }} className="grid-2">
            <div style={{ background:"#111", padding:"36px 40px", display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
              <div>
                <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:"#B8943F", letterSpacing:"0.18em", textTransform:"uppercase", marginBottom:12 }}>Add-On</div>
                <h3 style={{ fontFamily:"'Fraunces', serif", fontSize:24, fontWeight:300, color:"#E8E0D0", marginBottom:10 }}>Comfort Sta-Soft — <em>R15</em></h3>
                <p style={{ fontFamily:"'DM Sans', sans-serif", color:"#7A7060", fontSize:13, fontWeight:300, lineHeight:1.7 }}>Keep clothes smelling fresh and feeling beautifully soft.</p>
              </div>
            </div>
            <div style={{ background:"#1D6A6A", padding:"36px 40px", display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
              <div>
                <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:"rgba(232,224,208,0.6)", letterSpacing:"0.18em", textTransform:"uppercase", marginBottom:12 }}>Ready?</div>
                <h3 style={{ fontFamily:"'Fraunces', serif", fontSize:24, fontWeight:300, color:"#F8F6F2", marginBottom:10 }}>Book Your Pickup Today</h3>
                <p style={{ fontFamily:"'DM Sans', sans-serif", color:"rgba(232,224,208,0.65)", fontSize:13, fontWeight:300, lineHeight:1.7, marginBottom:24 }}>R50 deposit secures your slot. Balance paid on delivery.</p>
              </div>
              <button className="btn-sand" onClick={() => scrollTo("contact")} style={{ alignSelf:"flex-start" }}>Book Now</button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
