import { Search, Megaphone, BarChart3, Target, CheckCircle2 } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";
import "./service-pages.css";

const services = [
  { icon: Search, title: "Search Engine Optimization", text: "Improve visibility through keyword research, on-page optimization, technical SEO, and content planning." },
  { icon: Megaphone, title: "Social Media Marketing", text: "Build a consistent digital presence with creative content, campaign planning, and audience engagement." },
  { icon: Target, title: "Paid Advertising", text: "Plan and manage targeted Meta and Google campaigns around clear business objectives." },
  { icon: BarChart3, title: "Analytics & Reporting", text: "Track meaningful performance indicators and use insights to guide future marketing decisions." },
];

const process = [
  "Business and audience research",
  "Marketing strategy and campaign objectives",
  "Content, creative, and campaign execution",
  "Performance monitoring and ongoing improvement",
];

export default function DigitalMarketingServices() {
  return (
    <main className="digital-marketing-page">
      <section className="service-hero service-hero--marketing">
        <div className="container service-hero__content">
          <span className="eyebrow">MAKE YOUR BRAND MORE VISIBLE</span>
          <h1>Digital Marketing Services</h1>
          <p>Connect with the right audience through strategic digital marketing, engaging content, search visibility, and measurable campaigns.</p>
          <a href="#marketing-services" className="btn btn--primary">Explore Marketing Services</a>
        </div>
        <div className="service-orb service-orb--one" />
        <div className="service-orb service-orb--two" />
      </section>

      <section className="section" id="marketing-services">
        <div className="container">
          <SectionTitle eyebrow="MARKETING SOLUTIONS" title="Turn attention into meaningful business opportunities" text="We help businesses communicate clearly, reach relevant audiences, and improve their online presence." />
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
            <span className="eyebrow">STRATEGY FIRST</span>
            <h2>Marketing that starts with your goals</h2>
            <p>We build marketing activities around your audience, industry, budget, and desired outcomes.</p>
            <ul className="service-check-list">
              {process.map((item) => <li key={item}><CheckCircle2 size={19} />{item}</li>)}
            </ul>
          </div>
          <div className="service-visual service-visual--marketing"><Megaphone size={54} /><span>Reach the right audience with a focused strategy.</span></div>
        </div>
      </section>
      <CTA />
    </main>
  );
}


