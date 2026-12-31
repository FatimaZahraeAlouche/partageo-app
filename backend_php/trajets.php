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

try {
    $sql = "SELECT t.*, u.nom AS conducteur_nom, u.prenom AS conducteur_prenom
            FROM trajets t
            LEFT JOIN utilisateurs u ON t.conducteur_id = u.id
            ORDER BY t.date_heure ASC";
    $stmt = $pdo->query($sql);
    $trajets = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($trajets);
} catch (PDOException $e) {
    echo json_encode(["erreur" => "Erreur SQL : " . $e->getMessage()]);
}