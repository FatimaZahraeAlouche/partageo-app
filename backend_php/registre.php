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
    $nom = trim($_POST["nom"] ?? "");
    $prenom = trim($_POST["prenom"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $mot_de_passe = $_POST["mot_de_passe"] ?? "";
    $role = $_POST["role"] ?? "passager";

    if ($nom === "" || $prenom === "" || $email === "" || $mot_de_passe === "") {
        echo json_encode(["erreur" => "Veuillez remplir tous les champs."]);
        exit();
    }

    try {
        $check = $pdo->prepare("SELECT id FROM utilisateurs WHERE email = ?");
        $check->execute([$email]);
        if ($check->fetch()) {
            echo json_encode(["erreur" => "Cet email est déjà utilisé."]);
            exit();
        }

        $sql = "INSERT INTO utilisateurs (nom, prenom, email, mot_de_passe, role)
                VALUES (?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$nom, $prenom, $email, $mot_de_passe, $role]);

        $newId = $pdo->lastInsertId();

        echo json_encode([
            "message" => "Inscription réussie",
            "user" => [
                "id" => $newId,
                "nom" => $nom,
                "prenom" => $prenom,
                "email" => $email,
                "role" => $role
            ]
        ]);
    } catch (PDOException $e) {
        echo json_encode(["erreur" => $e->getMessage()]);
    }
}
?>