import React from "react";

export default function TrajetCards({ trajetsFiltres, handleReserver }) {
  if (!trajetsFiltres || trajetsFiltres.length === 0) {
    return (
      <div className="trajets-empty">
        <p>Aucun trajet ne correspond à votre recherche.</p>
      </div>
    );
  }

  return (
    <div className="trajets-list">
      {trajetsFiltres.map((trajet) => {
        const places = Number(trajet.places_disponibles ?? 0);
        const nomConducteur =
          trajet.conducteur_nom ||
          trajet.prenom ||
          `Conducteur #${trajet.conducteur_id || ""}`;

        return (
          <div className="trajet-card" key={trajet.id}>
            <div className="trajet-info">
              <div className="trajet-driver">
                <strong>{nomConducteur}</strong>
                {trajet.note && <span className="trajet-note">{trajet.note} ★</span>}
              </div>

              <div className="trajet-route">
                <span>{trajet.lieu_depart}</span>
                <span className="trajet-arrow">→</span>
                <span>{trajet.lieu_arrivee}</span>
              </div>

              <div className="trajet-meta">
                <span>{trajet.date_heure}</span>
                <span>•</span>
                <span>
                  {places} {places > 1 ? "places restantes" : "place restante"}
                </span>
              </div>
            </div>

            <div className="trajet-right">
              <div className="trajet-price">
                {Number(trajet.prix || 0).toFixed(2)} DH
              </div>

              <button
                type="button"
                className="btn-reserver"
                disabled={places <= 0}
                onClick={() => handleReserver(trajet.id)}
              >
                {places > 0 ? "Réserver" : "Complet"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}