import React from "react";

export default function PassagerAccueilPage({
  setPage,
  departRecherche,
  setDepartRecherche,
  arriveeRecherche,
  setArriveeRecherche,
}) {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Partagez vos trajets quotidiens en toute simplicité</h1>
        <p>
          Trouvez un conducteur de confiance ou proposez vos places libres
          pour voyager économique et écologique
        </p>

        <div className="hero-buttons-row">
          <button className="btn-vert" onClick={() => setPage("passager")}>
            Rechercher un Trajet
          </button>
          <button
            className="btn-outline-vert"
            onClick={() => setPage("conducteur")}
          >
            Proposer un trajet
          </button>
        </div>

        <div className="quick-search-box">
          <div className="quick-search-title">
            🚗 Trouvez votre prochain trajet
          </div>
          <div className="quick-inputs">
            <input
              type="text"
              placeholder="De: Casablanca"
              value={departRecherche}
              onChange={(e) => setDepartRecherche(e.target.value)}
            />
            <span>→</span>
            <input
              type="text"
              placeholder="À: Rabat"
              value={arriveeRecherche}
              onChange={(e) => setArriveeRecherche(e.target.value)}
            />
          </div>
          <button
            className="btn-orange"
            style={{ width: "100%", marginBottom: "8px" }}
            onClick={() => setPage("passager")}
          >
            Chercher un Trajet
          </button>
          <button
            className="btn-outline-vert"
            style={{ width: "100%" }}
            onClick={() => setPage("conducteur")}
          >
            Proposer un trajet
          </button>
        </div>
      </div>

      <div className="hero-image">
        <img src="/carProjet.png" alt="Voiture Partageo" />
      </div>
    </section>
  );
}