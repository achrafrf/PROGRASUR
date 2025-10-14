export default function Values() {
  return (
    <section className="values">
      <div className="container">
        <div className="section-title">
          <h2>Nos Valeurs</h2>
        </div>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon"><i className="fas fa-star"></i></div>
            <h3>Qualité</h3>
            <p>Fournir des services irréprochables qui dépassent les attentes.</p>
          </div>
          <div className="value-card">
            <div className="value-icon"><i className="fas fa-clock"></i></div>
            <h3>Fiabilité</h3>
            <p>Être ponctuels, respectueux et professionnels en toute circonstance.</p>
          </div>
          <div className="value-card">
            <div className="value-icon"><i className="fas fa-lightbulb"></i></div>
            <h3>Innovation</h3>
            <p>Utiliser les meilleures pratiques et technologies récentes.</p>
          </div>
          <div className="value-card">
            <div className="value-icon"><i className="fas fa-leaf"></i></div>
            <h3>Respect de l'environnement</h3>
            <p>Adopter des pratiques éco-responsables.</p>
          </div>
          <div className="value-card">
            <div className="value-icon"><i className="fas fa-smile"></i></div>
            <h3>Satisfaction Client</h3>
            <p>Placer la satisfaction des clients au cœur de notre démarche.</p>
          </div>
        </div>
      </div>
    </section>
  );
}