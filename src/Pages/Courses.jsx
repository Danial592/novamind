import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import './novamind.css';
import './courses-premium.css';

const courses = [
  {
    title: 'Social Media Marketing',
    description: 'Sign up for our digital marketing courses in Rawalpindi to discover how businesses grow on leading platforms while attracting audiences. Learn to create compelling content, handle data, and develop winning strategies that promote your brand',
  },
  {
    title: 'Website Development',
    description: 'Join our web development training to learn design basics and programming tools plus frameworks required to build interactive website responses. Master essential web development skills to launch your profitable professional path through dynamic website creation.',
  },
  {
    title: 'WordPress',
    description: 'Join our WordPress lessons to become a master of this popular content management system while discovering basic website creation methods. You will learn how to choose WordPress themes and plugins plus develop design methods that create attractive and functional sites for different purposes.',
  },
  {
    title: 'Graphics Designing',
    description: 'Through realistic graphic design tools you can grow your talent while gaining useful job skills. To start a successful graphic design career you need to study industry standards along with design practices.',
  },
  {
    title: 'Digital Marketing',
    description: 'Our digital marketing courses in Rawalpindi cover PPC, SEO, social media, and all digital marketing disciplines as they develop today. Our class will help you understand how to draw the right audience and boost digital return on investment to make online marketing work better.',
  },
];

const courseValues = {
  'Social Media Marketing': 'social-media-marketing',
  'Website Development': 'website-development',
  WordPress: 'wordpress',
  'Graphics Designing': 'graphics-designing',
  'Digital Marketing': 'digital-marketing',
  'WordPress Website Development': 'wordpress',
  'Shopify Store Development': 'shopify',
  'Google Ads': 'google-ads',
};

const enrollmentOptions = [...new Set([
  ...courses.map((course) => course.title),
  'WordPress Website Development',
  'Shopify Store Development',
  'Google Ads',
])].map((label) => ({ label, value: courseValues[label] }));

export default function Courses() {
  const [enrollStatus, setEnrollStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEnrollmentSubmit = async (event) => {
    event.preventDefault();
    setEnrollStatus({ type: '', message: '' });
    setIsSubmitting(true);

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

    try {
      const response = await fetch(`${apiUrl}/courses/inquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Unable to submit enrollment request.');
      form.reset();
      setEnrollStatus({ type: 'success', message: result.message });
    } catch (error) {
      setEnrollStatus({ type: 'error', message: error.message || 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="courses-hero">
        <div className="container courses-hero-content">
          <h1>Courses We Offer</h1>
          <p>Digital Marketing · WordPress Website Development · Graphics Designing · Shopify Store Development · Google Ads</p>
          <p>Inspiring digital marketing courses in Rawalpindi for budding tech visionaries. Customized learning to empower tomorrow’s tech leaders. Let’s ignite your tech ambitions with our tailored programs.</p>
        </div>
      </section>

      <section className="section courses-stats-section">
        <div className="container">
          <div className="courses-stats">
            <div><span>COMPLETED Courses</span><strong>150+</strong></div>
            <div><span>Happy Student</span><strong>80+</strong></div>
            <div><span>Years of experience</span><strong>5+</strong></div>
            <div><span>Client Ratings</span><strong>4.9</strong></div>
          </div>
        </div>
      </section>

      <section className="section section--alt courses-offerings-section">
        <div className="container">
          <SectionTitle
            center
            eyebrow="Courses we offer"
            title="Where Strategy Meets Digital Success"
            text="At Novamind, we offer digital marketing courses in Rawalpindi, blending strategic thinking with innovative digital solutions to help learners thrive. Your journey to success starts here."
          />
          <div className="grid grid--3">
            {courses.map((course) => (
              <article className="card" key={course.title}>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section enroll-section" id="enroll">
        <div className="container">
          <div className="enroll-wrapper">
            <div className="enroll-form-card">
              <div className="enroll-form-top">
                <h2>Enroll Now</h2>
              </div>
              <form className="enroll-form" onSubmit={handleEnrollmentSubmit}>
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input id="fullName" name="fullName" type="text" placeholder="Enter your full name" autoComplete="name" required />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input id="phone" name="phone" type="tel" placeholder="+92 300 1234567" autoComplete="tel" required />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
                </div>

                <div className="form-group">
                  <label htmlFor="course">Select Course *</label>
                  <select id="course" name="course" required defaultValue="">
                    <option value="" disabled>Choose a course</option>
                    {enrollmentOptions.map((course) => (
                      <option key={course.label} value={course.value}>{course.label}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="4"></textarea>
                </div>

                <button type="submit" className="enroll-submit" disabled={isSubmitting}>
                  <span>{isSubmitting ? 'Submitting...' : 'Enroll Now'}</span>
                  <ArrowUpRight size={19} />
                </button>

                {enrollStatus.message && (
                  <p role="status" aria-live="polite" className={`form-note form-status form-status--${enrollStatus.type}`}>
                    {enrollStatus.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

