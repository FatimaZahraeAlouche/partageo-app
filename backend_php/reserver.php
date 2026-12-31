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
    $trajet_id = $_POST["trajet_id"] ?? null;
    $utilisateur_id = $_POST["utilisateur_id"] ?? $_POST["passager_id"] ?? null;

    if (!$trajet_id) {
        echo json_encode(["erreur" => "ID du trajet manquant."]);
        exit();
    }

    if (!$utilisateur_id) {
        echo json_encode(["erreur" => "ID de l'utilisateur manquant (connectez-vous)."]);
        exit();
    }

    try {
        // 1. Vérifier s'il reste des places disponibles
        $stmt = $pdo->prepare("SELECT places_disponibles FROM trajets WHERE id = ?");
        $stmt->execute([$trajet_id]);
        $trajet = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$trajet) {
            echo json_encode(["erreur" => "Trajet introuvable."]);
            exit();
        }

        if ((int)$trajet["places_disponibles"] <= 0) {
            echo json_encode(["erreur" => "Plus de places disponibles sur ce trajet."]);
            exit();
        }

        // 2. Enregistrer dans reservations avec utilisateur_id
        $insert = $pdo->prepare(
            "INSERT INTO reservations (utilisateur_id, trajet_id, statut) VALUES (?, ?, 'confirmée')"
        );
        $insert->execute([$utilisateur_id, $trajet_id]);

        // 3. Décrémenter places_disponibles de 1
        $update = $pdo->prepare(
            "UPDATE trajets SET places_disponibles = places_disponibles - 1 WHERE id = ? AND places_disponibles > 0"
        );
        $update->execute([$trajet_id]);

        echo json_encode(["message" => "Réservation confirmée !"]);
    } catch (PDOException $e) {
        echo json_encode(["erreur" => "Erreur SQL : " . $e->getMessage()]);
    }
} else {
    echo json_encode(["erreur" => "Méthode non autorisée."]);
}