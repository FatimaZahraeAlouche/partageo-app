export default function VisiteurPage({ allerVersAuth }) {
  return (
    <div>
      <section className="hero">
        <div className="hero-text">
          <h1>Partagez vos trajets quotidiens en toute simplicité</h1>
          <p>
            Découvrez la plateforme librement et créez votre compte pour
            accéder aux trajets, publier ou réserver.
          </p>
          <div className="hero-buttons">
            <button
              className="btn-vert"
              onClick={() => allerVersAuth("register")}
            >
              Créer un compte
            </button>
            <button
              className="btn-outline"
              onClick={() => allerVersAuth("login")}
            >
              Se connecter
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img src="/carProjet.png" alt="Voiture Partageo" />
        </div>
      </section>

      <section id="pourquoi" className="section">
        <h2>Pourquoi choisir Partageo ?</h2>
        <div className="grid-3">
          <div className="feature-card">
            <div className="feature-icon">$</div>
            <h3>Trajets économiques</h3>
            <p>
              Partagez les frais de carburant et réduisez vos dépenses de
              déplacement au quotidien.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Inscription rapide</h3>
            <p>
              Créez votre compte en quelques secondes pour publier un trajet
              ou réserver votre place.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Conducteurs vérifiés</h3>
            <p>
              Consultez les profils et les avis des membres avant chaque
              trajet pour voyager en confiance.
            </p>
          </div>
        </div>
      </section>

      <section id="avis" className="section">
        <h2>Ce que disent nos utilisateurs</h2>
        <div className="grid-3">
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p className="review-text">
              Une excellente plateforme pour mes trajets quotidiens ! Super
              simple et économique.
            </p>
            <div className="review-author">Sara T.</div>
            <div className="review-date">il y a 2 jours</div>
          </div>
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p className="review-text">
              Trajet rapide et confortable, conducteur très sérieux et départ
              à l'heure.
            </p>
            <div className="review-author">Ahmed B.</div>
            <div className="review-date">il y a 5 jours</div>
          </div>
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p className="review-text">
              Très pratique pour partager les frais et rencontrer des
              personnes de confiance.
            </p>
            <div className="review-author">Yasmine L.</div>
            <div className="review-date">il y a 1 semaine</div>
          </div>
        </div>
      </section>
    </div>
  );
}