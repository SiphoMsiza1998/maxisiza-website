import { IMAGES } from "../constants";

export default function Hero({ scrollTo }) {
  return (
    <section id="home" style={{ minHeight:"100vh", position:"relative", overflow:"hidden", display:"flex", flexDirection:"column", background:"#111" }}>

      {/* Background photo */}
      <div style={{ position:"absolute", inset:0 }}>
        <img className="hero-zoom" src={IMAGES.hero} alt="MaxiSiza Laundry"
          style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 30%", display:"block" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(110deg, rgba(17,17,17,0.88) 0%, rgba(17,17,17,0.65) 50%, rgba(17,17,17,0.3) 100%)" }} />
        {/* Teal tint strip bottom */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:"linear-gradient(90deg, #1D6A6A, #B85C38, #B8943F)" }} />
      </div>

      {/* Content */}
      <div style={{ position:"relative", zIndex:1, maxWidth:1320, margin:"0 auto", padding:"0 48px", flex:1, display:"flex", alignItems:"center", paddingTop:96, paddingBottom:100 }}>
        <div style={{ maxWidth:680 }}>

          {/* Eyebrow */}
          <div className="hero-badge" style={{ display:"flex", alignItems:"center", gap:10, marginBottom:40 }}>
            <span className="pulse-dot" style={{ width:7, height:7, borderRadius:"50%", background:"#1D6A6A", flexShrink:0 }} />
            <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"rgba(232,224,208,0.75)", letterSpacing:"0.2em", textTransform:"uppercase" }}>Serving Malmesbury · Cape Town & Surrounds</span>
          </div>

          {/* Headline */}
          <h1 className="hero-title-anim" style={{ fontFamily:"'Fraunces', serif", fontWeight:300, fontSize:"clamp(3.2rem,7.5vw,6.5rem)", lineHeight:1.02, color:"#F8F6F2", marginBottom:30, letterSpacing:"-0.015em" }}>
            We Pick Up.<br />
            <em style={{ fontStyle:"italic", color:"#E8E0D0" }}>We Wash.</em><br />
            We Deliver.
          </h1>

          {/* Subtitle */}
          <p className="hero-sub-anim" style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:300, fontSize:16, color:"rgba(232,224,208,0.7)", lineHeight:1.8, maxWidth:460, marginBottom:48, letterSpacing:"0.01em" }}>
            Premium laundry care brought to your door. From everyday washing to delicate duvets — handled with precision and a fresh finish.
          </p>

          {/* CTAs */}
          <div className="hero-btns hero-btns-anim" style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
            <button className="btn-sand" onClick={() => scrollTo("contact")}><span>Book a Pickup</span></button>
            <button className="btn-ghost" onClick={() => scrollTo("pricing")}>View Pricing</button>
          </div>

          {/* Stats */}
          <div className="hero-stats-anim" style={{ display:"flex", gap:0, marginTop:80, paddingTop:40, borderTop:"1px solid rgba(232,224,208,0.12)", flexWrap:"wrap" }}>
            {[["R80", "Starting Price"], ["24h", "Turnaround"], ["Free", "Pickup & Delivery"], ["5★", "Rated Service"]].map(([val, label], i) => (
              <div key={label} style={{ paddingRight:48, borderRight: i < 3 ? "1px solid rgba(232,224,208,0.1)" : "none", paddingLeft: i > 0 ? 48 : 0, marginBottom:16 }}>
                <div style={{ fontFamily:"'Fraunces', serif", fontWeight:400, fontSize:32, color:"#F8F6F2", lineHeight:1 }}>{val}</div>
                <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:"rgba(232,224,208,0.45)", marginTop:8, letterSpacing:"0.16em", textTransform:"uppercase" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div className="badge-anim-1 hide-mobile" style={{ position:"absolute", bottom:80, right:64, zIndex:2, background:"rgba(248,246,242,0.96)", backdropFilter:"blur(16px)", padding:"20px 28px", boxShadow:"0 20px 60px rgba(0,0,0,0.25)" }}>
        <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:"#1D6A6A", letterSpacing:"0.16em", textTransform:"uppercase", marginBottom:6 }}>Booking Policy</div>
        <div style={{ fontFamily:"'Fraunces', serif", fontSize:22, fontWeight:400, color:"#111", lineHeight:1 }}>R50 Deposit</div>
        <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"#7A7060", marginTop:4, fontWeight:300 }}>Secures your pickup slot</div>
      </div>

      <div className="badge-anim-2 hide-mobile" style={{ position:"absolute", top:130, right:64, zIndex:2, background:"#1D6A6A", padding:"14px 22px", boxShadow:"0 8px 28px rgba(29,106,106,0.45)" }}>
        <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:10, color:"rgba(255,255,255,0.7)", letterSpacing:"0.16em", textTransform:"uppercase" }}>Now Open</div>
        <div style={{ fontFamily:"'Fraunces', serif", fontSize:16, color:"#fff", fontWeight:400, marginTop:3 }}>Mon – Sat</div>
      </div>

      {/* Scroll cue */}
      <div style={{ position:"absolute", bottom:36, left:"50%", transform:"translateX(-50%)", zIndex:2, display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
        <div style={{ width:1, height:48, background:"linear-gradient(to bottom, rgba(232,224,208,0.5), transparent)" }} />
        <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:9, color:"rgba(232,224,208,0.35)", letterSpacing:"0.22em", textTransform:"uppercase" }}>Scroll</span>
      </div>
    </section>
  );
}
