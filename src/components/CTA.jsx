import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { company } from '../data/content';
import './cta.css';

export default function CTA() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2>Have a project in mind?</h2>
          <p>
            Tell us what you are building. We will come back with a scope, a timeline
            and a realistic estimate — usually within two working days.
          </p>
        </div>
        <div className="cta__actions">
          <a href={`mailto:${company.email}`} className="btn btn--primary">
            Start a Conversation <ArrowRight size={18} />
          </a>
          <Link to="/services" className="btn btn--ghost">View Services</Link>
        </div>
      </div>
    </section>
  );
}
