'use client';
import { useState } from 'react';

export default function Services() {
  const [activeService, setActiveService] = useState('gardiennage');

  const servicesData = {
    gardiennage: [
      { icon: 'fas fa-eye', title: 'Surveillance 24/7', description: 'Surveillance continue de vos locaux et biens' },
      { icon: 'fas fa-door-closed', title: 'Contrôle d\'Accès', description: 'Gestion des entrées et sorties de votre établissement' },
      { icon: 'fas fa-exclamation-triangle', title: 'Gestion des Incidents', description: 'Intervention rapide et professionnelle en cas d\'incident' },
      { icon: 'fas fa-shield-alt', title: 'Vérification de Systèmes d\'Alarme', description: 'Contrôle et maintenance de vos systèmes de sécurité' },
      { icon: 'fas fa-calendar-alt', title: 'Sécurité Événementielle', description: 'Sécurisation de vos événements privés ou professionnels' }
    ],
    nettoyage: [
      { icon: 'fas fa-building', title: 'Nettoyage de Bureaux' },
      { icon: 'fas fa-home', title: 'Nettoyage Résidentiel' },
      { icon: 'fas fa-industry', title: 'Nettoyage Industriel' },
      { icon: 'fas fa-tools', title: 'Nettoyage Après Travaux' },
      { icon: 'fas fa-window-restore', title: 'Nettoyage de Vitres' },
      { icon: 'fas fa-rug', title: 'Nettoyage de Moquettes et Tapis' },
      { icon: 'fas fa-utensils', title: 'Nettoyage Restaurant' },
      { icon: 'fas fa-hotel', title: 'Nettoyage Hôtel' },
      { icon: 'fas fa-warehouse', title: 'Nettoyage Locaux' },
      { icon: 'fas fa-spray-can', title: 'Hygiène 3D' }
    ],
    jardinage: [
      { icon: 'fas fa-seedling', title: 'Entretien de Jardins' },
      { icon: 'fas fa-cut', title: 'Taille de Haies' },
      { icon: 'fas fa-leaf', title: 'Tonte de Pelouse' },
      { icon: 'fas fa-spa', title: 'Plantation de Fleurs et Plantes' },
      { icon: 'fas fa-tree', title: 'Aménagement Paysager' },
      { icon: 'fas fa-broom', title: 'Nettoyage de Jardins' },
      { icon: 'fas fa-weed', title: 'Désherbage' },
      { icon: 'fas fa-tint', title: 'Arrosage Automatique' }
    ],
    externalisation: [
      { icon: 'fas fa-building', title: 'Prestation de gestion de syndic et activités connexes' },
      { icon: 'fas fa-utensils', title: 'Externalisation de services de restauration' },
      { icon: 'fas fa-hotel', title: 'Externalisation des services hôteliers' }
    ],
    ressources: [
      { icon: 'fas fa-users', title: 'Main-d\'œuvre qualifiée' },
      { icon: 'fas fa-tools', title: 'Techniciens' },
      { icon: 'fas fa-cogs', title: 'Techniciens spécialisés' },
      { icon: 'fas fa-user-tie', title: 'Cadres' }
    ]
  };

  return (
    <section id="services">
      <div className="container">
        <div className="section-title">
          <h2>Nos Services</h2>
        </div>
        <div className="services-tabs">
          <button 
            className={`service-tab ${activeService === 'gardiennage' ? 'active' : ''}`}
            onClick={() => setActiveService('gardiennage')}
          >
            Gardiennage
          </button>
          <button 
            className={`service-tab ${activeService === 'nettoyage' ? 'active' : ''}`}
            onClick={() => setActiveService('nettoyage')}
          >
            Nettoyage
          </button>
          <button 
            className={`service-tab ${activeService === 'jardinage' ? 'active' : ''}`}
            onClick={() => setActiveService('jardinage')}
          >
            Jardinage
          </button>
          <button 
            className={`service-tab ${activeService === 'externalisation' ? 'active' : ''}`}
            onClick={() => setActiveService('externalisation')}
          >
            Externalisation
          </button>
          <button 
            className={`service-tab ${activeService === 'ressources' ? 'active' : ''}`}
            onClick={() => setActiveService('ressources')}
          >
            Ressources Humaines
          </button>
        </div>
        
        <div className="service-content active">
          <div className="service-grid">
            {servicesData[activeService].map((item, index) => (
              <div key={index} className="service-item">
                <div className="service-icon"><i className={item.icon}></i></div>
                <h3>{item.title}</h3>
                {item.description && <p>{item.description}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}