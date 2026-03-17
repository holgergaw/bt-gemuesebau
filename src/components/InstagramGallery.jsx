import { Instagram } from 'lucide-react';
import './InstagramGallery.css';

import post1 from '../assets/instagram/post1.jpg';
import post2 from '../assets/instagram/post2.jpg';
import post3 from '../assets/instagram/post3.jpg';
import post4 from '../assets/instagram/post4.jpg';

const instaPosts = [
  { id: 1, url: post1, tall: true },
  { id: 2, url: post2, tall: false },
  { id: 3, url: post3, tall: false },
  { id: 4, url: post4, tall: true }
];

const InstagramGallery = () => {
  return (
    <section className="section section-light insta-section">
      <div className="container">
        <div className="insta-header text-center mb-lg">
          <span className="overline-text">@gemuesebau_bt</span>
          <h2>Lebendiger Betrieb</h2>
          <p className="max-w-600 mx-auto">
            Folgen Sie uns auf Instagram für ungeschönte Einblicke in unseren Alltag. 
            Direkt aus dem Gewächshaus, direkt vom Feld.
          </p>
        </div>

        <div className="insta-grid">
          {instaPosts.map((post) => (
            <a 
              key={post.id} 
              href="https://www.instagram.com/gemuesebau_bt/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`insta-item ${post.tall ? 'insta-tall' : ''}`}
            >
              <img src={post.url} alt="Instagram Einblick" loading="lazy" />
              <div className="insta-overlay">
                <Instagram size={32} color="var(--color-white)" />
              </div>
            </a>
          ))}
        </div>
        
        <div className="text-center mt-lg">
          <a 
            href="https://www.instagram.com/gemuesebau_bt/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-secondary"
          >
            Auf Instagram folgen
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramGallery;
