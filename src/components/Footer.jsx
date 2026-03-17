import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section-dark">
      <div className="container">
        <div className="footer-grid">
          {/* Brand & Contact */}
          <div className="footer-col">
            <h3 className="footer-brand"><span className="text-hydro">BT</span> Gemüse</h3>
            <p className="footer-desc">
              Seit Generationen schlägt unser Herz in Straelen für den Gemüsebau. Tradition, die weiterdenkt.
            </p>
            <div className="contact-info mt-sm">
              <div className="contact-item">
                <MapPin size={18} />
                <span>Musterstraße 123, 47638 Straelen</span>
              </div>
              <div className="contact-item">
                <Phone size={18} />
                <span>+49 (0) 2834 123456</span>
              </div>
              <div className="contact-item">
                <Mail size={18} />
                <span>info@bt-gemuesebau.de</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="footer-col">
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="/#philosophie">Philosophie & Familie</a></li>
              <li><a href="/#hydroponik">Hydroponik</a></li>
              <li><a href="/#anbau">Anbau & Kultur</a></li>
              <li><Link to="/karriere">Karriere</Link></li>
            </ul>
          </div>

          {/* Business & Trust */}
          <div className="footer-col">
            <h4 className="footer-title">B2B & Partner</h4>
            <ul className="footer-links">
              <li><Link to="/kontakt">Händler-Anfragen</Link></li>
              <li><Link to="/qualitaet">Qualitätsmanagement</Link></li>
              <li><Link to="/zertifikate">Zertifikate</Link></li>
            </ul>
            <div className="mt-md">
              <p className="small-text opacity-70 mb-sm">Zertifiziert nach:</p>
              <div className="trust-badges">
                {/* Placeholders for actual certification logos */}
                <div className="badge-placeholder">QS</div>
                <div className="badge-placeholder">GlobalGAP</div>
                <div className="badge-placeholder">IFS</div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom mt-xl">
          <div className="footer-bottom-flex">
            <p className="copyright">&copy; {new Date().getFullYear()} Berghs-Trienekens / BT Gemüse. Alle Rechte vorbehalten.</p>
            <div className="legal-links">
              <Link to="/impressum">Impressum</Link>
              <Link to="/datenschutz">Datenschutz</Link>
            </div>
          </div>
          <p className="anti-stock-guarantee mt-sm text-center">
            <small>100% BT Gemüse: Alle Bilder auf dieser Website stammen direkt aus unserem Betrieb und zeigen unsere Kolleginnen und Kollegen in Straelen.</small>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
