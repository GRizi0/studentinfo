<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

$conn = new mysqli('sql212.infinityfree.com', 'if0_41418583', 'riziiiwawi', 'if0_41418583_studentinfo', 3306);
if ($conn->connect_error) {
    die('DB Failed: ' . $conn->connect_error);
}
echo 'DB Connected OK';
?>
