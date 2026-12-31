<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $id = isset($_POST["id"]) ? intval($_POST["id"]) : 0;

    if ($id <= 0) {
        echo json_encode(["erreur" => "ID avis invalide."]);
        exit();
    }

    try {
        $sql = "DELETE FROM avis WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$id]);

        echo json_encode(["message" => "Avis supprimé."]);
    } catch (PDOException $e) {
        echo json_encode(["erreur" => "Erreur SQL : " . $e->getMessage()]);
    }
}