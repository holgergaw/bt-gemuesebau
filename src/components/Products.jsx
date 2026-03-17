import useRevealOnScroll from '../hooks/useRevealOnScroll';
import './Products.css';
import pakchoiImg from '../assets/brand/pakchoi.png';
import lettuceImg from '../assets/brand/lettuce.png';
import cucumberImg from '../assets/brand/cucumber.png';

const Products = () => {
  const revealRef = useRevealOnScroll();
  const products = [
    {
      title: "Pak Choi",
      category: "Exoten & Innovation",
      image: pakchoiImg,
      desc: "Angebaut in unseren Hydroponik-Rinnen für maximale Sauberkeit und Haltbarkeit."
    },
    {
      title: "Kopfsalat",
      category: "Klassiker & Tradition",
      image: lettuceImg,
      desc: "Beste niederrheinische Qualität, täglich frisch geerntet und direkt ausgeliefert."
    },
    {
      title: "Mini-Gurken",
      category: "Snack & Frische",
      image: cucumberImg,
      desc: "Knackige Snacks aus kontrolliertem Anbau für den bewussten Genuss."
    }
  ];

  return (
    <section id="anbau" className="section section-light products-section" ref={revealRef}>
      <div className="container">
        <div className="section-header mb-lg reveal">
          <span className="overline-text">Portfolio</span>
          <h2>Anbau & Kultur</h2>
          <p className="max-w-600">
            Vielfalt, die man sieht und schmeckt. Wir kultivieren eine breite Palette an Gemüsesorten, 
            angepasst an die Bedürfnisse unserer Partner im Lebensmittelhandel.
          </p>
        </div>

        <div className="products-grid reveal-stagger">
          {products.map((product, index) => (
            <div key={index} className="product-card">
              <div className="product-image-wrapper">
                <img src={product.image} alt={product.title} />
                <span className="product-category">{product.category}</span>
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                <p>{product.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
