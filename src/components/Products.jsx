import "./Products.css";
import { FiArrowRight, FiHeart, FiStar } from "react-icons/fi";

const products = [
  {
    id: "eveuss",
    name: "Lunettes Eveuss",
    category: "Optique",
    price: "89€",
    oldPrice: "109€",
    badge: "Best-seller",
    image:
      "https://originel-eyewear.com/cdn/shop/files/EVEUSS_LUNETTE_DE_VUE_FEMME_ORIGINEL_750x.jpg?v=1690365406",
  },
  {
    id: "mase",
    name: "Lunettes Mase",
    category: "Minimaliste",
    price: "129€",
    oldPrice: "149€",
    badge: "Nouveau",
    image:
      "https://originel-eyewear.com/cdn/shop/files/originel-eyewear-france-lunette-de-vue-femme-original-moderne-essayage-virtuel_550x.jpg?v=1694164884",
  },
  {
    id: "canthal",
    name: "Lunettes Canthal",
    category: "Statement",
    price: "199€",
    oldPrice: "229€",
    badge: "Édition style",
    image:
      "https://originel-eyewear.com/cdn/shop/files/originel-eyewear-france-lunette-de-vue-ecaille-combinee-noir-blanc-moderne-tendance_1445x.jpg?v=1694168552",
  },
  {
    id: "cleare",
    name: "Lunettes Cleare",
    category: "Transparent",
    price: "250€",
    oldPrice: "290€",
    badge: "Premium",
    image:
      "https://originel-eyewear.com/cdn/shop/files/ORIGINEL_EYEWEAR_FRANCE_LUNETTE_DE_VUE_TRANSPARENTE_TENDANCE_550x.jpg?v=1694103586",
  },
];

function Products() {
  return (
    <section className="products" id="nouveautes" aria-labelledby="products-title">
      <div className="container products-wrapper">
        <div className="products-header">
          <div>
            <p className="section-kicker">Nouveautés</p>
            <h2 id="products-title" className="section-title">
              Une grille produit plus claire et plus premium
            </h2>
          </div>
          <p>
            Les cartes ci-dessous ont été retravaillées pour mieux respirer, mieux s’adapter au mobile et
            guider l’utilisateur vers l’action.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-media">
                <span className="product-badge">{product.badge}</span>
                <button type="button" className="product-favorite" aria-label={`Ajouter ${product.name} aux favoris`}>
                  <FiHeart aria-hidden="true" />
                </button>
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>

              <div className="product-body">
                <div className="product-meta">
                  <span>{product.category}</span>
                  <span className="product-rating">
                    <FiStar aria-hidden="true" /> 4.8
                  </span>
                </div>

                <h3>{product.name}</h3>

                <div className="product-prices">
                  <strong>{product.price}</strong>
                  <span>{product.oldPrice}</span>
                </div>

                <a href="#contact" className="product-link">
                  Découvrir ce modèle
                  <FiArrowRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
