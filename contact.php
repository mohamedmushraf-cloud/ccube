<?php
// ====================================
// CONTACT FORM PROCESSOR
// Works for both Localhost & Live Server
// Inserts into DB and sends email via PHPMailer
// ====================================

// Include Config Files
require 'config_db.php';     // Database connection
require 'config_mail.php';   // SMTP/email config

// Include PHPMailer Library via Composer
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
require 'vendor/autoload.php';

// ---------- ERROR REPORTING ----------
if ($_SERVER['HTTP_HOST'] === 'localhost') {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
}

// ---------- CHECK FORM SUBMISSION ----------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // ---------- VALIDATE FORM ----------
    if (empty($_POST['name']) || empty($_POST['number']) || empty($_POST['email']) || empty($_POST['message'])) {
        die("⚠ Please fill in all fields.");
    }

    // ---------- SANITIZE USER INPUT ----------
    $name         = mysqli_real_escape_string($conn, trim($_POST['name']));
    $number       = mysqli_real_escape_string($conn, trim($_POST['number']));
    $email        = mysqli_real_escape_string($conn, trim($_POST['email']));
    $message      = mysqli_real_escape_string($conn, trim($_POST['message']));
    $created_at   = date("Y-m-d H:i:s");
    $submitted_at = date("Y-m-d H:i:s");

    // ---------- INSERT INTO DATABASE ----------
    $stmt = $conn->prepare("INSERT INTO contacts (name, number, email, message, created_at, submitted_at) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("ssssss", $name, $number, $email, $message, $created_at, $submitted_at);

    if (!$stmt->execute()) {
        if ($_SERVER['HTTP_HOST'] === 'localhost') {
            die("❌ Database Error: " . $stmt->error);
        } else {
            header("Location: error.html");
            exit();
        }
    }
    $stmt->close();

    // ---------- SEND EMAIL VIA PHPMailer ----------
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host       = SMTP_HOST;
        $mail->SMTPAuth   = true;
        $mail->Username   = SMTP_USERNAME;
        $mail->Password   = SMTP_PASSWORD;
        $mail->SMTPSecure = SMTP_SECURE;
        $mail->Port       = SMTP_PORT;

        // Sender & Recipient
        $mail->setFrom(FROM_EMAIL, FROM_NAME);
        $mail->addAddress(FROM_EMAIL);      // Send to your Gmail
        $mail->addReplyTo($email, $name);   // Reply goes to user

        $mail->isHTML(true);
        $mail->Subject = "📩 New Contact Form Submission";
        $mail->Body    = "
            <h3>New Contact Form Submission</h3>
            <p><strong>Name:</strong> {$name}</p>
            <p><strong>Phone:</strong> {$number}</p>
            <p><strong>Email:</strong> {$email}</p>
            <p><strong>Message:</strong> {$message}</p>
            <p><strong>Created At:</strong> {$created_at}</p>
            <p><strong>Submitted At:</strong> {$submitted_at}</p>
        ";

        $mail->send();

        // Success redirect
        header("Location: success.html");
        exit();

    } catch (Exception $e) {
        if ($_SERVER['HTTP_HOST'] === 'localhost') {
            die("❌ Mail Error: {$mail->ErrorInfo}");
        } else {
            header("Location: error.html");
            exit();
        }
    }

    $conn->close();

} else {
    // If accessed directly without form submission
    header("Location: error.html");
    exit();
}
?>