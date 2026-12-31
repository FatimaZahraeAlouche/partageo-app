<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $conducteur_id = $_POST["conducteur_id"] ?? 1;
    $lieu_depart = $_POST["lieu_depart"] ?? "";
    $lieu_arrivee = $_POST["lieu_arrivee"] ?? "";
    $date_heure = $_POST["date_heure"] ?? "";
    $places_disponibles = $_POST["places_disponibles"] ?? 1;
    $prix = $_POST["prix"] ?? 0;
    $statut = $_POST["statut"] ?? "disponible";

try {
        $sql = "INSERT INTO trajets (conducteur_id, lieu_depart, lieu_arrivee, date_heure, places_disponibles, prix, statut)
                VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $conducteur_id,
            $lieu_depart,
            $lieu_arrivee,
            $date_heure,
            $places_disponibles,
            $prix,
            $statut
        ]);
        echo json_encode(["message" => "Trajet ajouté"]);
    } catch (PDOException $e) {
        echo json_encode(["erreur" => $e->getMessage()]);
    }
}