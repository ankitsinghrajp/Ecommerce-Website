<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: PUT, POST, OPTIONS");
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
    // Initialize data and files
    $data = [];
    $files = [];

    // Check request method
    if ($_SERVER['REQUEST_METHOD'] == 'PUT') {
        // For PUT requests, get data from input stream
        $input = json_decode(file_get_contents("php://input"), true);
        if ($input) {
            $data = $input;
        }
    } else {
        // For POST requests (form data with possible files)
        $data = $_POST;
        $files = $_FILES;
    }

    // If no data received, try to get JSON data
    if (empty($data) && empty($files)) {
        $json_data = json_decode(file_get_contents("php://input"), true);
        if ($json_data) {
            $data = $json_data;
        }
    }

    // Validate that we have data
    if (empty($data)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'No data received'
        ]);
        exit();
    }

    // Validate product ID is present
    if (!isset($data['id']) || empty($data['id'])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Product ID is required for updating'
        ]);
        exit();
    }

    // Validate product ID is numeric
    if (!is_numeric($data['id']) || $data['id'] <= 0) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid product ID format'
        ]);
        exit();
    }

    // Create product controller and process update request
    $controller = new ProductController();
    $result = $controller->updateProduct($data, $files);

    echo $result;

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>