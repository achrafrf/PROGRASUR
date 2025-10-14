'use client';
import { useState, useEffect } from 'react';
import { useSmoothScroll } from './SmoothScrollContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTextVisible, setIsTextVisible] = useState(false);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTextVisible(true);
    }, 300);
    
    return () => clearTimeout(timer);
  }, []);

  const handleNavClick = (sectionId, e) => {
    e.preventDefault();
    scrollToSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <header>
      <div className="container header-container">
        <div className="logo">
          <img src="/logo.png" alt="PROGASUR Logo" />
          <div className={`logo-text ${isTextVisible ? 'logo-text-visible' : ''}`}>
            <h1>PROGASUR</h1>
            <p>Professionnel de Gardiennage et Sécurité</p>
          </div>
        </div>
        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li><a href="#accueil" onClick={(e) => handleNavClick('accueil', e)}>Accueil</a></li>
            <li><a href="#apropos" onClick={(e) => handleNavClick('apropos', e)}>À propos</a></li>
            <li><a href="#services" onClick={(e) => handleNavClick('services', e)}>Services</a></li>
            <li><a href="#fondatrice" onClick={(e) => handleNavClick('fondatrice', e)}>Fondatrice</a></li>
            <li><a href="#contact" onClick={(e) => handleNavClick('contact', e)}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}