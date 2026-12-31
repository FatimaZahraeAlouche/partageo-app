<?php
$host = "localhost";
$dbname = "partageo_db";
$username = "root";
$password = "DIA2025";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8",
        $username,
        $password,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (PDOException $e) {
    die("Erreur connexion: " . $e->getMessage());
}