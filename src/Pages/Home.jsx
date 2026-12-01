import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  ArrowRight,
  CheckCircle2,
  Quote,
  Search,
  Target,
  BarChart3,
  Megaphone,
  Globe,
  MapPin,
  Lightbulb,
  ShieldCheck,
  Rocket,
  MessageCircle,
  Star,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';

import SectionTitle from '../components/SectionTitle';
import CTA from '../components/CTA';

import './novamind.css';

/* ========================================
   SCROLL REVEAL
======================================== */

function Reveal({
  children,
  className = '',
  delay = 0
}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      element.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{
        '--reveal-delay': `${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

/* ========================================
   COUNT UP
======================================== */

function CountUp({ value }) {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const textValue = String(value);

    const match = textValue.match(
      /^([^\d]*)([\d,.]+)(.*)$/
    );

    if (!match) {
      setDisplay(textValue);
      return;
    }

    const prefix = match[1];

    const numeric = Number(
      match[2].replace(/,/g, '')
    );

    const suffix = match[3];

    if (!Number.isFinite(numeric)) {
      setDisplay(textValue);
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      setDisplay(textValue);
      return;
    }

    let frameId;
    let startTime = null;

    const duration = 1500;

    const animate = (time) => {
      if (!startTime) {
        startTime = time;
      }

      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      const eased =
        1 - Math.pow(1 - progress, 3);

      const current = Math.round(
        numeric * eased
      );

      setDisplay(
        `${prefix}${current.toLocaleString()}${suffix}`
      );

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [value]);

  return <strong>{display}</strong>;
}

/* ========================================
   3D TILT CARD
======================================== */

function TiltCard({
  children,
  className = ''
}) {
  const ref = useRef(null);

  const handleMove = (event) => {
    const card = ref.current;

    if (!card) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateX =
      ((y / rect.height) - 0.5) * -8;

    const rotateY =
      ((x / rect.width) - 0.5) * 8;

    card.style.setProperty(
      '--tilt-x',
      `${rotateX}deg`
    );

    card.style.setProperty(
      '--tilt-y',
      `${rotateY}deg`
    );

    card.style.setProperty(
      '--glow-x',
      `${x}px`
    );

    card.style.setProperty(
      '--glow-y',
      `${y}px`
    );
  };

  const resetTilt = () => {
    const card = ref.current;

    if (!card) return;

    card.style.setProperty(
      '--tilt-x',
      '0deg'
    );

    card.style.setProperty(
      '--tilt-y',
      '0deg'
    );

    card.style.setProperty(
      '--glow-x',
      '50%'
    );

    card.style.setProperty(
      '--glow-y',
      '50%'
    );
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
    >
      {children}
    </div>
  );
}

/* ========================================
   HOME / DIGITAL MARKETING PAGE
======================================== */

export default function Home() {

  const [heroLoaded, setHeroLoaded] =
    useState(false);

  const heroRef = useRef(null);

  /* ========================================
     HERO LOAD
  ======================================== */

  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      setHeroLoaded(true);
    });

    return () => cancelAnimationFrame(timer);
  }, []);

  /* ========================================
     HERO MOUSE GLOW
  ======================================== */

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return;

    const moveGlow = (event) => {
      const rect = hero.getBoundingClientRect();

      hero.style.setProperty(
        '--mouse-x',
        `${event.clientX - rect.left}px`
      );

      hero.style.setProperty(
        '--mouse-y',
        `${event.clientY - rect.top}px`
      );
    };

    hero.addEventListener(
      'pointermove',
      moveGlow
    );

    return () => {
      hero.removeEventListener(
        'pointermove',
        moveGlow
      );
    };
  }, []);

  /* ========================================
     DATA
  ======================================== */

  const marketingServices = [
    {
      icon: Megaphone,
      title: 'Digital Marketing Services',
      desc: 'High-impact digital marketing solutions designed around your business goals, audience, and growth strategy.'
    },
    {
      icon: Search,
      title: 'Website SEO Services',
      desc: 'Comprehensive SEO strategies covering keyword research, technical optimization, on-page SEO, and organic growth.'
    },
    {
      icon: Target,
      title: 'Meta Ads Campaigns',
      desc: 'High-converting Facebook and Instagram campaigns designed to reach the right audience and generate measurable results.'
    },
    {
      icon: MapPin,
      title: 'Google Profile Settings',
      desc: 'Optimize your Google Business Profile to strengthen local visibility and help customers discover your business.'
    },
    {
      icon: BarChart3,
      title: 'Google Ads',
      desc: 'Targeted search advertising campaigns designed to connect your business with high-intent customers.'
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing Strategy',
      desc: 'Full-funnel marketing strategies tailored to your specific business goals, audience, and growth objectives.'
    }
  ];

  const stats = [
    ['100+', 'Completed Projects'],
    ['25+', 'Happy Clients'],
    ['5+', 'Years of Experience'],
    ['4.9', 'Client Ratings']
  ];

  const principles = [
    {
      icon: Lightbulb,
      title: 'Innovation with Purpose',
      desc: 'We use modern tools and creative strategies to build solutions that convert views into loyal customers.'
    },
    {
      icon: ShieldCheck,
      title: 'Integrity & Transparency',
      desc: 'We believe in clear reporting and honest communication, building long-term partnerships based on consistent performance.'
    }
  ];

  const imageHighlights = [
    {
      image: '/home.png',
      alt: 'NovaMind team collaborating on a project',
      eyebrow: 'OUR PEOPLE',
      title: 'Creative Minds, Working Together',
      desc: 'We bring strategy, creativity, and technical expertise together to build meaningful digital experiences.'
    },
    {
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
      alt: 'Digital marketing analytics dashboard on a laptop',
      eyebrow: 'DATA-DRIVEN',
      title: 'Insights That Guide Growth',
      desc: 'We use campaign insights and performance data to help businesses make clearer, more informed marketing decisions.'
    },
    {
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
      alt: 'Team planning a digital marketing strategy together',
      eyebrow: 'COLLABORATION',
      title: 'Strategy Built Around You',
      desc: 'From the first discussion to campaign optimization, we keep your goals at the center of every step.'
    }
  ];

  const pricingPlans = [
    {
      name: 'Basic',
      tag: 'Beginner Plan',
      oldPrice: '$399',
      price: '$200',
      save: 'Save 25%',
      desc: 'These projects focus on understanding the basics of digital marketing and building core skills through guided tasks.',
      features: [
        'Social media page setup & basic content planning',
        'Brand profile creation & visual identity basics',
        'Introductory SEO audit & keyword research',
        'Basic Google Ads overview project',
        'Audience targeting and engagement practice'
      ]
    },
    {
      name: 'Premium',
      tag: 'Recommended',
      oldPrice: '$699',
      price: '$500',
      save: 'Save 65%',
      featured: true,
      desc: 'These projects emphasize execution, optimization, and performance-driven marketing strategies.',
      features: [
        'Social media campaign planning & execution',
        'Google Ads campaign setup & optimization',
        'On-page & off-page SEO implementation',
        'Analytics tracking & performance reporting',
        'Lead generation and conversion optimization projects'
      ]
    },
    {
      name: 'Enterprise',
      tag: 'Advanced',
      oldPrice: '$1299',
      price: '$1000',
      desc: 'Advanced projects focus on managing, scaling, and leading digital marketing initiatives.',
      features: [
        'Advanced Google Ads funnels & remarketing',
        'Data-driven marketing strategy development',
        'Brand growth and scaling projects',
        'Client-based campaign management',
        'Real-world case studies & performance analysis',
        'Marketing automation'
      ]
    }
  ];

  const steps = [
    {
      icon: MessageCircle,
      title: 'Get a Free Consultation',
      desc: 'Expert guidance to help you make informed decisions—no cost, no obligation.'
    },
    {
      icon: Lightbulb,
      title: 'Strategy & Wireframing',
      desc: 'We map out a customized marketing plan, from audience targeting to creative design.'
    },
    {
      icon: Rocket,
      title: 'Launch & Optimize',
      desc: 'Experience a data-backed rollout of your campaigns, with continuous monitoring and refinement for peak performance.'
    },
    {
      icon: Search,
      title: 'Prototype & Testing',
      desc: 'Experience a functional preview of your application before final development.'
    }
  ];

  const advantages = [
    {
      title: 'Clear and Prompt Communication',
      desc: 'We keep you informed at every stage with transparent reporting.',
      image:
        'https://novamindsmc.com/wp-content/uploads/2025/03/w1.png.webp'
    },
    {
      title: 'Accelerate Business Growth',
      desc: 'Enhance your email and social media marketing with focused strategies designed around your goals.',
      image:
        'https://novamindsmc.com/wp-content/uploads/2025/03/likes-go-resello.png'
    },
    {
      title: 'Responsive and Scalable Solutions',
      desc: 'Our marketing solutions adapt as your business grows, ensuring long-term efficiency.',
      image:
        'https://novamindsmc.com/wp-content/uploads/2025/03/Inner-long-images-GD-Resello.png'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'CEO, BrightTech Solutions',
      quote:
        'We struggled with brand visibility until we partnered with MaxReach. Their data-driven strategies and creative approach skyrocketed our engagement.'
    },
    {
      name: 'James Carter',
      role: 'Marketing Director, Elevate Brands',
      quote:
        'From website development to social media marketing, MaxReach handled all digital marketing services with professionalism. Our traffic and leads have doubled in just a few months.'
    },
    {
      name: 'Lisa Rodriguez',
      role: 'Founder, EcoWear',
      quote:
        'Their team understood our vision and executed it flawlessly. The website they built is not just visually stunning but also optimized for conversions!'
    },
    {
      name: 'David Thompson',
      role: 'COO, Nexa Solutions',
      quote:
        'MaxReach goes beyond just marketing; they help businesses scale. Their strategic approach has given us a competitive edge in our industry.'
    }
  ];

  const faqs = [
    [
      'What specific digital marketing services do you provide?',
      'We specialize in Social Media Marketing, SEO, Meta Ads (Facebook/Instagram), Google Profile Ads, and comprehensive digital consultancy.'
    ],
    [
      'How can NovaMind help my business grow?',
      'We create customized strategies across SEO, social media, paid advertising, and conversion optimization to support your business goals.'
    ],
    [
      'How long does it take to see results?',
      'The timeline depends on your service, industry, competition, budget, and campaign objectives.'
    ],
    [
      'Can I customize the services according to my business requirements?',
      'Yes. Our services can be customized according to your business requirements, target audience, and growth objectives.'
    ],
    [
      'How does NovaMind ensure quality in digital marketing campaigns?',
      'We use strategic planning, transparent reporting, performance monitoring, and continuous optimization.'
    ],
    [
      'What industries do you work with?',
      'We work with businesses from different industries and tailor our solutions to their specific needs.'
    ],
    [
      'How long does it take to see results from digital marketing?',
      'Results vary by channel. Paid campaigns may generate initial data quickly, while SEO and organic growth generally require consistent long-term effort.'
    ],
    [
      'Do you offer support after the project is completed?',
      'Yes. We provide ongoing support and communication options based on the selected service or plan.'
    ],
    [
      'How can I get started with NovaMind?',
      'Contact our team for a free consultation so we can understand your goals and recommend a suitable strategy.'
    ],
    [
      'What makes NovaMind different from other digital agencies?',
      'Our approach combines strategic creativity, transparent communication, performance-focused execution, and scalable solutions.'
    ]
  ];

  return (
    <>
      {/* ========================================
          HERO
      ======================================== */}

      <div className="home-page">
      <section
        ref={heroRef}
        className={`hero ${
          heroLoaded ? 'hero--loaded' : ''
        }`}
      >

        <div
          className="hero-3d-background"
          aria-hidden="true"
        >
          <div className="hero-3d-grid" />

          <div className="hero-3d-glow hero-3d-glow--one" />
          <div className="hero-3d-glow hero-3d-glow--two" />
          <div className="hero-3d-glow hero-3d-glow--three" />

          <div className="hero-3d-ring hero-3d-ring--one" />
          <div className="hero-3d-ring hero-3d-ring--two" />

          <div className="hero-3d-particles">
            {Array.from(
              { length: 28 },
              (_, index) => (
                <span
                  key={index}
                  style={{
                    '--particle-index': index,
                    '--particle-delay': `${
                      (index % 8) * 0.5
                    }s`
                  }}
                />
              )
            )}
          </div>
        </div>

        <div className="hero__orb hero__orb--one" />
        <div className="hero__orb hero__orb--two" />

        <div className="container hero__inner">

          <Reveal className="hero__text">

            <span
              className="eyebrow hero-stagger hero-stagger--1"
              style={{
                color: 'var(--cyan)'
              }}
            >
              NovaMind Digital Growth Agency
            </span>

            <h1 className="hero-stagger hero-stagger--2">
  Revolutionizing Your{' '}
  <span>Digital Presence</span>
</h1>

            <p className="hero-stagger hero-stagger--3">
              NovaMind delivers high-impact digital marketing
              services designed to elevate and scale your brand.
              From data-driven Meta campaigns to top-tier SEO
              strategies, we provide end-to-end services that
              combine innovation and performance to drive
              measurable growth.
            </p>

            <div className="hero__actions hero-stagger hero-stagger--4">

              <Link
                to="/contact"
                className="btn btn--primary magnetic-btn"
              >
                Get Free Consultation
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/services"
                className="btn btn--ghost"
              >
                Explore Services
              </Link>

            </div>

            <ul className="hero__checks hero-stagger hero-stagger--5">

              <li>
                <CheckCircle2 size={18} />
                Performance-focused marketing
              </li>

              <li>
                <CheckCircle2 size={18} />
                Strategic digital solutions
              </li>

              <li>
                <CheckCircle2 size={18} />
                Transparent communication
              </li>

            </ul>

          </Reveal>

          <Reveal
            className="hero__visual"
            delay={180}
          >

            <TiltCard className="hero-marketing-card">

              <div className="hero-marketing-card__glow" />

              <div className="hero-marketing-card__top">

                <span className="status-dot" />

                <span className="code-live">
                  LIVE
                </span>

              </div>

              <div className="hero-marketing-card__icon">
                <TrendingUp size={42} />
              </div>

              <div className="hero-marketing-card__stats">

                <div>
                  <small>PROJECTS</small>
                  <strong>100+</strong>
                </div>

                <div>
                  <small>CLIENTS</small>
                  <strong>25+</strong>
                </div>

                <div>
                  <small>RATING</small>
                  <strong>4.9</strong>
                </div>

              </div>

              <div className="hero-marketing-card__line">
                <span />
              </div>

              <p>
                Strategy → Execution → Optimization → Growth
              </p>

            </TiltCard>

          </Reveal>

        </div>
      </section>
      </div>

      {/* ========================================
          STATS
      ======================================== */}

      <section className="stats">

        <div className="container grid grid--4">

          {stats.map(([value, label], index) => (
            <Reveal
              key={label}
              className="stat"
              delay={index * 100}
            >
              <CountUp value={value} />
              <span>{label}</span>
            </Reveal>
          ))}

        </div>

      </section>

      {/* ========================================
          CORE PRINCIPLES
      ======================================== */}

      <section className="section section--alt">

        <div className="container">

          <Reveal>

            <SectionTitle
              center
              eyebrow="Novamind"
              title="Our Core Principles"
              text="At NovaMind, quality is our standard. Through our digital marketing services, we deliver reliable, high-impact results across SEO, Social Media Management, Meta Ads, and Google Ads."
            />

          </Reveal>

          <div className="grid grid--2">

            {principles.map(
              ({ icon: Icon, title, desc }, index) => (

                <Reveal
                  key={title}
                  delay={index * 120}
                >

                  <TiltCard className="principle-tilt">

                    <div className="card principle-card">

                      <div className="card__icon">
                        <Icon size={27} />
                      </div>

                      <span className="card__number">
                        0{index + 1}
                      </span>

                      <h3>
                        {title}
                      </h3>

                      <p>
                        {desc}
                      </p>

                    </div>

                  </TiltCard>

                </Reveal>

              )
            )}

          </div>

        </div>

      </section>

      {/* ========================================
          TEAM, INSIGHTS & STRATEGY IMAGE SECTION
      ======================================== */}

      <section className="section home-image-section">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              eyebrow="The NovaMind Approach"
              title="People, Strategy & Performance"
              text="Great digital results come from the right people, clear strategy, and decisions backed by meaningful insights."
            />
          </Reveal>

          <div className="home-image-grid">
            {imageHighlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 100}>
                <article className="home-image-card">
                  <div className="home-image-card__media">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                    />
                    <span className="home-image-card__number">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="home-image-card__content">
                    <span className="home-image-card__eyebrow">
                      {item.eyebrow}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          CLARITY + PERFECTION
      ======================================== */}

      <section className="section home-philosophy-section">

        <div className="container">

          <div className="digital-philosophy">

            <Reveal>

              <div className="digital-philosophy__content">

                <span className="section-label">
                  OUR PHILOSOPHY
                </span>

                <h2>
                  Clarity in Thought
                  <span> and Style</span>
                </h2>

                <p>
                  True excellence is rooted in clarity—both
                  in thinking and in design. A clean mindset
                  fosters innovation, while a refined style
                  ensures simplicity and impact.
                </p>

              </div>

            </Reveal>

            <Reveal delay={150}>

              <div className="digital-philosophy__content">

                <span className="section-label">
                  OUR COMMITMENT
                </span>

                <h2>
                  Perfection Knows
                  <span> No Schedule</span>
                </h2>

                <p>
                  True perfection isn’t confined to a 9-to-5
                  routine. It demands dedication beyond the
                  clock, constant refinement, and an unyielding
                  commitment to excellence.
                </p>

              </div>

            </Reveal>

          </div>

        </div>

      </section>

      {/* ========================================
          WHAT WE OFFER
      ======================================== */}

      <section className="section section--dark">

        <div className="container">

          <Reveal>

            <SectionTitle
              center
              dark
              eyebrow="What We Offer"
              title="Where Strategy Meets Digital Success"
              text="At NovaMind, we blend strategic thinking with innovative digital solutions to help brands thrive. Your journey to success starts here."
            />
            <span className="hero-3d-title">Revolutionizing Your</span>

          </Reveal>

          <div className="grid grid--3">

            {marketingServices.map(
              ({ icon: Icon, title, desc }, index) => (

                <Reveal
                  key={title}
                  delay={(index % 3) * 100}
                >

                  <TiltCard className="service-card-tilt">

                    <div className="card service-card">

                      <div className="service-card__top">

                        <div className="card__icon">
                          <Icon size={26} />
                        </div>

                        <span className="card__number">
                          {String(index + 1).padStart(2, '0')}
                        </span>

                      </div>

                      <h3>
                        {title}
                      </h3>

                      <p>
                        {desc}
                      </p>

                      <span className="card__arrow">
                        <ArrowRight size={19} />
                      </span>

                    </div>

                  </TiltCard>

                </Reveal>

              )
            )}

          </div>

        </div>

      </section>

      {/* ========================================
          KEY FEATURES
      ======================================== */}

      <section className="section">

        <div className="container">

          <Reveal>

            <SectionTitle
              center
              eyebrow="Key Feature"
              title="Enhance Your Digital Impact with NovaMind Expertise"
              text="At NovaMind, we empower brands with cutting-edge digital marketing services that drive engagement and growth. From innovative design to strategic marketing, our expertise ensures a powerful online presence that captivates audiences and delivers results."
            />

          </Reveal>

          <div className="grid grid--4">

            {stats.map(
              ([value, label], index) => {

                const icons = [
                  Rocket,
                  Users,
                  Zap,
                  Star
                ];

                const Icon = icons[index];

                return (
                  <Reveal
                    key={label}
                    delay={index * 90}
                  >

                    <TiltCard>

                      <div className="card feature-stat-card">

                        <Icon size={28} />

                        <strong>
                          {value}
                        </strong>

                        <span>
                          {label}
                        </span>

                      </div>

                    </TiltCard>

                  </Reveal>
                );
              }
            )}

          </div>

        </div>

      </section>

      {/* ========================================
          WHY US
      ======================================== */}

      <section className="section section--alt">

        <div className="container">

          <Reveal>

            <SectionTitle
              center
              eyebrow="Why Us?"
              title="Designs That Captivate and Convert"
              text="We help brands stand out with compelling and persuasive designs that leave a lasting impact. By blending creativity with strategy, we craft visuals that not only capture attention but also drive action."
            />

          </Reveal>

          <div className="grid grid--2">

            <Reveal>

              <TiltCard>

                <div className="card why-feature-card">

                  <Target size={30} />

                  <h3>
                    Strategic Creativity
                  </h3>

                  <p>
                    We combine aesthetics with purpose,
                    ensuring every design not only looks
                    stunning but also aligns with your
                    brand’s goals and messaging.
                  </p>

                </div>

              </TiltCard>

            </Reveal>

            <Reveal delay={120}>

              <TiltCard>

                <div className="card why-feature-card">

                  <TrendingUp size={30} />

                  <h3>
                    Engagement-Driven Approach
                  </h3>

                  <p>
                    Our designs are crafted to capture
                    attention, evoke emotions, and drive
                    user actions, helping brands create
                    meaningful connections with their audience.
                  </p>

                </div>

              </TiltCard>

            </Reveal>

          </div>

        </div>

      </section>

      {/* ========================================
          PRICING
      ======================================== */}

      <section className="section pricing-section">

        <div className="container">

          <Reveal>

            <SectionTitle
              center
              eyebrow="Pricing Plans"
              title="One Plan Full of Advanced Support Options"
              text="Gain hands-on experience through real-world projects in digital marketing services designed to build practical skills, confidence, and industry-ready expertise."
            />

          </Reveal>

          <div className="grid grid--3 pricing-grid">

            {pricingPlans.map(
              (plan, index) => (

                <Reveal
                  key={plan.name}
                  delay={index * 100}
                >

                  <TiltCard
                    className={
                      plan.featured
                        ? 'pricing-tilt pricing-tilt--featured'
                        : 'pricing-tilt'
                    }
                  >

                    <div
                      className={`card pricing-card ${
                        plan.featured
                          ? 'pricing-card--featured'
                          : ''
                      }`}
                    >

                      {plan.featured && (
                        <span className="pricing-ribbon">
                          Recommended
                        </span>
                      )}

                      <span className="section-label">
                        {plan.tag}
                      </span>

                      <h3>
                        {plan.name}
                      </h3>

                      <p>
                        {plan.desc}
                      </p>

                      <div className="pricing-price">

                        <del>
                          {plan.oldPrice}
                        </del>

                        <strong>
                          {plan.price}
                        </strong>

                        <span>
                          / Monthly
                        </span>

                      </div>

                      <h4>
                        Includes Everything You Need:
                      </h4>

                      <ul className="pricing-features">

                        {plan.features.map(
                          (feature) => (
                            <li key={feature}>
                              <CheckCircle2 size={18} />
                              <span>
                                {feature}
                              </span>
                            </li>
                          )
                        )}

                      </ul>

                      {plan.save && (
                        <span className="pricing-save">
                          {plan.save}
                        </span>
                      )}

                      <Link
                        to="/contact"
                        className="btn btn--outline pricing-btn"
                      >
                        Get Started
                        <ArrowRight size={17} />
                      </Link>

                    </div>

                  </TiltCard>

                </Reveal>

              )
            )}

          </div>

        </div>

      </section>

      {/* ========================================
          3 STEPS
      ======================================== */}

      <section className="section section--dark">

        <div className="container">

          <Reveal>

            <SectionTitle
              center
              dark
              eyebrow="3 Steps"
              title="Achieve Incredible Results in Just 3 Easy Steps!"
              text="Get amazing results effortlessly—just follow these simple steps!"
            />

          </Reveal>

          <div className="grid grid--4 process-grid">

            {steps.map(
              ({ icon: Icon, title, desc }, index) => (

                <Reveal
                  key={title}
                  delay={index * 100}
                >

                  <TiltCard>

                    <div className="process process--interactive">

                      <span className="process__step">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <div className="process__icon">
                        <Icon size={26} />
                      </div>

                      <h3>
                        {title}
                      </h3>

                      <p>
                        {desc}
                      </p>

                    </div>

                  </TiltCard>

                </Reveal>

              )
            )}

          </div>

        </div>

      </section>

      {/* ========================================
          NOVAMIND ADVANTAGE
      ======================================== */}

      <section className="section section--alt">

        <div className="container">

          <Reveal>

            <SectionTitle
              center
              eyebrow="Experience the NovaMind Advantage"
              title="Unlock New Digital Possibilities"
              text="Maximize your digital impact with NovaMind—where innovation meets excellence for unmatched results."
            />

          </Reveal>

          <div className="grid grid--3">

            {advantages.map(
              (item, index) => (

                <Reveal
                  key={item.title}
                  delay={index * 100}
                >

                  <TiltCard>

                    <div className="card advantage-card">

                      <div className="advantage-card__image">

                        <img
                          src={item.image}
                          alt={item.title}
                        />

                      </div>

                      <div className="advantage-card__content">

                        <span className="card__number">
                          0{index + 1}
                        </span>

                        <h3>
                          {item.title}
                        </h3>

                        <p>
                          {item.desc}
                        </p>

                      </div>

                    </div>

                  </TiltCard>

                </Reveal>

              )
            )}

          </div>

          <Reveal>

            <div className="premium-support">

              <div>
                <Star size={30} />

                <div>
                  <span className="section-label">
                    PREMIUM SUPPORT
                  </span>

                  <h3>
                    (051) 4840575
                  </h3>
                </div>
              </div>

              <p>
                Explore our comprehensive help desk services,
                ensuring seamless IT support and swift
                resolution to keep your operations running
                smoothly.
              </p>

            </div>

          </Reveal>

        </div>

      </section>

      {/* ========================================
          TESTIMONIALS
      ======================================== */}

      <section className="section">

        <div className="container">

          <Reveal>

            <SectionTitle
              center
              eyebrow="Testimonial"
              title="Client Feedback & Reviews"
              text="Showcase what clients say about our products and services. Read authentic feedback and reviews from satisfied customers."
            />

          </Reveal>

          <div className="grid grid--2">

            {testimonials.map(
              (testimonial, index) => (

                <Reveal
                  key={testimonial.name}
                  delay={index * 100}
                >

                  <TiltCard>

                    <div className="card quote testimonial-card">

                      <Quote
                        size={32}
                        className="quote__mark"
                      />

                      <div className="testimonial-stars">

                        {Array.from(
                          { length: 5 },
                          (_, i) => (
                            <Star
                              key={i}
                              size={16}
                              fill="currentColor"
                            />
                          )
                        )}

                      </div>

                      <p className="quote__text">
                        {testimonial.quote}
                      </p>

                      <div className="quote__by">

                        <strong>
                          {testimonial.name}
                        </strong>

                        <span>
                          {testimonial.role}
                        </span>

                      </div>

                    </div>

                  </TiltCard>

                </Reveal>

              )
            )}

          </div>

        </div>

      </section>

      {/* ========================================
          FINAL ADVANTAGE
      ======================================== */}

      <section className="section section--dark">

        <div className="container">

          <Reveal>

            <div className="final-advantage">

              <span className="section-label">
                NOVAMIND
              </span>

              <h2>
                Experience the
                <span> NovaMind Advantage.</span>
              </h2>

              <p>
                Maximize your digital impact with NovaMind—
                where innovation meets excellence for
                unmatched results.
              </p>

              <div className="final-advantage__points">

                <span>
                  <CheckCircle2 size={18} />
                  Grow your business
                </span>

                <span>
                  <CheckCircle2 size={18} />
                  Expert Team
                </span>

                <span>
                  <CheckCircle2 size={18} />
                  Money back guarantee
                </span>

              </div>

              <Link
                to="/contact"
                className="btn btn--primary"
              >
                Start Your Project
                <ArrowRight size={18} />
              </Link>

            </div>

          </Reveal>

        </div>

      </section>

      {/* ========================================
          FAQ
      ======================================== */}

      <section className="section home-faq-section">

        <div className="container">

          <Reveal>

            <SectionTitle
              center
              eyebrow="FAQs"
              title="Still Have Qs?"
              text="Find answers to common questions about our digital marketing services, support, and solutions."
            />

          </Reveal>

          <div className="faq-list">

            {faqs.map(
              ([question, answer], index) => (

                <Reveal
                  key={question}
                  delay={(index % 2) * 70}
                >

                  <details className="card faq-item">

                    <summary>

                      <span className="faq-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span>
                        {question}
                      </span>

                      <ArrowRight
                        size={19}
                        className="faq-arrow"
                      />

                    </summary>

                    <p>
                      {answer}
                    </p>

                  </details>

                </Reveal>

              )
            )}

          </div>

        </div>

      </section>

      {/* ========================================
          CTA
      ======================================== */}

      <Reveal>
        <CTA />
      </Reveal>

    </>
  );
}
