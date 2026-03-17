import { Star } from 'lucide-react';
import './ReviewsMarquee.css';

const reviews = [
  { id: 1, text: "Beste Qualität am Niederrhein. Kaufe hier regelmäßig für unser Restaurant ein.", author: "Michael S." },
  { id: 2, text: "Der Pak Choi ist ein Traum! So knackig und frisch, man merkt die kurzen Wege.", author: "Anna K." },
  { id: 3, text: "Super sympathischer Familienbetrieb. Man schmeckt die Leidenschaft, mit der hier gearbeitet wird.", author: "Jonas T." },
  { id: 4, text: "Die Hydroponik-Anlage ist extrem beeindruckend. Zukunftsfähiger Gemüsebau live.", author: "Laura W." },
  { id: 5, text: "Absolut zuverlässiger Partner für den Großhandel. Immer frisch, immer pünktlich.", author: "Thomas B." },
  { id: 6, text: "Meine erste Wahl für regionale Produkte. Tolle Auswahl und ehrlicher Anbau.", author: "Sabine F." }
];

const ReviewsMarquee = () => {
  return (
    <section className="reviews-section">
      <div className="container text-center mb-md">
        <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
          Das sagen unsere Kunden & Partner
        </h2>
      </div>
      
      <div className="marquee-container">
        <div className="marquee-content">
          {/* We duplicate the reviews array to create a seamless infinite loop */}
          {[...reviews, ...reviews, ...reviews].map((review, index) => (
            <div key={`${review.id}-${index}`} className="review-card">
              <div className="review-stars mb-sm">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--color-deep-soil)" color="var(--color-deep-soil)" />
                ))}
              </div>
              <p className="review-text">{review.text}</p>
              <p className="review-author mt-sm">— {review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsMarquee;
