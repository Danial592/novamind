import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { company } from '../data/content';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container footer__grid">

        {/* BRAND */}
        <div className="footer__brand">

          <div
            className="nav__logo"
            style={{ color: '#fff', marginBottom: 18 }}
          >
            <span className="nav__mark">N</span>
            <span>
              Nova<strong>Mind</strong>
            </span>
          </div>

          {/* Footer Heading */}
          <h3 className="footer__talk-title">
            Let's talk about <br />
            <span>your project</span>, <span>your idea</span>, <span>your vision</span>
          </h3>

          <p>
            A software house building web, mobile and cloud products for
            businesses that need engineering they can rely on.
          </p>

        </div>


        {/* COMPANY */}
        <div>
          <h4>Company</h4>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/about">About Us</Link>
            </li>

            <li>
              <Link to="/services">Services</Link>
            </li>
          </ul>
        </div>


        {/* SERVICES */}
        <div>
          <h4>Services</h4>

          <ul>

            <li>
              <Link to="/services/web-development">
                Website Development Services
              </Link>
            </li>

            <li>
              <Link to="/services/digital-marketing">
                Digital Marketing Services
              </Link>
            </li>

            <li>
              <Link to="/services/camera-surveillance">
                Camera Surveillance Services
              </Link>
            </li>

            <li>
              <Link to="/services/accounting-bookkeeping">
                Accounting &amp; Bookkeeping
              </Link>
            </li>

          </ul>
        </div>


        {/* CONTACT */}
        <div>
          <h4>Contact</h4>

          <ul className="footer__contact">

            <li>
              <Mail size={16} />
              <span>{company.email}</span>
            </li>

            <li>
              <Phone size={16} />
              <span>(051) 4840575</span>
            </li>

            <li>
              <MapPin size={16} />
              <span>
                Iran Rd, near Election Commission Office,
                C Block Block C Satellite Town,
                Rawalpindi, 46300
              </span>
            </li>

          </ul>
        </div>

      </div>


      {/* FOOTER BOTTOM */}
      <div className="container footer__bottom">

        <span>
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </span>

        <span>
          Privacy Policy · Terms of Service
        </span>

      </div>

    </footer>
  );
}