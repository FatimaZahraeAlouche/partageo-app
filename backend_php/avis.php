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
    $sql = "SELECT
                a.id,
                a.utilisateur_id,
                a.trajet_id,
                a.note,
                a.commentaire,
                a.date_avis,
                u.nom,
                u.prenom,
                t.lieu_depart,
                t.lieu_arrivee
            FROM avis a
            LEFT JOIN utilisateurs u ON a.utilisateur_id = u.id
            LEFT JOIN trajets t ON a.trajet_id = t.id
            ORDER BY a.id DESC";

    $stmt =$pdo->prepare($sql);$stmt->execute();
    $avis =$stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($avis);
} catch (PDOException $e) {
    echo json_encode(["erreur" => "Erreur SQL : " . $e->getMessage()]);
}