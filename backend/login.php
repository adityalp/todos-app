<?php
require_once 'config/cors.php';
require_once 'config/config.php';
require_once 'controller/LoginController.php';

handleCors();

$loginController = new LoginController($pdo);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $loginController->login();
} else {
    sendResponse(["error" => "Method not allowed"], 405);
}
