import { useState } from 'react';

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  ArrowUpRight,
  Globe2,
  MessageCircle,
} from 'lucide-react';

import SectionTitle from '../components/SectionTitle';
import './novamind.css';
export default function Contact() {
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormStatus({ type: '', message: '' });
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

    try {
      const response = await fetch(`${apiUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Unable to send your message.');

      form.reset();
      setFormStatus({ type: 'success', message: result.message });
    } catch (error) {
      setFormStatus({ type: 'error', message: error.message || 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page">

      {/* ================= HERO ================= */}
      <section className="contact-hero">
        <div className="contact-grid-bg"></div>

        <div className="contact-orb contact-orb--one"></div>
        <div className="contact-orb contact-orb--two"></div>
        <div className="contact-orb contact-orb--three"></div>

        <div className="contact-ring contact-ring--one"></div>
        <div className="contact-ring contact-ring--two"></div>

        <div className="container contact-hero__inner">

          <div className="contact-hero__content">

            <span className="contact-eyebrow">
              <MessageCircle size={16} />
              Contact NovaMind
            </span>

            <h1>
              Let’s Build Something
              <span> Remarkable Together.</span>
            </h1>

            <p>
              Start the conversation to build a strong relationship
              and a successful business.
            </p>

            <div className="contact-hero__stats">

              <div>
                <strong>Global</strong>
                <small>Digital Reach</small>
              </div>

              <div>
                <strong>24/7</strong>
                <small>Online Presence</small>
              </div>

              <div>
                <strong>1:1</strong>
                <small>Client Support</small>
              </div>

            </div>

          </div>


          {/* 3D HERO CARD */}
          <div className="contact-hero__visual">

            <div className="contact-3d-card">

              <div className="contact-3d-card__top">
                <span>NovaMind</span>
                <Globe2 size={20} />
              </div>

              <div className="contact-3d-card__glow"></div>

              <div className="contact-3d-card__center">
                <MessageCircle size={42} />

                <span>Let's Talk</span>

                <small>
                  Ideas → Strategy → Growth
                </small>
              </div>

              <div className="contact-floating contact-floating--one">
                <Mail size={17} />
                <span>Email Support</span>
              </div>

              <div className="contact-floating contact-floating--two">
                <Phone size={17} />
                <span>Call Us</span>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ================= CONTACT SECTION ================= */}
      <section className="section contact-main-section">

        <div className="container">

          <SectionTitle
            eyebrow="Get In Touch"
            title="Effortless Communication, Worldwide Influence."
            text="Seamless and effective communication that transcends borders, empowering global connections and impact."
          />


          <div className="contact-layout">

            {/* ================= LEFT SIDE ================= */}
            <div className="contact-info">

              <div className="contact-info__intro">

                <span>Head Office</span>

                <h2>
                  Let’s start a conversation.
                </h2>

                <p>
                  Whether you are looking for digital marketing,
                  website development, SEO, advertising or business
                  support, our team is ready to discuss your requirements.
                </p>

              </div>


              {/* ADDRESS */}
              <div className="contact-info-card">

                <div className="contact-info-card__icon">
                  <MapPin size={22} />
                </div>

                <div>

                  <span>Head Office</span>

                  <p>
                    Iran Rd, near Election Commission Office,
                    C Block Block C Satellite Town, Rawalpindi, 46300
                  </p>

                </div>

              </div>


              {/* EMAIL */}
              <div className="contact-info-card">

                <div className="contact-info-card__icon">
                  <Mail size={22} />
                </div>

                <div>

                  <span>Email Support</span>

                  <a href="mailto:novamindsmc@gmail.com">
                    novamindsmc@gmail.com
                  </a>

                  <a href="mailto:info@novamindsmc.com">
                    info@novamindsmc.com
                  </a>

                </div>

              </div>


              {/* PHONE */}
              <div className="contact-info-card">

                <div className="contact-info-card__icon">
                  <Phone size={22} />
                </div>

                <div>

                  <span>Phone Support</span>

                  <a href="tel:0514840575">
                    (051) 4840575
                  </a>

                </div>

              </div>


              {/* WORKING HOURS */}
              <div className="contact-info-card">

                <div className="contact-info-card__icon">
                  <Clock size={22} />
                </div>

                <div>

                  <span>Working Hours</span>

                  <p>
                    Monday - Friday
                    <br />
                    07am - 09pm
                  </p>

                </div>

              </div>


              {/* SOCIAL MEDIA */}
              <div className="contact-social">

                <span>Follow NovaMind</span>

                <div className="contact-social__links">

                  <a
                    href="https://www.facebook.com/share/172A74hheS/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                  >
                    FB
                  </a>


                  <a
                    href="https://pk.linkedin.com/company/novamind-smc-pvt"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    IN
                  </a>


                  <a
                    href="https://www.instagram.com/novamindsmc?igsh=MXBkYXkzZDQ2NWgwaw=="
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                  >
                    IG
                  </a>

                </div>

              </div>

            </div>


            {/* ================= RIGHT SIDE FORM ================= */}
            <div className="contact-form-wrapper">

              <div className="contact-form-header">

                <span>Send a Message</span>

                <h2>
                  Tell us about your project.
                </h2>

                <p>
                  Share your requirements and our team can guide
                  you toward the right solution.
                </p>

              </div>


              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >

                {/* NAME + EMAIL */}
                <div className="contact-form__row">

                  <label>

                    <span>Your Name</span>

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      required
                    />

                  </label>


                  <label>

                    <span>Email Address</span>

                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      required
                    />

                  </label>

                </div>


                {/* SUBJECT */}
                <label>

                  <span>Subject</span>

                  <input
                    type="text"
                    name="subject"
                    placeholder="How can we help?"
                    required
                  />

                </label>


                {/* MESSAGE */}
                <label>

                  <span>Message</span>

                  <textarea
                    name="message"
                    rows="6"
                    placeholder="Tell us about your requirements..."
                    required
                  ></textarea>

                </label>


                {/* SUBMIT */}
                <button
                  className="contact-submit"
                  type="submit"
                  disabled={isSubmitting}
                >

                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>

                  <Send size={18} />

                </button>


                <p className="form-note">
                  We respect your information and use it only to respond
                  to your inquiry.
                </p>

                {formStatus.message && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`form-note form-status form-status--${formStatus.type}`}
                  >
                    {formStatus.message}
                  </p>
                )}

              </form>

            </div>

          </div>

        </div>

      </section>


      {/* ================= MAP ================= */}
      <section className="contact-map-section">

        <div className="container">

          <div className="contact-map-card">

            {/* MAP CONTENT */}
            <div className="contact-map-content">

              <span>
                VISIT OUR OFFICE
              </span>

              <h2>
                Find NovaMind
                <br />
                <strong>Rawalpindi</strong>
              </h2>

              <p>
                Iran Rd, near Election Commission Office,
                C Block Block C Satellite Town, Rawalpindi, 46300
              </p>


              <a
                className="map-button"
                href="https://maps.google.com/maps?q=Iran%20Rd%2C%20near%20Election%20Commission%20Office%2C%20C%20Block%20Block%20C%20Satellite%20Town%2C%20Rawalpindi%2C%2046300"
                target="_blank"
                rel="noreferrer"
              >

                Open in Google Maps

                <ArrowUpRight size={18} />

              </a>

            </div>


            {/* MAP VISUAL */}
            <div className="contact-map-placeholder">

              <MapPin size={45} />

              <div className="map-pulse"></div>

              <span>
                NovaMind Office
              </span>

              <small>
                Rawalpindi, Pakistan
              </small>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
