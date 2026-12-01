
import {
  MapPin,
  Wifi,
  Coffee,
  Users,
  CheckCircle2,
  BriefcaseBusiness,
  Zap,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  Clock3,
  Building2,
  Images,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import CTA from "../components/CTA";
import './novamind.css';

export default function CoworkingSpace() {
  const features = [
    "Professional collaborative workspace",
    "High-speed internet",
    "Comfortable environment for freelancers and teams",
    "Networking opportunities",
    "Flexible workspace for focused productivity",
  ];

  const benefits = [
    {
      icon: Wifi,
      title: "High-Speed Internet",
      text: "Reliable connectivity for meetings, research, development, cloud applications, and everyday business operations.",
    },
    {
      icon: Coffee,
      title: "Comfortable Environment",
      text: "A modern and welcoming workspace designed to help you stay focused, comfortable, and productive.",
    },
    {
      icon: MapPin,
      title: "Prime Location",
      text: "A convenient professional workspace for freelancers, entrepreneurs, remote workers, and growing teams.",
    },
    {
      icon: Users,
      title: "Professional Community",
      text: "Work around motivated professionals and create opportunities for collaboration and networking.",
    },
    {
      icon: Clock3,
      title: "Flexible Workspace",
      text: "Choose a workspace that fits your working style, schedule, and professional requirements.",
    },
    {
      icon: ShieldCheck,
      title: "Reliable Infrastructure",
      text: "Work with confidence in a professional environment built around productivity and convenience.",
    },
  ];

  // Coworking gallery images
  const galleryImages = [
    {
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
      title: "Space to Do Your Best Work",
      category: "Workspace",
      size: "large",
    },
    {
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85",
      title: "Designed for Focus",
      category: "Workstations",
      size: "",
    },
    {
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85",
      title: "Ideas Into Action",
      category: "Meeting Rooms",
      size: "",
    },
    {
      image:
        "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=900&q=85",
      title: "Better Together",
      category: "Collaboration",
      size: "",
    },
    {
      image:
        "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=900&q=85",
      title: "Room to Grow",
      category: "Open Workspace",
      size: "",
    },
    {
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
      title: "Your Next Big Idea Starts Here",
      category: "Community",
      size: "wide",
    },
  ];

  return (
    <>
      {/* ================= HERO ================= */}

      <section className="coworking-hero">
        <div className="hero-orb orb-one"></div>
        <div className="hero-orb orb-two"></div>
        <div className="hero-grid"></div>

        <div className="container coworking-hero-content">
          <div className="hero-badge">
            <Sparkles size={15} />
            NovaMind Workspace
          </div>

          <h1>
            Work smarter.
            <span> Create better.</span>
          </h1>

          <p>
            A premium coworking environment designed for freelancers,
            entrepreneurs, remote professionals, startups, and growing teams.
          </p>

          <div className="hero-buttons">
            <a href="#workspace" className="hero-btn hero-btn-primary">
              Explore Workspace
              <ArrowUpRight size={18} />
            </a>

            <a href="#benefits" className="hero-btn hero-btn-outline">
              View Benefits
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>01</strong>
              <span>Professional Space</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Productivity Focus</span>
            </div>

            <div>
              <strong>∞</strong>
              <span>Growth Opportunities</span>
            </div>
          </div>
        </div>

        {/* Floating Elements */}

        <div className="floating-card floating-card-one">
          <Wifi size={20} />
          <div>
            <strong>Fast Internet</strong>
            <span>Always Connected</span>
          </div>
        </div>

        <div className="floating-card floating-card-two">
          <Users size={20} />
          <div>
            <strong>Community</strong>
            <span>Connect & Grow</span>
          </div>
        </div>

        <div className="hero-3d-shape">
          <div className="shape-inner">
            <Building2 size={55} />
          </div>
        </div>
      </section>

      {/* ================= INTRO ================= */}

      <section
        className="section coworking-intro"
        id="workspace"
      >
        <div className="container newpage-split">
          <div className="intro-content">
            <span className="section-kicker">
              <Zap size={15} />
              Coworking Space
            </span>

            <SectionTitle
              title="A workspace designed around your success"
              text="Step away from distractions and enter a professional environment where productivity, creativity, collaboration, and business growth come together."
            />

            <ul className="feature-list advanced-list">
              {features.map((item, index) => (
                <li key={item}>
                  <span className="check-icon">
                    <CheckCircle2 size={18} />
                  </span>

                  <span>
                    <small>0{index + 1}</small>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="workspace-3d-card">
            <div className="workspace-card-glow"></div>

            <div className="workspace-card-inner">
              <div className="visual-top">
                <span>WORKSPACE</span>
                <ArrowUpRight size={20} />
              </div>

              <div className="visual-icon">
                <Users size={48} />
              </div>

              <h3>Connect. Create. Grow.</h3>

              <p>
                Bring your ideas into a focused, modern, and collaborative
                professional environment.
              </p>

              <div className="mini-bars">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}

      <section
        className="section section--alt advanced-benefits"
        id="benefits"
      >
        <div className="container">
          <div className="center-heading">
            <span className="section-kicker">
              <Sparkles size={15} />
              Workspace Benefits
            </span>

            <h2>Everything you need to work comfortably</h2>

            <p>
              More than a desk. A professional environment built to support
              your everyday work and long-term growth.
            </p>
          </div>

          <div className="advanced-benefits-grid">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="benefit-3d-card" key={item.title}>
                  <div className="benefit-number">
                    0{index + 1}
                  </div>

                  <div className="benefit-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                  <div className="card-arrow">
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHO IS IT FOR ================= */}

      <section className="section who-section">
        <div className="container">
          <div className="who-grid">
            <div className="who-heading">
              <span className="section-kicker">
                <BriefcaseBusiness size={15} />
                Built For Modern Professionals
              </span>

              <h2>
                One workspace.
                <span> Many possibilities.</span>
              </h2>

              <p>
                Whether you work independently or manage a growing team,
                WorkSquare gives you a professional environment to focus,
                collaborate, and move your work forward.
              </p>
            </div>

            <div className="audience-grid">
              <div>Freelancers</div>
              <div>Remote Workers</div>
              <div>Startups</div>
              <div>Digital Agencies</div>
              <div>Entrepreneurs</div>
              <div>Growing Teams</div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}

      <section className="section process-section">
        <div className="container">
          <div className="center-heading">
            <span className="section-kicker">
              <Zap size={15} />
              Simple Process
            </span>

            <h2>Start working in three simple steps</h2>
          </div>

          <div className="process-grid">
            <div className="process-card">
              <span>01</span>
              <h3>Visit WorkSquare</h3>
              <p>
                Explore the workspace, facilities, and professional
                environment.
              </p>
            </div>

            <div className="process-card">
              <span>02</span>
              <h3>Choose Your Plan</h3>
              <p>
                Select a workspace option that matches your working style.
              </p>
            </div>

            <div className="process-card">
              <span>03</span>
              <h3>Start Growing</h3>
              <p>
                Settle in, connect with professionals, and focus on your goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COWORKING GALLERY ================= */}

      <section
        className="section coworking-gallery-section"
        id="gallery"
      >
        <div className="container">
          <div className="coworking-gallery-heading">
            <div>
              <span className="section-kicker">
                <Images size={15} />
                Explore Our Space
              </span>

              <h2>
                A closer look at
                <span> your next workspace.</span>
              </h2>

              <p>
                Discover a modern environment designed for focused work,
                meaningful collaboration, and new opportunities.
              </p>
            </div>

            <a href="#workspace" className="gallery-explore-link">
              Explore Workspace
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="coworking-gallery-grid">
            {galleryImages.map((item, index) => (
              <article
                className={`coworking-gallery-card ${
                  item.size ? `gallery-card-${item.size}` : ""
                }`}
                key={`${item.category}-${index}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="gallery-image-overlay">
                  <span>
                    {String(index + 1).padStart(2, "0")} / {item.category}
                  </span>

                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>

          <div className="gallery-bottom-note">
            <span className="gallery-status-dot"></span>

            <p>
              A professional environment for your next chapter.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}

      <CTA />
    </>
  );
}
