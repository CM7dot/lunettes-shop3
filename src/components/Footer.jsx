import "./Footer.css";
import logo from "../assets/logo.svg";
import { FiInstagram, FiTwitter, FiFacebook, FiMail } from "react-icons/fi";

const footerLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Collections", href: "#collections" },
  { label: "Nouveautés", href: "#nouveautes" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container footer-wrapper">
        <div className="footer-branding">
          <a className="footer-brand" href="#accueil">
            <img src={logo} alt="Logo Novagirly" className="footer-logo" />
            <span>Novagirly</span>
          </a>
          <p>
            Une vitrine lunettes au style plus soigné, pensée pour mieux convertir sur desktop comme sur
            mobile.
          </p>
        </div>

        <div className="footer-links">
          <h3>Navigation</h3>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p className="footer-placeholder">
            <FiMail aria-hidden="true" />
            Remplace ce texte par ton e-mail professionnel ou un formulaire de contact.
          </p>
          <div className="footer-socials" aria-label="Réseaux sociaux">
            <a href="#contact" aria-label="Instagram">
              <FiInstagram />
            </a>
            <a href="#contact" aria-label="Twitter">
              <FiTwitter />
            </a>
            <a href="#contact" aria-label="Facebook">
              <FiFacebook />
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {currentYear} Novagirly</span>
        <span>Version retravaillée : responsive, design et SEO.</span>
      </div>
    </footer>
  );
}

export default Footer;
