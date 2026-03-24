import "./Navbar.css";
import logo from "../assets/logo.svg";
import { FiMenu, FiX, FiShoppingBag } from "react-icons/fi";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Collections", href: "#collections" },
  { label: "Nouveautés", href: "#nouveautes" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };

    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a className="brand" href="#accueil" aria-label="Aller à l'accueil Novagirly">
          <img src={logo} alt="Logo Novagirly" className="logo" />
          <span>Novagirly</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav
          id="primary-navigation"
          className={`nav-panel ${menuOpen ? "is-open" : ""}`}
          aria-label="Navigation principale"
        >
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="nav-cta" href="#nouveautes" onClick={() => setMenuOpen(false)}>
            <FiShoppingBag aria-hidden="true" />
            Voir la sélection
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
