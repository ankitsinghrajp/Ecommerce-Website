<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../../config/database.php';
include_once '../../models/Product.php';
include_once '../../controllers/ProductController.php';

try {
    // Check if request contains files
    $data = $_POST;
    $files = $_FILES;

    // If no form data, try to get JSON data
    if (empty($data) && empty($files)) {
        $json_data = json_decode(file_get_contents("php://input"), true);
        if ($json_data) {
            $data = $json_data;
            $files = [];
        }
    }

    // Validate required fields
    if (empty($data)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'No data received'
        ]);
        exit();
    }

    // Create product controller and process request
    $controller = new ProductController();
    $result = $controller->createProduct($data, $files);

    echo $result;

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>