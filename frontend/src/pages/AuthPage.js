export default function AuthPage({ modeAuth, nom, setNom, prenom, setPrenom, email, setEmail, motDePasse, setMotDePasse, role, setRole, messageAuth, handleAuthSubmit, allerVersAuth }) {
  return (
        <section className="auth-section">
          <h2>{modeAuth === "login" ? "Se connecter" : "Créer un compte"}</h2>

          <form onSubmit={handleAuthSubmit}>
            {modeAuth === "register" && (
              <>
                <div className="form-group">
                  <label>Nom:</label>
                  <input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Prénom:</label>
                  <input
                    type="text"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Je veux m'inscrire en tant que :</label>
                  <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="passager">Passager</option>
                    <option value="conducteur">Conducteur</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-group">
              <label>Email :</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Mot de passe:</label>
              <input
                type="password"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-vert">
              {modeAuth === "login" ? "Se connecter" : "Créer un compte"}
            </button>
          </form>

          {messageAuth && (
            <p style={{ marginTop: "14px", color: "#0D735F", fontWeight: "bold" }}>
              {messageAuth}
            </p>
          )}

          <div className="auth-switch">
            {modeAuth === "login" ? (
              <>
                <span>Pas encore de compte ?</span>
                <button
                  type="button"
                  className="btn-gris"
                  onClick={() => allerVersAuth("register")}
                >
                  Créer un compte
                </button>
              </>
            ) : (
              <>
                <span>Déjà inscrit ?</span>
                <button
                  type="button"
                  className="btn-gris"
                  onClick={() => allerVersAuth("login")}
                >
                  Se connecter
                </button>
              </>
            )}
          </div>
        </section>
  );
}