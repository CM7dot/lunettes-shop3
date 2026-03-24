import "./Benefits.css";
import { FiSun, FiEye, FiHeart } from "react-icons/fi";

const benefits = [
  {
    icon: <FiEye aria-hidden="true" />,
    title: "Confort au quotidien",
    description:
      "Des montures pensées pour accompagner le rythme de tous les jours avec légèreté et équilibre.",
  },
  {
    icon: <FiSun aria-hidden="true" />,
    title: "Styles pour chaque moment",
    description:
      "Des silhouettes optiques et solaires faciles à associer, du look minimaliste au modèle affirmé.",
  },
  {
    icon: <FiHeart aria-hidden="true" />,
    title: "Sélection tendance",
    description:
      "Une présentation claire des nouveautés pour aider vos visiteurs à repérer vite leurs coups de cœur.",
  },
];

function Benefits() {
  return (
    <section className="benefits" id="collections" aria-labelledby="benefits-title">
      <div className="container benefits-wrapper">
        <div className="section-heading">
          <p className="section-kicker">Collections</p>
          <h2 id="benefits-title">Une expérience plus claire, plus élégante, plus rassurante</h2>
          <p className="section-intro">
            Cette section renforce la crédibilité du site avec un message de marque simple et des bénéfices
            immédiatement compréhensibles.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((item) => (
            <article className="benefit-card" key={item.title}>
              <div className="benefit-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
