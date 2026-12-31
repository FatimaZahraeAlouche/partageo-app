<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST["email"] ?? "";
    $mot_de_passe = $_POST["mot_de_passe"] ?? "";

    try {
        $sql = "SELECT id, nom, prenom, email, role FROM utilisateurs WHERE email = ? AND mot_de_passe = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$email, $mot_de_passe]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            echo json_encode(["message" => "Connexion réussie", "user" => $user]);
        } else {
            echo json_encode(["erreur" => "Email ou mot de passe incorrect"]);
        }
    } catch (PDOException $e) {
        echo json_encode(["erreur" => $e->getMessage()]);
    }
}