import React, { useEffect, useState } from "react";
import axios from "axios";
import "./assets/style.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminPage from "./components/AdminPage";
import VisiteurPage from "./pages/VisiteurPage";
import AuthPage from "./pages/AuthPage";
import PassagerAccueilPage from "./pages/PassagerAccueilPage";
import PassagerPage from "./pages/PassagerPage";
import ConducteurPage from "./pages/ConducteurPage";
import HistoriquePage from "./pages/HistoriquePage";

const API_URL = "http://localhost:8000";

export default function App() {
  const [page, setPage] = useState("visiteur");
  const [trajets, setTrajets] = useState([]);
  const [utilisateursListe, setUtilisateursListe] = useState([]);
  const [avisListe, setAvisListe] = useState([]);
  const [user, setUser] = useState(null);

  // Auth
  const [modeAuth, setModeAuth] = useState("login");
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [role, setRole] = useState("passager");
  const [messageAuth, setMessageAuth] = useState("");

  // Recherche Passager
  const [departRecherche, setDepartRecherche] = useState("");
  const [arriveeRecherche, setArriveeRecherche] = useState("");
  const [dateRecherche, setDateRecherche] = useState("");
  const [voyageursRecherche, setVoyageursRecherche] = useState(1);
  const [messageReservation, setMessageReservation] = useState("");

  // Ajout Trajet Conducteur
  const [afficherFormTrajet, setAfficherFormTrajet] = useState(false);
  const [lieuDepart, setLieuDepart] = useState("");
  const [lieuArrivee, setLieuArrivee] = useState("");
  const [dateHeure, setDateHeure] = useState("");
  const [places, setPlaces] = useState(3);
  const [prix, setPrix] = useState("");
  const [messageTrajet, setMessageTrajet] = useState("");
  const [demandesConducteur, setDemandesConducteur] = useState([]);

  // Admin onglet actif
  const [adminTab, setAdminTab] = useState("dashboard");

  function chargerTrajets() {
    axios
      .get(`${API_URL}/trajets.php`)
      .then((res) => setTrajets(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Erreur trajets:", err));
  }

  function chargerUtilisateurs() {
    axios
      .get(`${API_URL}/utilisateurs.php`)
      .then((res) => {
        if (Array.isArray(res.data)) {
          setUtilisateursListe(res.data);
        } else {
          console.error("Réponse inattendue utilisateurs.php:", res.data);
          setUtilisateursListe([]);
        }
      })
      .catch((err) => console.error("Erreur utilisateurs:", err));
  }

  function chargerAvis() {
    axios
      .get(`${API_URL}/avis.php`)
      .then((res) => setAvisListe(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error("Erreur avis:", err));
  }

  function chargerDemandesConducteur(userId) {
    if (!userId) return;
    axios
      .get(`${API_URL}/reservations_conducteur.php?conducteur_id=${userId}`)
      .then((res) =>
        setDemandesConducteur(Array.isArray(res.data) ? res.data : [])
      )
      .catch((err) => console.error("Erreur réservations:", err));
  }

  useEffect(() => {
    chargerTrajets();
    chargerUtilisateurs();
    chargerAvis();
  }, []);

  useEffect(() => {
    if (user && user.id) {
      chargerDemandesConducteur(user.id);
      if (user.role === "admin") {
        chargerUtilisateurs();
        chargerTrajets();
        chargerAvis();
      }
    } else {
      setDemandesConducteur([]);
    }
  }, [user]);

  function allerVersAuth(mode) {
    setModeAuth(mode);
    setMessageAuth("");
    setPage("auth");
  }

  function handleDeconnexion() {
    setUser(null);
    setPage("visiteur");
  }

  function redirigerSelonRole(utilisateur) {
    setUser(utilisateur);
    if (utilisateur.role === "admin") {
      setPage("admin");
    } else if (utilisateur.role === "conducteur") {
      setPage("conducteur");
    } else {
      setPage("passager-accueil");
    }
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    setMessageAuth("");

    const params = new URLSearchParams();
    params.append("email", email);
    params.append("mot_de_passe", motDePasse);

    if (modeAuth === "register") {
      params.append("nom", nom);
      params.append("prenom", prenom);
      params.append("role", role);

      axios
        .post(`${API_URL}/registre.php`, params)
        .then((res) => {
          if (res.data.user) {
            setNom("");
            setPrenom("");
            setMotDePasse("");
            chargerUtilisateurs();
            redirigerSelonRole(res.data.user);
          } else {
            setMessageAuth(res.data.erreur || "Erreur lors de l'inscription.");
          }
        })
        .catch(() => {
          setMessageAuth("Erreur de connexion au serveur PHP (localhost:8000).");
        });
    } else {
      axios
        .post(`${API_URL}/login.php`, params)
        .then((res) => {
          if (res.data.user) {
            redirigerSelonRole(res.data.user);
          } else {
            setMessageAuth(res.data.erreur || "Email ou mot de passe incorrect");
          }
        })
        .catch(() => {
          setMessageAuth("Erreur de connexion au serveur PHP (localhost:8000).");
        });
    }
  }

  function handleModifierRoleUtilisateur(id, nouveauRole) {
    const params = new URLSearchParams();
    params.append("id", id);
    params.append("role", nouveauRole);

    axios
      .post(`${API_URL}/modifier_utilisateur.php`, params)
      .then(() => chargerUtilisateurs())
      .catch((err) => console.error("Erreur modification rôle:", err));
  }

  function handleBloquerUtilisateur(id, statutActuel) {
    const nouveauStatut = statutActuel === "Bloqué" ? "Vérifié" : "Bloqué";
    const params = new URLSearchParams();
    params.append("id", id);
    params.append("statut", nouveauStatut);

    axios
      .post(`${API_URL}/modifier_utilisateur.php`, params)
      .then(() => chargerUtilisateurs())
      .catch((err) => console.error("Erreur blocage:", err));
  }

  function handleAjouterTrajet(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    params.append("lieu_depart", lieuDepart);
    params.append("lieu_arrivee", lieuArrivee);
    params.append("date_heure", dateHeure);
    params.append("places_disponibles", places);
    params.append("prix", prix);
    if (user && user.id) params.append("conducteur_id", user.id);

    axios
      .post(`${API_URL}/ajouter_trajet.php`, params)
      .then((res) => {
        setMessageTrajet(res.data.message || res.data.erreur || "Trajet publié !");
        setLieuDepart("");
        setLieuArrivee("");
        setDateHeure("");
        setPlaces(3);
        setPrix("");
        setAfficherFormTrajet(false);
        chargerTrajets();
      })
      .catch(() => {
        setMessageTrajet("Erreur lors de la publication du trajet.");
      });
  }

  function handleSupprimerTrajet(id) {
    const params = new URLSearchParams();
    params.append("id", id);
    axios
      .post(`${API_URL}/supprimer_trajet.php`, params)
      .then(() => {
        chargerTrajets();
        if (user && user.id) chargerDemandesConducteur(user.id);
      })
      .catch((err) => console.error("Erreur suppression trajet:", err));
  }

  function handleSupprimerAvis(id) {
    const params = new URLSearchParams();
    params.append("id", id);
    axios
      .post(`${API_URL}/supprimer_avis.php`, params)
      .then(() => {
        chargerAvis();
      })
      .catch((err) => console.error("Erreur suppression avis:", err));
  }

  function handleReserver(trajetId) {
    const params = new URLSearchParams();
    params.append("trajet_id", trajetId);
    if (user && user.id) params.append("passager_id", user.id);

    axios
      .post(`${API_URL}/reserver.php`, params)
      .then((res) => {
        setMessageReservation(
          res.data.message || res.data.erreur || "Réservation confirmée !"
        );
        chargerTrajets();
        if (user && user.id) chargerDemandesConducteur(user.id);
      })
      .catch(() => {
        setMessageReservation("Erreur lors de la réservation.");
      });
  }

  const trajetsFiltres = trajets.filter((t) => {
    const d = (t.lieu_depart || "")
      .toLowerCase()
      .includes(departRecherche.trim().toLowerCase());
    const a = (t.lieu_arrivee || "")
      .toLowerCase()
      .includes(arriveeRecherche.trim().toLowerCase());
    const dateOk =
      !dateRecherche || (t.date_heure || "").startsWith(dateRecherche);
    const placesOk =
      Number(t.places_disponibles || 0) >= Number(voyageursRecherche || 1);

    return d && a && dateOk && placesOk;
  });

  const mesTrajetsConducteur = user
    ? trajets.filter((t) => String(t.conducteur_id) === String(user.id))
    : [];

  if (page === "admin" && user && user.role === "admin") {
    return (
      <AdminPage
        trajets={trajets}
        utilisateurs={utilisateursListe}
        avis={avisListe}
        adminTab={adminTab}
        setAdminTab={setAdminTab}
        handleDeconnexion={handleDeconnexion}
        handleSupprimerTrajet={handleSupprimerTrajet}
        handleSupprimerAvis={handleSupprimerAvis}
        handleModifierRoleUtilisateur={handleModifierRoleUtilisateur}
        handleBloquerUtilisateur={handleBloquerUtilisateur}
      />
    );
  }

  return (
    <div>
      <Navbar
        user={user}
        page={page}
        setPage={setPage}
        allerVersAuth={allerVersAuth}
        handleDeconnexion={handleDeconnexion}
      />

      {page === "visiteur" && <VisiteurPage allerVersAuth={allerVersAuth} />}

      {page === "auth" && (
        <AuthPage
          modeAuth={modeAuth}
          nom={nom}
          setNom={setNom}
          prenom={prenom}
          setPrenom={setPrenom}
          email={email}
          setEmail={setEmail}
          motDePasse={motDePasse}
          setMotDePasse={setMotDePasse}
          role={role}
          setRole={setRole}
          messageAuth={messageAuth}
          handleAuthSubmit={handleAuthSubmit}
          allerVersAuth={allerVersAuth}
        />
      )}

      {page === "passager-accueil" && user && (
        <PassagerAccueilPage
          setPage={setPage}
          departRecherche={departRecherche}
          setDepartRecherche={setDepartRecherche}
          arriveeRecherche={arriveeRecherche}
          setArriveeRecherche={setArriveeRecherche}
        />
      )}

      {page === "passager" && user && (
        <PassagerPage
          departRecherche={departRecherche}
          setDepartRecherche={setDepartRecherche}
          arriveeRecherche={arriveeRecherche}
          setArriveeRecherche={setArriveeRecherche}
          dateRecherche={dateRecherche}
          setDateRecherche={setDateRecherche}
          voyageursRecherche={voyageursRecherche}
          setVoyageursRecherche={setVoyageursRecherche}
          chargerTrajets={chargerTrajets}
          messageReservation={messageReservation}
          trajetsFiltres={trajetsFiltres}
          handleReserver={handleReserver}
        />
      )}

      {page === "conducteur" && user && (
        <ConducteurPage
          setAfficherFormTrajet={setAfficherFormTrajet}
          afficherFormTrajet={afficherFormTrajet}
          handleAjouterTrajet={handleAjouterTrajet}
          lieuDepart={lieuDepart}
          setLieuDepart={setLieuDepart}
          lieuArrivee={lieuArrivee}
          setLieuArrivee={setLieuArrivee}
          dateHeure={dateHeure}
          setDateHeure={setDateHeure}
          places={places}
          setPlaces={setPlaces}
          prix={prix}
          setPrix={setPrix}
          messageTrajet={messageTrajet}
          trajets={mesTrajetsConducteur}
          demandes={demandesConducteur}
          handleSupprimerTrajet={handleSupprimerTrajet}
        />
      )}

      {page === "historique" && user && <HistoriquePage user={user} />}

      <Footer />
    </div>
  );
}