<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $id = $_POST["id"] ?? "";
    $lieu_depart = $_POST["lieu_depart"] ?? "";
    $lieu_arrivee = $_POST["lieu_arrivee"] ?? "";
    $date_heure = $_POST["date_heure"] ?? "";
    $places_disponibles = $_POST["places_disponibles"] ?? 1;
    $prix = $_POST["prix"] ?? 0;
    $statut = $_POST["statut"] ?? "disponible";

    try {
        $sql = "UPDATE trajets 
                SET lieu_depart = ?, lieu_arrivee = ?, date_heure = ?, places_disponibles = ?, prix = ?, statut = ?
                WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $lieu_depart,
            $lieu_arrivee,
            $date_heure,
            $places_disponibles,
            $prix,
            $statut,
            $id
        ]);

        echo json_encode(["message" => "Trajet modifié"]);
    } catch (PDOException $e) {
        echo json_encode(["erreur" => $e->getMessage()]);
    }
}