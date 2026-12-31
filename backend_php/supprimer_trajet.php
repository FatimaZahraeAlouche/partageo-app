<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $id = $_POST["id"] ?? "";

    try {
        $sql = "DELETE FROM trajets WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$id]);

        echo json_encode(["message" => "Trajet supprimé"]);
    } catch (PDOException $e) {
        echo json_encode(["erreur" => $e->getMessage()]);
    }
}