import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import './novamind.css';
import './about-premium.css';

const stats = [
  { value: '100+', label: 'COMPLETED PROJECT' },
  { value: '18+', label: 'Happy Client' },
  { value: '5+', label: 'Years of experience' },
  { value: '4.9', label: 'Client Ratings' },
];

const milestones = [
  {
    title: 'Initial Client Acquisition',
    desc: 'We combine aesthetics with purpose, ensuring every design not only looks stunning but also aligns with your brand’s goals and messaging.',
  },
  {
    title: 'Feature Expansion',
    desc: 'Our designs are crafted to capture attention, evoke emotions, and drive user actions, helping brands create meaningful connections with their audience.',
  },
  {
    title: 'Technology Optimization',
    desc: 'Our designs are crafted to capture attention, evoke emotions, and drive user actions, helping brands create meaningful connections with their audience.',
  },
];

const logos = [
  { name: 'Canyon Oaks', src: '/client-logos/canyon-oaks-logo-v4.svg' },
  { name: 'Fulton Property Rentals', src: '/client-logos/fulton-property-rentals.png' },
  { name: 'Rideshare Tax', src: '/client-logos/rideshare-tax.png' },
  { name: 'Mountain Top Park', src: '/client-logos/mountain-top-park.png' },
  { name: 'Shadywood Apartments', src: '/client-logos/shadywood-apartments.png' },
];

const team = [
  { name: 'Olivia Bennett', role: 'UI/UX Designer', bio: 'Designs user-friendly interfaces, enhances website aesthetics, and ensures a smooth UX' },
  { name: 'Ethan Carter', role: 'Lead Developer', bio: 'Leads the development team, ensures clean and efficient code.' },
  { name: 'James Walker', role: 'Marketing & SEO Specialist', bio: 'Develops marketing strategies, improves search rankings, and manages ad campaigns' },
  { name: 'Sophia Mitchell', role: 'Customer Support Manager', bio: 'Handles customer inquiries, resolves issues, and maintains a strong client relationship' },
  { name: 'Ryan Cooper', role: 'Project Manager', bio: 'Manages team workflows, ensures deadlines are met.' },
  { name: 'Jane Doe', role: 'Designer', bio: 'A small river named Duden flows by their place and supplies it with the necessary' },
];

const faqs = [
  ['What services does NovaMind offer?', 'NovaMind specializes in digital marketing, website development, social media management, email marketing, and digital consultancy to help businesses grow online.'],
  ['How can NovaMind help my business?'],
  ['Is there a free consultation available?'],
  ['Can I customize the services according to my business requirements?'],
  ['How does NovaMind ensure quality in digital marketing campaigns?'],
  ['What industries do you work with?'],
  ['How long does it take to see results from digital marketing?'],
  ['Do you offer support after the project is completed?'],
  ['How can I get started with NovaMind?'],
  ['What makes NovaMind different from other digital agencies?'],
];

export default function About() {
  return (
    <>
      <div className="about-page">
      <section className="pagehead">
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--cyan)' }}>Our story</span>
          <h1>About Us</h1>
          <p>At NovaMind, we believe in transforming customer support into a seamless and efficient experience.</p>
        </div>
      </section>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--4">
            {stats.map((stat) => (
              <div className="card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Why us?"
            title="Unveiling The Success Of Our Achievements Growth"
            text="We help brands stand out with compelling and persuasive designs that leave a lasting impact. By blending creativity with strategy, we craft visuals that not only capture attention but also drive action."
          />
        </div>
      </section>

      <section className="section about-milestones-section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Why us?"
            title="How NovaMind Began Start"
            text="We help brands stand out with compelling and persuasive designs that leave a lasting impact. By blending creativity with strategy, we craft visuals that not only capture attention but also drive action. Our approach ensures that every design tells a story, strengthens brand identity, and engages audiences effectively."
          />
          <div className="grid grid--3">
            {milestones.map((item, index) => (
              <div className="value" key={item.title}>
                <span>{index + 1}/</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt about-logos-section">
        <div className="container">
          <p>Join over 300,000+ businesses to create unique brand designs.</p>
          <div className="grid grid--3">
            {logos.map((logo) => (
              <div className={`card about-logo-card ${logo.name === 'Shadywood Apartments' ? 'about-logo-card--dark' : ''}`} key={logo.name}>
                <img src={logo.src} alt={`${logo.name} logo`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-team-section">
        <div className="container">
          <SectionTitle center title="Meet the team" text="Individually, our impact is limited, but together, we achieve greatness." />
          <div className="grid grid--3">
            {team.map((person) => (
              <div className="card" key={person.name}>
                <h3>{person.name}</h3>
                <strong>{person.role}</strong>
                <p>{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="final-advantage">
            <h2>Experience the NovaMind Advantage.</h2>
            <p>Maximize your digital impact with NovaMind—where innovation meets excellence for unmatched results.</p>
            <div className="final-advantage__points">
              <span><CheckCircle2 size={18} />Grow your business</span>
              <span><CheckCircle2 size={18} />Expert Team</span>
              <span><CheckCircle2 size={18} />Money back guarantee</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle center eyebrow="FAQs" title="Still have Qs?" text="Find answers to common questions about our products, hosting, domains, and support." />
          <div className="faq-list about-faq-list">
            {faqs.map(([question, answer], index) => (
              <details className="card faq-item" key={question}>
                <summary>
                  <span className="faq-number">{String(index + 1).padStart(2, '0')}</span>
                  <span>{question}</span>
                  <ArrowRight size={19} className="faq-arrow" />
                </summary>
                {answer && <p>{answer}</p>}
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

