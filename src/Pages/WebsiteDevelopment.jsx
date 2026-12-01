import { Code2, MonitorSmartphone, ShoppingCart, Gauge, ShieldCheck, CheckCircle2 } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";
import "./service-pages.css";

const services = [
  { icon: MonitorSmartphone, title: "Business Websites", text: "Professional, responsive websites designed to build trust and generate leads." },
  { icon: ShoppingCart, title: "E-commerce Development", text: "Online stores with product pages, shopping carts, and payment integrations." },
  { icon: Gauge, title: "Performance Optimization", text: "Improve loading speed, mobile usability, and the browsing experience." },
  { icon: ShieldCheck, title: "Maintenance & Security", text: "Keep your website updated, protected, backed up, and reliable." },
];

const process = [
  "Requirement discovery and project planning",
  "Wireframes, design direction, and user experience",
  "Responsive development and functionality",
  "Testing, optimization, and final launch",
];

export default function WebsiteDevelopment() {
  return (
    <>
      <section className="service-hero service-hero--web">
        <div className="container service-hero__content">
          <span className="eyebrow">DIGITAL EXPERIENCES THAT WORK</span>
          <h1>Website Development Services</h1>
          <p>We create responsive, professional, and goal-driven websites that help businesses build trust, generate leads, and grow online.</p>
          <a href="#web-services" className="btn btn--primary">Explore Web Services</a>
        </div>
        <div className="service-orb service-orb--one" />
        <div className="service-orb service-orb--two" />
      </section>

      <section className="section" id="web-services">
        <div className="container">
          <SectionTitle eyebrow="WHAT WE BUILD" title="A website built around your business goals" text="From company websites to complete e-commerce platforms, we combine design, usability, performance, and maintainability." />
          <div className="service-card-grid">
            {services.map(({ icon: Icon, title, text }) => (
              <article className="premium-service-card" key={title}>
                <div className="service-icon"><Icon size={25} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container service-split">
          <div>
            <span className="eyebrow">OUR DEVELOPMENT APPROACH</span>
            <h2>From concept to launch</h2>
            <p>We follow a clear development process aligned with your brand, audience, and business needs.</p>
            <ul className="service-check-list">
              {process.map((item) => <li key={item}><CheckCircle2 size={19} />{item}</li>)}
            </ul>
          </div>
          <div className="service-visual service-visual--web"><Code2 size={54} /><span>Clean code. Clear structure. Better experiences.</span></div>
        </div>
      </section>
      <CTA />
    </>
  );
}
