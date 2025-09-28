<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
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
    // Get the product ID from various sources
    $product_id = null;
    
    // Check if ID is in query string (GET request)
    if (isset($_GET['id'])) {
        $product_id = $_GET['id'];
    } 
    // Check if ID is in POST data
    elseif (isset($_POST['id'])) {
        $product_id = $_POST['id'];
    }
    // Check if ID is in JSON request body
    else {
        $input = json_decode(file_get_contents("php://input"), true);
        if ($input && isset($input['id'])) {
            $product_id = $input['id'];
        }
    }

    // Validate product ID
    if (!$product_id) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Product ID is required.'
        ]);
        exit();
    }

    if (!is_numeric($product_id) || $product_id <= 0) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid product ID.'
        ]);
        exit();
    }

    // Create product controller and process deletion
    $controller = new ProductController();
    $result = $controller->deleteProduct($product_id);

    echo $result;

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>