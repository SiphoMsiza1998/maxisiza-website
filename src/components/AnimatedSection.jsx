import { useState, useEffect, useRef } from "react";

export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold: options.threshold ?? 0.1, rootMargin: options.rootMargin ?? "0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, isVisible];
}

export default function ScrollReveal({ children, variant = "fade-up", delay = 0, className = "", style = {} }) {
  const [ref, isVisible] = useScrollReveal();
  const delayClass = delay > 0 ? `delay-${Math.min(delay, 6)}` : "";
  return (
    <div ref={ref} className={`scroll-hidden ${variant} ${isVisible ? "is-visible" : ""} ${delayClass} ${className}`} style={style}>
      {children}
    </div>
  );
}
