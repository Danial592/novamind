import SectionTitle from '../components/SectionTitle';
import './services.css';

const services = [
  {
    title: 'Social Media Marketing',
    desc: 'We create data-driven social media strategies that boost engagement, build brand awareness, and drive meaningful connections with your audience.',
  },
  {
    title: 'Website Development',
    desc: 'Our expert team designs and develops high-performance websites that are visually stunning, user-friendly, and optimized for maximum conversions.',
  },
  {
    title: 'Digital Marketing',
    desc: 'We provide expert guidance to help businesses navigate the digital landscape, streamline operations, and implement strategies for long-term success.',
  },
  {
    title: 'QuickBooks',
    desc: 'NovaMind delivers professional QuickBooks Online setup and bookkeeping services that keep your finances organized, accurate, and fully optimized, ensuring smooth operations and supporting confident, growth-focused business decisions.',
  },
  {
    title: 'Garphics Designing',
    desc: 'Our creative design process at NovaMind focuses on building a strong visual identity for your brand, identifying design gaps, and delivering impactful graphics that enhance brand recognition, engagement, and overall market presence.',
  },
  {
    title: 'WordPress Website Development',
    desc: 'Custom WordPress website development designed to strengthen your online presence, improve user experience, and maximize performance. We build responsive, SEO-friendly websites that help your brand grow, engage visitors, and drive real results.',
  },
];

const metrics = [
  ['15', 'Account boosted'],
  ['20', 'Account optimized'],
  ['25', 'Account promoted'],
  ['80', 'Account managed'],
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO, BrightTech Solutions',
    quote: 'We struggled with brand visibility until we partnered with MaxReach. Their data-driven strategies and creative approach skyrocketed our engagement.',
  },
  {
    name: 'James Carter',
    role: 'Marketing Director, Elevate Brands',
    quote: 'Professional and effective. NovaMind handled our marketing services perfectly. As a digital growth agency, they helped us double our leads in record time.',
  },
  {
    name: 'Lisa Rodriguez',
    role: 'Founder, EcoWear',
    quote: 'Their team understood our vision and executed it flawlessly. The website they built is not just visually stunning but also optimized for conversions!',
  },
  {
    name: 'David Thompson',
    role: 'COO, Nexa Solutions',
    quote: 'MaxReach goes beyond just marketing; they help businesses scale. Their strategic approach has given us a competitive edge in our industry',
  },
];

export default function Services() {
  return (
    <>
      <section className="pagehead">
        <div className="container">
          <h1>The #1 Digital Growth Agency for<br />Scalable 2026 Results</h1>
          <p>As a premier digital growth agency, we engineer 10x strategies that amplify your presence, captivate your ideal audience, and deliver measurable results for your brand in 2026.</p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Why us?"
            title="Designs That Captivate Conver"
            text="We are a digital growth agency focused on one thing: making your brand impossible to ignore. By combining sharp strategy with high-end design, we create the visuals and the momentum your business needs to lead the market."
          />
          <div className="grid grid--2">
            <div className="card">
              <h3>Strategic Creativity</h3>
              <p>We combine aesthetics with purpose, ensuring every design not only looks stunning but also aligns with your brand’s goals and messaging.</p>
            </div>
            <div className="card">
              <h3>Engagement-Driven Approach</h3>
              <p>Our designs are crafted to capture attention, evoke emotions, and drive user actions, helping brands create meaningful connections with their audience.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            center
            title="Enhance Your Digital Impact with NovaMind Expertise"
            text="At NovaMind, We empower brands with cutting-edge digital solutions that drive engagement and growth. From innovative design to strategic marketing, our expertise ensures a powerful online presence that captivates audiences and delivers results."
          />
          <div className="grid grid--4">
            {metrics.map(([value, label]) => (
              <div className="card" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            center
            eyebrow="What we offer"
            title="Where Strategy Meets Digital Success"
            text="At NovaMind, a premier digital growth agency, we blend data-driven strategy with innovative solutions to scale your brand. Your journey to 10x success starts here."
          />
          <div className="grid grid--3">
            {services.map((service) => (
              <article className="card svc" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Testimonial"
            title="Client Feedback & Reviews"
            text="Showcase what clients say about our products and services. Read authentic feedback and reviews from satisfied customers."
          />
          <div className="grid grid--2">
            {testimonials.map((testimonial) => (
              <article className="card quote" key={testimonial.name}>
                <p>{testimonial.quote}</p>
                <div className="quote__by">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="final-advantage">
            <h2>Experience the NovaMind Advantage.</h2>
            <p>Take your brand further with NovaMind—a leading digital growth agency dedicated to turning bold innovation into sustainable market leadership and unmatched results.</p>
            <div className="final-advantage__points">
              <span>Grow your business</span>
              <span>Expert Team</span>
              <span>Money back guarantee</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}