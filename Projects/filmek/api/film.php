<?php

require_once "db.php";

header("Content-Type: application/json; charset=UTF-8");

$sql = "SELECT cim, leiras FROM film ORDER BY cim";

$stmt = $conn->query($sql);

$filmek = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($filmek, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);