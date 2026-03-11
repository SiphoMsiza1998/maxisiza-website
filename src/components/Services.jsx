import { SERVICES } from "../constants";
import ScrollReveal from "./AnimatedSection";

export default function Services() {
  const row1 = SERVICES.slice(0, 4);
  const row2 = SERVICES.slice(4);

  const Card = ({ s, i }) => (
    <ScrollReveal variant="fade-up" delay={(i % 4) + 1}>
      <div className="service-card" style={{ background:"#fff", overflow:"hidden", boxShadow:"0 2px 20px rgba(0,0,0,0.05)", cursor:"default", height:"100%" }}>
        {/* Image */}
        <div style={{ height:220, overflow:"hidden", position:"relative", background:"#E8E0D0" }}>
          <img
            className="card-img"
            src={s.image}
            alt={s.title}
            style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
            loading="lazy"
            onError={e => { e.target.style.display = "none"; e.target.parentElement.style.background = "#D4C9B5"; }}
          />
          <div style={{ position:"absolute", top:0, left:0, background:s.accent, padding:"6px 14px" }}>
            <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:9, color:"#fff", letterSpacing:"0.18em", textTransform:"uppercase" }}>{s.tag}</span>
          </div>
          <div style={{ position:"absolute", bottom:14, right:14, fontFamily:"'Fraunces', serif", fontSize:44, fontWeight:300, color:"rgba(255,255,255,0.18)", lineHeight:1, pointerEvents:"none" }}>
            {String(i + 1).padStart(2,"0")}
          </div>
        </div>
        {/* Text */}
        <div style={{ padding:"24px 26px 28px" }}>
          <div style={{ width:28, height:2, background:s.accent, marginBottom:13 }} />
          <h3 style={{ fontFamily:"'Fraunces', serif", fontSize:19, fontWeight:400, color:"#111", marginBottom:10, lineHeight:1.2 }}>{s.title}</h3>
          <p style={{ fontFamily:"'DM Sans', sans-serif", fontSize:13, color:"#7A7060", lineHeight:1.75, fontWeight:300 }}>{s.desc}</p>
        </div>
      </div>
    </ScrollReveal>
  );

  return (
    <section id="services" style={{ background:"#F8F6F2", padding:"128px 0" }}>
      <div style={{ maxWidth:1320, margin:"0 auto", padding:"0 48px" }}>

        {/* Header */}
        <ScrollReveal variant="fade-up">
          <div style={{ display:"grid", gridTemplateColumns:"1fr auto", alignItems:"flex-end", marginBottom:72, gap:32, flexWrap:"wrap" }} className="grid-2">
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
                <div style={{ width:40, height:1, background:"#1D6A6A" }} />
                <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:11, color:"#1D6A6A", letterSpacing:"0.22em", textTransform:"uppercase" }}>What We Offer</span>
              </div>
              <h2 className="section-title" style={{ fontFamily:"'Fraunces', serif", fontSize:"3.2rem", fontWeight:300, color:"#111", lineHeight:1.08 }}>
                Our Services
              </h2>
            </div>
            <p style={{ fontFamily:"'DM Sans', sans-serif", fontSize:14, color:"#7A7060", maxWidth:300, lineHeight:1.8, fontWeight:300, paddingBottom:8 }}>
              Professional care for every fabric — everyday wardrobes to the finest bedding.
            </p>
          </div>
        </ScrollReveal>

        {/* Row 1 — 4 cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:18, marginBottom:18 }} className="grid-3">
          {row1.map((s, i) => <Card key={i} s={s} i={i} />)}
        </div>

        {/* Row 2 — remaining cards centred */}
        <div style={{ display:"grid", gridTemplateColumns:`repeat(${row2.length},1fr)`, gap:18, maxWidth: row2.length < 4 ? `${row2.length * 25 + (row2.length - 1) * 1.5}%` : "100%", margin: row2.length < 4 ? "0 auto" : "0" }}>
          {row2.map((s, i) => <Card key={i + row1.length} s={s} i={i + row1.length} />)}
        </div>
      </div>
    </section>
  );
}
