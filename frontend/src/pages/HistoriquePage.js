import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function HistoriquePage({ user }) {
  const [trajetsProposes, setTrajetsProposes] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    if (!user || !user.id) return;

    axios
      .get(`${API_URL}/historique.php?utilisateur_id=${user.id}`)
      .then((res) => {
        setTrajetsProposes(res.data.trajets_proposes || []);
        setReservations(res.data.reservations || []);
        setLoading(false);
      })
      .catch(() => {
        setErreur("Impossible de charger l'historique.");
        setLoading(false);
      });
  }, [user]);

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Chargement de l'historique...</div>;
  }

  return (
    <section style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px" }}>
      <h2 style={{ marginBottom: "8px" }}>Mon Historique</h2>
      <p style={{ color: "#6b7280", marginBottom: "28px" }}>
        Consultez l'ensemble de vos réservations et de vos trajets proposés sur Partageo.
      </p>

      {erreur && <p style={{ color: "#f59e0b" }}>{erreur}</p>}

      {/* القسم الأول: حجوزات الراكب */}
      <div style={{ marginBottom: "36px" }}>
        <h3 style={{ marginBottom: "16px", color: "#16a34a" }}>
          Mes réservations ({reservations.length})
        </h3>

        {reservations.length === 0 ? (
          <p style={{ color: "#6b7280" }}>Vous n'avez effectué aucune réservation pour le moment.</p>
        ) : (
          <div style={{ display: "grid", gap: "14px" }}>
            {reservations.map((res) => (
              <div
                key={res.id}
                style={{
                  background: "#fff",
                  border: "1px solid #e5e7eb",
                  borderLeft: "5px solid #f59e0b",
                  borderRadius: "10px",
                  padding: "16px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div>
                  <strong style={{ fontSize: "1.05rem" }}>
                    {res.lieu_depart} → {res.lieu_arrivee}
                  </strong>
                  <div style={{ color: "#4b5563", marginTop: "4px" }}>
                    Date du trajet : {res.date_heure}
                  </div>
                  {res.prix && (
                    <div style={{ color: "#16a34a", fontWeight: "600", marginTop: "2px" }}>
                      Prix : {res.prix} DH
                    </div>
                  )}
                </div>

                <span
                  style={{
                    backgroundColor: "#fef3c7",
                    color: "#b45309",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                  }}
                >
                  {res.statut || "Confirmée"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* القسم الثاني: رحلات السائق */}
      <div>
        <h3 style={{ marginBottom: "16px", color: "#16a34a" }}>
          Mes trajets proposés ({trajetsProposes.length})
        </h3>

        {trajetsProposes.length === 0 ? (
          <p style={{ color: "#6b7280" }}>Vous n'avez proposé aucun trajet pour le moment.</p>
        ) : (
          <div style={{ display: "grid", gap: "14px" }}>
            {trajetsProposes.map((trajet) => (
              <div
                key={trajet.id}
                style={{
                  background: "#fff",
                  border: "1px solid #e5e7eb",
                  borderLeft: "5px solid #16a34a",
                  borderRadius: "10px",
                  padding: "16px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div>
                  <strong style={{ fontSize: "1.05rem" }}>
                    {trajet.lieu_depart} → {trajet.lieu_arrivee}
                  </strong>
                  <div style={{ color: "#4b5563", marginTop: "4px" }}>
                    Date : {trajet.date_heure}
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <span
                    style={{
                      backgroundColor: "#dcfce7",
                      color: "#15803d",
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontSize: "0.85rem",
                      fontWeight: "600",
                    }}
                  >
                    {trajet.places_disponibles} place(s) restante(s)
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}