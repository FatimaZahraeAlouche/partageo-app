import React, { useState } from "react";

export default function AdminPage({
  trajets = [],
  utilisateurs = [],
  avis = [],
  adminTab,
  setAdminTab,
  handleDeconnexion,
  handleSupprimerTrajet,
  handleSupprimerAvis,
  handleModifierRoleUtilisateur,
  handleBloquerUtilisateur,
}) {
  const [editingUserId, setEditingUserId] = useState(null);
  const [selectedRole, setSelectedRole] = useState("passager");

  function ouvrirModification(u) {
    setEditingUserId(u.id);
    setSelectedRole(u.role || "passager");
  }

  function validerModification(id) {
    if (handleModifierRoleUtilisateur) {
      handleModifierRoleUtilisateur(id, selectedRole);
    }
    setEditingUserId(null);
  }

  function getStatutStyle(statut) {
    if (statut === "En Attente") {
      return { backgroundColor: "#F59E0B", color: "#ffffff" };
    }
    if (statut === "Bloqué") {
      return { backgroundColor: "#dc2626", color: "#ffffff" };
    }
    return { backgroundColor: "#0D735F", color: "#ffffff" };
  }

  function getTitrePage() {
    if (adminTab === "utilisateurs") return "Gestion des utilisateurs";
    if (adminTab === "trajets") return "Gestion des trajets";
    if (adminTab === "avis") return "Gestion des avis";
    return "Tableau de bord";
  }

  function renderBlocTrajets() {
    return (
      <div
        style={{
          backgroundColor: "#f1f3f5",
          padding: "24px",
          borderRadius: "12px",
          marginBottom: "24px",
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: "18px",
            fontSize: "20px",
            color: "#0f172a",
          }}
        >
          Gestion des trajets publiés ({trajets.length})
        </h2>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "#ffffff",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#cbd5e1", textAlign: "left" }}>
                <th style={{ padding: "12px 16px" }}>Départ → Arrivée</th>
                <th style={{ padding: "12px 16px" }}>Date</th>
                <th style={{ padding: "12px 16px" }}>Prix</th>
                <th style={{ padding: "12px 16px" }}>Statut</th>
                <th style={{ padding: "12px 16px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {trajets.map((t) => (
                <tr key={t.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "600" }}>
                    {t.lieu_depart} → {t.lieu_arrivee}
                  </td>
                  <td style={{ padding: "12px 16px" }}>{t.date_heure}</td>
                  <td style={{ padding: "12px 16px" }}>{t.prix} DH</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span
                      style={{
                        backgroundColor: "#0D735F",
                        color: "#ffffff",
                        padding: "4px 12px",
                        borderRadius: "6px",
                        fontSize: "13px",
                        fontWeight: "600",
                      }}
                    >
                      Vérifié
                    </span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <button
                      type="button"
                      onClick={() => handleSupprimerTrajet(t.id)}
                      style={{
                        backgroundColor: "#F59E0B",
                        color: "#ffffff",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  function renderBlocAvis() {
    return (
      <div
        style={{
          backgroundColor: "#f1f3f5",
          padding: "24px",
          borderRadius: "12px",
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: "18px",
            fontSize: "20px",
            color: "#0f172a",
          }}
        >
          Avis des utilisateurs ({avis.length})
        </h2>

        {avis.length === 0 ? (
          <div
            style={{
              backgroundColor: "#ffffff",
              padding: "20px",
              borderRadius: "8px",
              color: "#64748b",
            }}
          >
            Aucun avis enregistré pour le moment.
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                backgroundColor: "#ffffff",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#cbd5e1", textAlign: "left" }}>
                  <th style={{ padding: "12px 16px" }}>Utilisateur</th>
                  <th style={{ padding: "12px 16px" }}>Trajet</th>
                  <th style={{ padding: "12px 16px" }}>Note</th>
                  <th style={{ padding: "12px 16px" }}>Commentaire</th>
                  <th style={{ padding: "12px 16px" }}>Date</th>
                  <th style={{ padding: "12px 16px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {avis.map((item) => {
                  const auteur =
                    `${item.prenom || ""} ${item.nom || ""}`.trim() ||
                    `Utilisateur #${item.utilisateur_id}`;
                  const trajetLabel =
                    item.lieu_depart && item.lieu_arrivee
                      ? `${item.lieu_depart} → ${item.lieu_arrivee}`
                      : `Trajet #${item.trajet_id}`;

                  return (
                    <tr
                      key={item.id}
                      style={{ borderBottom: "1px solid #e2e8f0" }}
                    >
                      <td style={{ padding: "14px 16px", fontWeight: "600" }}>
                        {auteur}
                      </td>
                      <td style={{ padding: "14px 16px" }}>{trajetLabel}</td>
                      <td style={{ padding: "14px 16px" }}>
                        <span
                          style={{
                            backgroundColor: "#F59E0B",
                            color: "#ffffff",
                            padding: "4px 10px",
                            borderRadius: "6px",
                            fontSize: "13px",
                            fontWeight: "600",
                          }}
                        >
                          {item.note}/5
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        {item.commentaire}
                      </td>
                      <td style={{ padding: "14px 16px", color: "#64748b" }}>
                        {item.date_avis || "-"}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <button
                          type="button"
                          onClick={() =>
                            handleSupprimerAvis && handleSupprimerAvis(item.id)
                          }
                          style={{
                            backgroundColor: "#F59E0B",
                            color: "#ffffff",
                            border: "none",
                            padding: "8px 16px",
                            borderRadius: "8px",
                            fontWeight: "600",
                            cursor: "pointer",
                          }}
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          backgroundColor: "#1e293b",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "24px 16px",
        }}
      >
        <div>
          <div style={{ marginBottom: "32px", paddingLeft: "10px" }}>
            <div style={{ fontSize: "24px", fontWeight: "700" }}>
              Partag<span style={{ color: "#F59E0B" }}>e</span>o
            </div>
            <div style={{ fontSize: "13px", color: "#cbd5e1" }}>Admin</div>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <button
              type="button"
              onClick={() => setAdminTab("dashboard")}
              style={{
                textAlign: "left",
                padding: "12px 14px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                backgroundColor:
                  adminTab === "dashboard" ? "#0D735F" : "transparent",
                color: "#ffffff",
              }}
            >
              🏠 Tableau de bord
            </button>

            <button
              type="button"
              onClick={() => setAdminTab("utilisateurs")}
              style={{
                textAlign: "left",
                padding: "12px 14px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                backgroundColor:
                  adminTab === "utilisateurs" ? "#0D735F" : "transparent",
                color: "#ffffff",
              }}
            >
              👥 Utilisateurs
            </button>

            <button
              type="button"
              onClick={() => setAdminTab("trajets")}
              style={{
                textAlign: "left",
                padding: "12px 14px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                backgroundColor:
                  adminTab === "trajets" ? "#0D735F" : "transparent",
                color: "#ffffff",
              }}
            >
              🚗 Trajets
            </button>

            <button
              type="button"
              onClick={() => setAdminTab("avis")}
              style={{
                textAlign: "left",
                padding: "12px 14px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                backgroundColor:
                  adminTab === "avis" ? "#0D735F" : "transparent",
                color: "#ffffff",
              }}
            >
              💬 Avis
            </button>
          </nav>
        </div>

        <button
          type="button"
          onClick={handleDeconnexion}
          style={{
            textAlign: "left",
            padding: "12px 14px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "transparent",
            color: "#e2e8f0",
            fontWeight: "600",
          }}
        >
          ↩ Déconnexion
        </button>
      </aside>

      {/* Contenu principal */}
      <main style={{ flex: 1, padding: "32px 40px", minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "32px",
              fontWeight: "700",
              color: "#0f172a",
            }}
          >
            {getTitrePage()}
          </h1>

          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "#e2e8f0",
              color: "#475569",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "700",
            }}
          >
            👤
          </div>
        </div>

        {/* Cartes statistiques */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              padding: "20px 24px",
              borderRadius: "12px",
              boxShadow: "0 1px 4px rgba(15, 23, 42, 0.06)",
            }}
          >
            <div
              style={{ color: "#64748b", fontSize: "14px", marginBottom: "8px" }}
            >
              Utilisateurs
            </div>
            <div
              style={{ fontSize: "28px", fontWeight: "700", color: "#0f172a" }}
            >
              {utilisateurs.length}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              padding: "20px 24px",
              borderRadius: "12px",
              boxShadow: "0 1px 4px rgba(15, 23, 42, 0.06)",
            }}
          >
            <div
              style={{ color: "#64748b", fontSize: "14px", marginBottom: "8px" }}
            >
              Trajets
            </div>
            <div
              style={{ fontSize: "28px", fontWeight: "700", color: "#0f172a" }}
            >
              {trajets.length}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              padding: "20px 24px",
              borderRadius: "12px",
              boxShadow: "0 1px 4px rgba(15, 23, 42, 0.06)",
            }}
          >
            <div
              style={{ color: "#64748b", fontSize: "14px", marginBottom: "8px" }}
            >
              Avis
            </div>
            <div
              style={{ fontSize: "28px", fontWeight: "700", color: "#F59E0B" }}
            >
              {avis.length}
            </div>
          </div>
        </div>

        {/* Vue Utilisateurs */}
        {adminTab === "utilisateurs" && (
          <div
            style={{
              backgroundColor: "#f1f3f5",
              padding: "24px",
              borderRadius: "12px",
            }}
          >
            <h2
              style={{
                marginTop: 0,
                marginBottom: "18px",
                fontSize: "20px",
                color: "#0f172a",
              }}
            >
              Gestion des utilisateurs
            </h2>

            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  backgroundColor: "#ffffff",
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: "#cbd5e1", textAlign: "left" }}>
                    <th style={{ padding: "12px 16px" }}>Nom</th>
                    <th style={{ padding: "12px 16px" }}>Role</th>
                    <th style={{ padding: "12px 16px" }}>Statut</th>
                    <th style={{ padding: "12px 16px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {utilisateurs.map((u) => {
                    const nomComplet =
                      `${u.prenom || ""} ${u.nom || ""}`.trim() ||
                      "Utilisateur";
                    const statutActuel = u.statut || "Vérifié";
                    const badgeStyle = getStatutStyle(statutActuel);

                    return (
                      <tr
                        key={u.id}
                        style={{ borderBottom: "1px solid #e2e8f0" }}
                      >
                        <td style={{ padding: "14px 16px", color: "#0f172a" }}>
                          {nomComplet}
                        </td>

                        <td style={{ padding: "14px 16px", color: "#334155" }}>
                          {editingUserId === u.id ? (
                            <select
                              value={selectedRole}
                              onChange={(e) => setSelectedRole(e.target.value)}
                              style={{
                                padding: "6px 10px",
                                borderRadius: "6px",
                                border: "1px solid #cbd5e1",
                              }}
                            >
                              <option value="passager">passager</option>
                              <option value="conducteur">conducteur</option>
                              <option value="admin">admin</option>
                            </select>
                          ) : (
                            u.role
                          )}
                        </td>

                        <td style={{ padding: "14px 16px" }}>
                          <span
                            style={{
                              ...badgeStyle,
                              padding: "4px 14px",
                              borderRadius: "6px",
                              fontSize: "13px",
                              fontWeight: "600",
                              display: "inline-block",
                            }}
                          >
                            {statutActuel}
                          </span>
                        </td>

                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ display: "flex", gap: "10px" }}>
                            {editingUserId === u.id ? (
                              <button
                                type="button"
                                onClick={() => validerModification(u.id)}
                                style={{
                                  backgroundColor: "#0D735F",
                                  color: "#ffffff",
                                  border: "none",
                                  padding: "6px 14px",
                                  borderRadius: "6px",
                                  fontSize: "13px",
                                  cursor: "pointer",
                                }}
                              >
                                Enregistrer
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => ouvrirModification(u)}
                                style={{
                                  backgroundColor: "#ffffff",
                                  color: "#1e293b",
                                  border: "1px solid #94a3b8",
                                  padding: "6px 14px",
                                  borderRadius: "6px",
                                  fontSize: "13px",
                                  cursor: "pointer",
                                }}
                              >
                                Modifier
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                handleBloquerUtilisateur(u.id, statutActuel)
                              }
                              style={{
                                backgroundColor: "#ffffff",
                                color: "#1e293b",
                                border: "1px solid #94a3b8",
                                padding: "6px 14px",
                                borderRadius: "6px",
                                fontSize: "13px",
                                cursor: "pointer",
                              }}
                            >
                              {statutActuel === "Bloqué"
                                ? "Débloquer"
                                : "Bloquer"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Vue Avis */}
        {adminTab === "avis" && renderBlocAvis()}

        {/* Vue Trajets */}
        {adminTab === "trajets" && renderBlocTrajets()}

        {/* Vue Tableau de bord : Trajets + Avis */}
        {adminTab === "dashboard" && (
          <>
            {renderBlocTrajets()}
            {renderBlocAvis()}
          </>
        )}
      </main>
    </div>
  );
}