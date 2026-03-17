import { ArrowRight } from 'lucide-react';
import './Hero.css';
import heroImg from '../assets/brand/hero_real.jpg';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-video-wrapper">
        {/* We use a beautiful CSS gradient and an image placeholder here until a real video is available */}
        <div className="hero-overlay"></div>
        <img 
          src={heroImg} 
          alt="Hydroponic greenhouse" 
          className="hero-media"
        />
      </div>

      <div className="hero-content container animate-fade-in">
        <h1 className="hero-title">
          Wo Tradition<br />
          <span className="text-hydro">tief wurzelt</span><br />
          und Innovation wächst.
        </h1>
        <p className="hero-subtitle">
          Gemüsebau einer neuen Generation. Kontrollierte Frische, 
          maximale Qualität und ehrliches Handwerk aus Straelen.
        </p>
        <div className="hero-actions mt-md">
          <a href="#hydroponik" className="btn btn-primary d-inline-flex gap-sm">
            Die Vorteile der Hydroponik entdecken <ArrowRight size={18} />
          </a>
        </div>
      </div>
      
      <div className="hero-scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
