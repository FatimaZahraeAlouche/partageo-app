<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

require_once "db.php";

$conducteur_id = isset($_GET["conducteur_id"]) ? intval($_GET["conducteur_id"]) : 0;

try {
    $sql = "SELECT r.id AS reservation_id,
                   t.lieu_depart,
                   t.lieu_arrivee,
                   t.date_heure,
                   u.prenom AS passager_prenom,
                   u.nom AS passager_nom
            FROM reservations r
            INNER JOIN trajets t ON r.trajet_id = t.id
            LEFT JOIN utilisateurs u ON r.passager_id = u.id
            WHERE t.conducteur_id = ?
            ORDER BY r.id DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([$conducteur_id]);
    $demandes = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($demandes);
} catch (PDOException $e) {
    echo json_encode(["erreur" => "Erreur SQL : " . $e->getMessage()]);
}