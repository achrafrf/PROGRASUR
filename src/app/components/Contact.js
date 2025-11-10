'use client';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Merci pour votre message! Nous vous contacterons bientôt.');
    e.target.reset();
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-title">
          <h2>Contactez-nous</h2>
        </div>
        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
              <div>
                <h3>Adresse</h3>
                <p>Rue Riad L Baroussi, Centre d'affaires Plateau, 4ème étage N°12, Ville nouvelle SAFI</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon"><i className="fas fa-user"></i></div>
              <div>
                <h3>Gérant</h3>
                <p>CHAKIK AZZOUZ</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon"><i className="fas fa-phone"></i></div>
              <div>
                <h3>Téléphone</h3>
                <p>06 64 19 88 92</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon"><i className="fas fa-envelope"></i></div>
              <div>
                <h3>Email</h3>
                <p>progasur24@gmail.com</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon"><i className="fas fa-globe"></i></div>
              <div>
                <h3>Site Web</h3>
                <p>https://prograsur.vercel.app/</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon"><i className="fas fa-file-alt"></i></div>
              <div>
                <h3>Informations légales</h3>
                <p>N°RC : 14855<br />IF : 65928787<br />ICE : 00347221300070<br />TP : 46704955<br />CNSS : 5486456</p>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <form id="contactForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nom complet</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Téléphone</label>
                <input type="tel" id="phone" name="phone" />
              </div>
              <div className="form-group">
                <label htmlFor="service">Service intéressé</label>
                <select id="service" name="service">
                  <option value="">Sélectionnez un service</option>
                  <option value="gardiennage">Gardiennage</option>
                  <option value="nettoyage">Nettoyage</option>
                  <option value="jardinage">Jardinage</option>
                  <option value="externalisation">Externalisation</option>
                  <option value="ressources">Ressources Humaines</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required></textarea>
              </div>
              <button type="submit" className="btn">Envoyer le message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}