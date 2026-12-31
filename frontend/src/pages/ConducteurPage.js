import React from "react";

export default function ConducteurPage({
  setAfficherFormTrajet,
  afficherFormTrajet,
  handleAjouterTrajet,
  lieuDepart,
  setLieuDepart,
  lieuArrivee,
  setLieuArrivee,
  dateHeure,
  setDateHeure,
  places,
  setPlaces,
  prix,
  setPrix,
  messageTrajet,
  trajets,
  demandes = [],
  handleSupprimerTrajet,
}) {
  return (
    <div>
      <div
        className="driver-banner"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ zIndex: 1 }}>
          <h1>Vous prenez la route bientôt ?</h1>
          <p>Proposez de nouvelles places pour amortir vos frais.</p>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            zIndex: 1,
          }}
        >
          <img
            src="/carProjet.png"
            alt="Voiture Partageo"
            style={{ width: "380px", objectFit: "contain" }}
          />
          <button
            className="btn-vert"
            onClick={() => setAfficherFormTrajet(!afficherFormTrajet)}
            style={{
              position: "absolute",
              bottom: "12px",
              right: "12px",
            }}
          >
            + Proposer Un Trajet
          </button>
        </div>
      </div>

      <div className="page-content">
        {afficherFormTrajet && (
          <div
            className="driver-card"
            style={{ marginBottom: "30px", maxWidth: "600px" }}
          >
            <h3>Publier un nouveau trajet</h3>
            <form onSubmit={handleAjouterTrajet}>
              <div className="form-group">
                <label>Lieu de départ :</label>
                <input
                  type="text"
                  value={lieuDepart}
                  onChange={(e) => setLieuDepart(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Lieu d'arrivée :</label>
                <input
                  type="text"
                  value={lieuArrivee}
                  onChange={(e) => setLieuArrivee(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Date et heure :</label>
                <input
                  type="datetime-local"
                  value={dateHeure}
                  onChange={(e) => setDateHeure(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Places disponibles :</label>
                <input
                  type="number"
                  min="1"
                  value={places}
                  onChange={(e) => setPlaces(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Prix (DH) :</label>
                <input
                  type="number"
                  value={prix}
                  onChange={(e) => setPrix(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-vert">
                Publier
              </button>
            </form>
          </div>
        )}

        {messageTrajet && (
          <p
            style={{
              marginBottom: "16px",
              color: "#0D735F",
              fontWeight: "bold",
            }}
          >
            {messageTrajet}
          </p>
        )}

        <h2 style={{ marginBottom: "16px" }}>
          Passagers inscrits sur mes trajets
        </h2>

        {demandes.length === 0 ? (
          <p style={{ color: "#6b7280", marginBottom: "30px" }}>
            Aucune réservation pour le moment sur vos trajets.
          </p>
        ) : (
          <div style={{ marginBottom: "35px" }}>
            {demandes.map((d) => {
              const nomPassager =
                d.passager_prenom || d.passager_nom
                  ? `${d.passager_prenom || ""} ${d.passager_nom || ""}`.trim()
                  : "Passager";

              return (
                <div
                  className="trajet-row-card"
                  key={d.reservation_id}
                  style={{
                    marginBottom: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "20px",
                    }}
                  >
                    <div>
                      <b>{nomPassager}</b>
                      <div style={{ color: "#0D735F", fontSize: "13px" }}>
                        Réservation confirmée
                      </div>
                    </div>
                    <div
                      style={{
                        borderLeft: "1px solid #d1d5db",
                        paddingLeft: "18px",
                        fontSize: "14px",
                        color: "#374151",
                      }}
                    >
                      <div>
                        <b>
                          {d.lieu_depart} → {d.lieu_arrivee}
                        </b>
                      </div>
                      <div style={{ color: "#6b7280" }}>🕒 {d.date_heure}</div>
                    </div>
                  </div>

                  <div>
                    <span
                      style={{
                        backgroundColor: "#ecfdf5",
                        color: "#0D735F",
                        padding: "6px 14px",
                        borderRadius: "20px",
                        fontWeight: "600",
                        fontSize: "13px",
                      }}
                    >
                      ✓ Place réservée
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <h2 style={{ marginBottom: "20px" }}>Mes trajets publiés</h2>
        {trajets.length === 0 ? (
          <p style={{ color: "#6b7280" }}>
            Vous n'avez encore publié aucun trajet.
          </p>
        ) : (
          <div className="grid-2">
            {trajets.map((t) => (
              <div className="driver-card" key={t.id}>
                <h3>
                  {t.lieu_depart} → {t.lieu_arrivee || "Destination"}
                </h3>
                <div className="driver-price">{t.prix} DH</div>
                <p style={{ color: "#6b7280" }}>
                  {t.places_disponibles} places disponibles • {t.date_heure}
                </p>
                <div className="driver-actions">
                  <button
                    className="btn-supprimer"
                    onClick={() => handleSupprimerTrajet(t.id)}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}