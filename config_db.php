<?php
// ====================================
// DATABASE CONFIGURATION
// ====================================

if ($_SERVER['HTTP_HOST'] == 'localhost') {
    // ===== LOCALHOST (XAMPP) SETTINGS =====
    $db_server   = "localhost";
    $db_user     = "root";
    $db_password = "";
    $db_name     = "ccube_studio";  // Your local DB name
} else {
    // ===== LIVE SERVER (GoDaddy) SETTINGS =====
    $db_server   = "localhost"; // GoDaddy uses localhost for DB
    $db_user     = "your_live_db_user";       // Replace with live DB username
    $db_password = "your_live_db_password";   // Replace with live DB password
    $db_name     = "your_live_db_name";       // Replace with live DB name
}

// Create Database Connection
$conn = new mysqli($db_server, $db_user, $db_password, $db_name);

// Check DB Connection
if ($conn->connect_error) {
    die("Database Connection Failed: " . $conn->connect_error);
}
?>