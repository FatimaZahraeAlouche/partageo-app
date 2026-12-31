<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET");

require_once "db.php";

if (!isset($_GET["utilisateur_id"]) || empty($_GET["utilisateur_id"])) {
    http_response_code(400);
    echo json_encode(["message" => "utilisateur_id requis"]);
    exit;
}

$utilisateur_id = (int) $_GET["utilisateur_id"];

try {
    $sqlTrajets = "SELECT * FROM trajets WHERE utilisateur_id = :uid ORDER BY date_heure DESC";
    $stmtTrajets = $pdo->prepare($sqlTrajets);
    $stmtTrajets->execute([":uid" => $utilisateur_id]);
    $trajetsProposes = $stmtTrajets->fetchAll(PDO::FETCH_ASSOC);

    $sqlReservations = "
        SELECT r.*, t.lieu_depart, t.lieu_arrivee, t.date_heure, t.utilisateur_id AS conducteur_id
        FROM reservations r
        INNER JOIN trajets t ON r.trajet_id = t.id
        WHERE r.utilisateur_id = :uid
        ORDER BY r.date_reservation DESC
    ";
    $stmtRes = $pdo->prepare($sqlReservations);
    $stmtRes->execute([":uid" => $utilisateur_id]);
    $reservations = $stmtRes->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "trajets_proposes" => $trajetsProposes,
        "reservations" => $reservations
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["message" => "Erreur serveur", "erreur" => $e->getMessage()]);
}