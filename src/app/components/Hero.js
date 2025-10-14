'use client';

export default function Hero() {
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
    <section className="hero" id="accueil">
      <div className="container">
        <h2>Des services complets pour un environnement parfait</h2>
        <p>Votre partenaire de confiance pour des services de gardiennage, nettoyage et jardinage</p>
        <a href="#contact" className="btn" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contactez-nous</a>
      </div>
    </section>
  );
}