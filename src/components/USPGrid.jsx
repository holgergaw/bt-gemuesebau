import { Leaf, Droplets, Sun } from 'lucide-react';
import './USPGrid.css';

const USPGrid = () => {
  const usps = [
    {
      icon: <Leaf size={40} />,
      title: "Handwerk & Tradition",
      description: "Tief verwurzelt in Straelen. Wir vereinen jahrelange Erfahrung im Gemüsebau mit dem Anspruch an kompromisslose Qualität."
    },
    {
      icon: <Droplets size={40} />,
      title: "Hydro-Innovation",
      description: "Unser intelligenter Wasserkreislauf spart bis zu 90% Wasser im Vergleich zum konventionellen Anbau – für eine nachhaltigere Ernte."
    },
    {
      icon: <Sun size={40} />,
      title: "Tägliche Frische",
      description: "Von der Pflanze direkt in den Handel. Durch kurze Wege in NRW garantieren wir maximale Haltbarkeit und vollen Geschmack."
    }
  ];

  return (
    <section className="section section-mist usp-section">
      <div className="container">
        <div className="text-center mb-lg">
          <span className="overline-text">Warum BT Gemüse</span>
          <h2>Die perfekte Symbiose</h2>
        </div>
        
        <div className="usp-grid">
          {usps.map((usp, index) => (
            <div key={index} className="usp-card">
              <div className="usp-icon-wrapper">
                {usp.icon}
              </div>
              <h3>{usp.title}</h3>
              <p>{usp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default USPGrid;
