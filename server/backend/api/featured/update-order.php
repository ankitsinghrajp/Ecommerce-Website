<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS, PUT, DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With, Origin, Accept");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../../config/database.php';
include_once '../../models/Product.php';
include_once '../../controllers/FeaturedController.php';

try {
    // Get the input data
    $input = json_decode(file_get_contents("php://input"), true);
    
    // If no JSON data, try form data
    if (empty($input)) {
        $input = $_POST;
    }

    // Validate required fields
    if (empty($input)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'No data received'
        ]);
        exit();
    }

    // Validate required fields
    if (!isset($input['product_id']) || empty($input['product_id'])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Product ID is required'
        ]);
        exit();
    }

    if (!isset($input['featured_order']) || empty($input['featured_order'])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Featured order is required'
        ]);
        exit();
    }

    // Create featured controller and process request
    $controller = new FeaturedController();
    $result = $controller->updateFeaturedOrder($input);

    echo $result;

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>