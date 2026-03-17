import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <Link to="/" className="logo">
          <span className="logo-bt">BT</span> Gemüse
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <a href="#philosophie" className="nav-link">Philosophie & Familie</a>
          <a href="#hydroponik" className="nav-link">Hydroponik</a>
          <a href="#anbau" className="nav-link">Anbau</a>
        </nav>

        <div className="header-actions">
          <Link to="/kontakt" className="btn btn-primary d-none-mobile">Kontakt aufnehmen</Link>
          <button 
            className="mobile-menu-toggle d-desktop-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="container">
          <Link to="/" className="nav-link">Home</Link>
          <a href="#philosophie" className="nav-link">Philosophie & Familie</a>
          <a href="#hydroponik" className="nav-link">Hydroponik</a>
          <a href="#anbau" className="nav-link">Anbau</a>
          <Link to="/kontakt" className="btn btn-primary mt-sm" style={{width: '100%'}}>Kontakt aufnehmen</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
