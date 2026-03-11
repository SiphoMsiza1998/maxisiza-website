import { useState, useEffect } from "react";
import { NAV_LINKS } from "../constants";

export default function Navbar({ scrollTo }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (l) => { scrollTo(l); setOpen(false); };

  const navBg = scrolled ? "rgba(248,246,242,0.97)" : "transparent";
  const linkColor = scrolled ? "#111111" : "#F8F6F2";
  const border = scrolled ? "1px solid rgba(0,0,0,0.07)" : "none";

  return (
    <nav className="nav-animate" style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000, background:navBg, backdropFilter:scrolled?"blur(18px)":"none", borderBottom:border, transition:"all 0.4s ease" }}>
      <div style={{ maxWidth:1320, margin:"0 auto", padding:"0 40px", display:"flex", alignItems:"center", justifyContent:"space-between", height:72 }}>

        {/* Logo */}
        <div onClick={() => go("home")} style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ position:"relative", width:38, height:38 }}>
            <div style={{ width:38, height:38, borderRadius:"50%", border:`2px solid ${scrolled ? "#1D6A6A" : "rgba(232,224,208,0.6)"}`, display:"flex", alignItems:"center", justifyContent:"center", transition:"border-color 0.4s" }}>
              <div style={{ width:10, height:10, borderRadius:"50%", background: scrolled ? "#1D6A6A" : "#E8E0D0", transition:"background 0.4s" }} />
            </div>
          </div>
          <div>
            <div style={{ fontFamily:"'Fraunces', serif", fontWeight:400, fontSize:19, color:linkColor, lineHeight:1, letterSpacing:"0.01em", transition:"color 0.4s" }}>MaxiSiza</div>
            <div style={{ fontFamily:"'DM Sans', sans-serif", fontSize:9, color: scrolled ? "#7A7060" : "rgba(232,224,208,0.6)", letterSpacing:"0.22em", textTransform:"uppercase", marginTop:2, transition:"color 0.4s" }}>Laundry Services</div>
          </div>
        </div>

        {/* Desktop */}
        <div className="hide-mobile" style={{ display:"flex", gap:40, alignItems:"center" }}>
          {NAV_LINKS.map(l => (
            <span key={l} className="nav-link" onClick={() => go(l)} style={{ fontFamily:"'DM Sans', sans-serif", fontWeight:400, fontSize:13, color:linkColor, letterSpacing:"0.06em", transition:"color 0.4s" }}>{l}</span>
          ))}
          <button className="btn-ink" onClick={() => go("contact")} style={{ padding:"10px 22px", fontSize:11 }}><span>Book Now</span></button>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="show-mobile"
          style={{ display:"none", background:"none", border:"none", cursor:"pointer", flexDirection:"column", gap:5, padding:4, alignItems:"flex-end" }}>
          {[24, 16, 20].map((w, i) => (
            <div key={i} style={{ width: open ? 24 : w, height:1.5, background:linkColor, borderRadius:2, transition:"all 0.35s", transform: open && i===0 ? "rotate(45deg) translate(4px,4px)" : open && i===2 ? "rotate(-45deg) translate(4px,-4px)" : "none", opacity: open && i===1 ? 0 : 1 }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div style={{ maxHeight: open ? 380 : 0, overflow:"hidden", transition:"max-height 0.4s ease", background:"#F8F6F2", borderTop: open ? "1px solid rgba(0,0,0,0.06)" : "none" }}>
        {NAV_LINKS.map(l => (
          <div key={l} onClick={() => go(l)} style={{ padding:"17px 40px", fontFamily:"'DM Sans', sans-serif", fontSize:15, color:"#111", cursor:"pointer", borderBottom:"1px solid rgba(0,0,0,0.04)", letterSpacing:"0.04em" }}>{l}</div>
        ))}
        <div style={{ padding:"20px 40px" }}>
          <button className="btn-ink" onClick={() => go("contact")} style={{ width:"100%" }}><span>Book Now</span></button>
        </div>
      </div>
    </nav>
  );
}
