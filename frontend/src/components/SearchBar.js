import React from "react";

export default function SearchBar({
  departRecherche,
  setDepartRecherche,
  arriveeRecherche,
  setArriveeRecherche,
  dateRecherche,
  setDateRecherche,
  voyageursRecherche,
  setVoyageursRecherche,
  chargerTrajets,
}) {
  function handleSubmit(e) {
    e.preventDefault();
    if (chargerTrajets) {
      chargerTrajets();
    }
  }

  function handleReset() {
    setDepartRecherche("");
    setArriveeRecherche("");
    setDateRecherche("");
    setVoyageursRecherche(1);
    if (chargerTrajets) {
      chargerTrajets();
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-field">
        <label htmlFor="depart-input">Départ</label>
        <input
          id="depart-input"
          type="text"
          placeholder="Ex: Casablanca"
          value={departRecherche}
          onChange={(e) => setDepartRecherche(e.target.value)}
        />
      </div>

      <div className="search-field">
        <label htmlFor="arrivee-input">Arrivée</label>
        <input
          id="arrivee-input"
          type="text"
          placeholder="Ex: Rabat"
          value={arriveeRecherche}
          onChange={(e) => setArriveeRecherche(e.target.value)}
        />
      </div>

      <div className="search-field">
        <label htmlFor="date-input">Date</label>
        <input
          id="date-input"
          type="date"
          value={dateRecherche}
          onChange={(e) => setDateRecherche(e.target.value)}
        />
      </div>

      <div className="search-field">
        <label htmlFor="voyageurs-input">Voyageurs</label>
        <input
          id="voyageurs-input"
          type="number"
          min="1"
          max="8"
          value={voyageursRecherche}
          onChange={(e) => setVoyageursRecherche(e.target.value)}
        />
      </div>

      <div className="search-actions">
        <button type="submit" className="btn-search">
          Rechercher
        </button>
        {(departRecherche || arriveeRecherche || dateRecherche || Number(voyageursRecherche) > 1) && (
          <button
            type="button"
            className="btn-reset"
            onClick={handleReset}
          >
            Réinitialiser
          </button>
        )}
      </div>
    </form>
  );
}