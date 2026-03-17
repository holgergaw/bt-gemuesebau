import './Intro.css';
import leoImg from '../assets/brand/family.png';
import useRevealOnScroll from '../hooks/useRevealOnScroll';

const Intro = () => {
  const revealRef = useRevealOnScroll();

  return (
    <section id="philosophie" className="section section-light intro-section" ref={revealRef}>
      <div className="container intro-container">
        
        <div className="intro-text reveal-left">
          <span className="overline-text">Die DNA von BT Gemüse</span>
          <h2>Gedacht für morgen.<br/>Gewachsen am Niederrhein.</h2>
          <p className="lead-text mt-sm">
            Seit Generationen schlägt unser Herz in Straelen für den Gemüsebau. Doch Tradition bedeutet für uns nicht Stillstand. 
          </p>
          <p>
            Wir vereinen ehrliches Handwerk mit modernster Hydroponik – für Ressourcen, die geschont werden, und Qualität, die man jeden Tag schmecken kann. Unsere Mission ist es, den Spagat zwischen natürlicher Regionalität und skalierbarer Innovation zu meistern.
          </p>
          
          <div className="founder-quote mt-md">
            „Wir pflanzen nicht nur Salate. Wir kultivieren die Zukunft unserer Ernährung, direkt vor der eigenen Haustür.“
            <span className="quote-author">– Leo Berghs-Trienekens</span>
          </div>
        </div>

        <div className="intro-image-wrapper reveal-right">
          <img 
            src={leoImg} 
            alt="Leo Berghs-Trienekens und Familie im Gewächshaus" 
            className="intro-image"
          />
          <div className="experience-badge">
            <span className="exp-number">100%</span>
            <span className="exp-text">Familien-<br/>betrieb</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Intro;
