import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Products from "./components/Products";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu principal
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Benefits />
        <Products />
      </main>

      <Footer />
    </>
  );
}

export default App;
