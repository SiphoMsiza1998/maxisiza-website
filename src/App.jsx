import "./index.css";
import Navbar    from "./components/Navbar";
import Hero      from "./components/Hero";
import Services  from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import Pricing   from "./components/Pricing";
import WhyUs     from "./components/WhyUs";
import Contact   from "./components/Contact";
import Footer    from "./components/Footer";

export default function App() {
  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior:"smooth" });
  };
  return (
    <div style={{ overflowX:"hidden" }}>
      <Navbar scrollTo={scrollTo} />
      <Hero   scrollTo={scrollTo} />
      <Services />
      <HowItWorks />
      <Pricing scrollTo={scrollTo} />
      <WhyUs />
      <Contact />
      <Footer scrollTo={scrollTo} />
    </div>
  );
}
