'use client';

export default function Footer() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <img src="./logo.png" alt="PROGASUR Logo" />
            <p>Professionnel de Gardiennage et Sécurité</p>
          </div>
          <div className="footer-links">
            <h3>Liens rapides</h3>
            <ul>
              <li><a href="#accueil" onClick={(e) => { e.preventDefault(); scrollToSection('accueil'); }}>Accueil</a></li>
              <li><a href="#apropos" onClick={(e) => { e.preventDefault(); scrollToSection('apropos'); }}>À propos</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a></li>
              <li><a href="#fondatrice" onClick={(e) => { e.preventDefault(); scrollToSection('fondatrice'); }}>Fondatrice</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a></li>
            </ul>
          </div>
          <div className="footer-services">
            <h3>Nos services</h3>
            <ul>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Gardiennage</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Nettoyage</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Jardinage</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Externalisation</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Ressources Humaines</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h3>Contact</h3>
            <p><i className="fas fa-map-marker-alt"></i> Rue Riad L Baroussi, SAFI</p>
            <p><i className="fas fa-phone"></i> 06 64 19 88 92</p>
            <p><i className="fas fa-envelope"></i> progasur24@gmail.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 PROGASUR. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}