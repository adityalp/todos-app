<?php
require_once 'config/cors.php';
require_once 'config/config.php';
require_once 'controller/TodosController.php';

handleCors();

$todosController = new TodosController($pdo);
$method = $_SERVER['REQUEST_METHOD'];
$id = isset($_GET['id']) ? intval($_GET['id']) : null;
$user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : null;

switch ($method) {
  case 'GET':
    $todosController->getData($user_id);
    break;
  case 'POST':
    $todosController->createData();
    break;
  case 'PUT':
    if (!$id) {
      sendResponse(["message" => "Todo ID is required for update"], 400);
      break;
    }
    $todosController->updateData($id);
    break;
  case 'DELETE':
    if (!$id) {
      sendResponse(["message" => "Todo ID is required for delete"], 400);
      break;
    }
    $todosController->deleteData($id);
    break;
    
    default:
        sendResponse(["message" => "Method not allowed"], 405);
        break;
}