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
    $role = trim($_POST["role"] ?? "");
    $statut = trim($_POST["statut"] ?? "");

    if ($id <= 0) {
        echo json_encode(["erreur" => "ID utilisateur invalide."]);
        exit();
    }

    try {
        if ($role !== "" && $statut !== "") {
            $sql = "UPDATE utilisateurs SET role = ?, statut = ? WHERE id = ?";
            $stmt = $pdo->prepare($sql);
            $stmt->execute([$role, $statut, $id]);
        } elseif ($role !== "") {
            $sql = "UPDATE utilisateurs SET role = ? WHERE id = ?";
            $stmt = $pdo->prepare($sql);
            $stmt->execute([$role, $id]);
        } elseif ($statut !== "") {
            $sql = "UPDATE utilisateurs SET statut = ? WHERE id = ?";
            $stmt = $pdo->prepare($sql);
            $stmt->execute([$statut, $id]);
        } else {
            echo json_encode(["erreur" => "Aucune donnée à modifier."]);
            exit();
        }

        echo json_encode(["message" => "Utilisateur mis à jour."]);
    } catch (PDOException $e) {
        echo json_encode(["erreur" => "Erreur SQL : " . $e->getMessage()]);
    }
}