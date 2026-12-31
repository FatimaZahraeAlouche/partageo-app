export default function Navbar({ user, page, setPage, allerVersAuth, handleDeconnexion }) {
  return (
      <header className="navbar">
        <div
          className="logo"
          onClick={() => setPage(user ? "passager-accueil" : "visiteur")}
        >
          Partageo 🚗
        </div>

        <nav className="nav-links">
          {!user && (
            <>
              <button className="link-btn" onClick={() => setPage("visiteur")}>
                Accueil
              </button>
              <a href="#pourquoi" onClick={() => setPage("visiteur")}>
                Comment ça marche
              </a>
              <a href="#avis" onClick={() => setPage("visiteur")}>
                Témoignages
              </a>
              <button className="link-btn" onClick={() => allerVersAuth("login")}>
                Se connecter
              </button>
              <button className="btn-vert" onClick={() => allerVersAuth("register")}>
                Créer un compte
              </button>
            </>
          )}

          {user && page !== "conducteur" && (
            <>
              <button
                className={`link-btn ${page === "passager-accueil" ? "active" : ""}`}
                onClick={() => setPage("passager-accueil")}
              >
                Accueil
              </button>
              <button
                className={`link-btn ${page === "passager" ? "active" : ""}`}
                onClick={() => setPage("passager")}
              >
                Trajets disponibles
              </button>
              <button
                className={`link-btn ${page === "historique" ? "active" : ""}`}
                onClick={() => setPage("historique")}
              >
                Historique
              </button>
              <button
                className="btn-outline-vert"
                onClick={() => setPage("conducteur")}
              >
                Mode Conducteur
              </button>
              <button className="btn-outline" onClick={handleDeconnexion}>
                Déconnexion ({user.prenom})
              </button>
            </>
          )}

          {user && page === "conducteur" && (
            <>
              <button className="link-btn active" onClick={() => setPage("conducteur")}>
                Mes Trajets
              </button>
              <button
                className={`link-btn ${page === "historique" ? "active" : ""}`}
                onClick={() => setPage("historique")}
              >
                Historique
              </button>
              <button
                className="btn-outline"
                onClick={() => setPage("passager-accueil")}
              >
                Mode Passager
              </button>
              <button className="btn-outline" onClick={handleDeconnexion}>
                Déconnexion ({user.prenom})
              </button>
            </>
          )}
        </nav>
      </header>
  );
}