import { Camera, ShieldCheck, Smartphone, Eye, CheckCircle2 } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";
import "./service-pages.css";

const services = [
  { icon: Camera, title: "CCTV Camera Installation", text: "Plan and install camera systems for homes, offices, shops, and commercial spaces." },
  { icon: ShieldCheck, title: "Security System Planning", text: "Assess important areas and recommend a practical surveillance setup with suitable placement." },
  { icon: Smartphone, title: "Remote Monitoring", text: "Support compatible remote viewing solutions for authorized users on connected devices." },
  { icon: Eye, title: "Maintenance & Support", text: "Support system checks, troubleshooting, and maintenance for dependable operation." },
];

const process = [
  "Site assessment and security requirements",
  "Camera placement and system planning",
  "Installation, configuration, and testing",
  "User guidance and maintenance support",
];

export default function CameraSurveillanceServices() {
  return (
    <main className="camera-surveillance-page">
      <section className="service-hero service-hero--security">
        <div className="container service-hero__content">
          <span className="eyebrow">SMARTER VISIBILITY. BETTER AWARENESS.</span>
          <h1>Camera Surveillance Services</h1>
          <p>Improve visibility around your property with professionally planned surveillance solutions for residential and business environments.</p>
          <a href="#surveillance-services" className="btn btn--primary">Explore Surveillance Services</a>
        </div>
        <div className="service-orb service-orb--one" />
        <div className="service-orb service-orb--two" />
      </section>

      <section className="section" id="surveillance-services">
        <div className="container">
          <SectionTitle eyebrow="SECURITY & SURVEILLANCE" title="A surveillance setup designed for your space" text="We help you understand your requirements and plan a system focused on visibility, usability, and dependable operation." />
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
            <span className="eyebrow">OUR PROCESS</span>
            <h2>Coverage, configuration, and confidence</h2>
            <p>Every property has different requirements. We use a practical process to help ensure the system is planned and configured appropriately.</p>
            <ul className="service-check-list">
              {process.map((item) => <li key={item}><CheckCircle2 size={19} />{item}</li>)}
            </ul>
          </div>
          <div className="service-visual service-visual--security"><Camera size={54} /><span>Designed for clearer visibility and easier monitoring.</span></div>
        </div>
      </section>
      <CTA />
    </main>
  );
}

