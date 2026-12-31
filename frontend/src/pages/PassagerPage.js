import React from "react";

export default function PassagerPage({
  departRecherche,
  setDepartRecherche,
  arriveeRecherche,
  setArriveeRecherche,
  dateRecherche,
  setDateRecherche,
  voyageursRecherche,
  setVoyageursRecherche,
  chargerTrajets,
  messageReservation,
  trajetsFiltres,
  handleReserver,
}) {
  return (
    <div>
      <div className="search-banner">
        <h1>Où souhaitez-vous aller aujourd'hui ?</h1>
        <div className="search-bar-box">
          <div className="search-field">
            <span>Départ:</span>
            <input
              type="text"
              placeholder="Casablanca"
              value={departRecherche}
              onChange={(e) => setDepartRecherche(e.target.value)}
            />
          </div>
          <div className="search-field">
            <span>Arrivée:</span>
            <input
              type="text"
              placeholder="Rabat"
              value={arriveeRecherche}
              onChange={(e) => setArriveeRecherche(e.target.value)}
            />
          </div>
          <div className="search-field">
            <span>Date:</span>
            <input
              type="date"
              value={dateRecherche}
              onChange={(e) => setDateRecherche(e.target.value)}
            />
          </div>
          <div className="search-field">
            <span>Voyageurs:</span>
            <input
              type="number"
              min="1"
              value={voyageursRecherche}
              onChange={(e) => setVoyageursRecherche(e.target.value)}
            />
          </div>
          <button className="btn-orange" onClick={chargerTrajets}>
            Rechercher
          </button>
        </div>
      </div>

      <div className="page-content">
        <h2 style={{ marginBottom: "20px" }}>Trajets disponibles</h2>
        {messageReservation && (
          <p
            style={{
              marginBottom: "14px",
              color: "#0D735F",
              fontWeight: "bold",
            }}
          >
            {messageReservation}
          </p>
        )}

        {trajetsFiltres.length === 0 && (
          <p>Aucun trajet trouvé pour cette recherche.</p>
        )}

        {trajetsFiltres.map((t) => {
          const nomConducteur =
            t.conducteur_prenom || t.conducteur_nom
              ? `${t.conducteur_prenom || ""} ${t.conducteur_nom || ""}`.trim()
              : "Conducteur";

          return (
            <div className="trajet-row-card" key={t.id}>
              <div>
                <div>
                  <b>{nomConducteur}</b>
                  <span className="badge-note">4,9 ★</span>
                </div>
                <div className="trajet-meta">
                  🕒 {t.date_heure} &nbsp;|&nbsp; {t.places_disponibles}{" "}
                  places restantes &nbsp;|&nbsp; <b>{t.prix} DH</b>
                </div>
              </div>

              <div className="trajet-route">
                {t.lieu_depart} → {t.lieu_arrivee || "Destination"}
              </div>

              <div>
                <button
                  className="btn-vert"
                  onClick={() => handleReserver(t.id)}
                >
                  Réserver
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}