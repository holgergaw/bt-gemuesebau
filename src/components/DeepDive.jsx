import { useEffect } from 'react';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import './DeepDive.css';
import rootsImg from '../assets/brand/roots.png';

const DeepDive = () => {
  const revealRef = useRevealOnScroll();
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const bgImage = document.querySelector('.parallax-bg');
      if (bgImage) {
        // Subtle slow scroll effect relative to page scroll
        bgImage.style.transform = `translateY(${scrolled * 0.2}px)`;
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hydroponik" className="deepdive-section" ref={revealRef}>
      <div className="parallax-wrapper">
        <div 
          className="parallax-bg"
          style={{ backgroundImage: `url(${rootsImg})` }}
        ></div>
        <div className="parallax-overlay"></div>
      </div>
      
      <div className="container deepdive-content">
        <div className="deepdive-card reveal-right">
          <span className="overline-text">Der Anbau</span>
          <h2>Wurzeln im Wasser.<br/>Fokus auf Geschmack.</h2>
          <p>
            Wir gehen neue Wege im Anbau. Unsere hochmodernen Hydroponik-Systeme ermöglichen uns einen Kreislauf der Natur: 
            90 % weniger Wasserverbrauch, sauberste Wurzeln und 100 % knackige Frische. Ein kontrolliertes, reines Umfeld, 
            in dem Gemüse sein volles Potenzial entfaltet.
          </p>
          
          <div className="stats-grid mt-md">
            <div className="stat-item">
              <span className="stat-value text-hydro">-90%</span>
              <span className="stat-label">Wasserverbrauch</span>
            </div>
            <div className="stat-item">
              <span className="stat-value text-hydro">0%</span>
              <span className="stat-label">Bodenpestizide</span>
            </div>
            <div className="stat-item">
              <span className="stat-value text-hydro">365</span>
              <span className="stat-label">Tage Frische-Garantie</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeepDive;
