<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../../config/database.php';
include_once '../../models/Product.php';

$database = new Database();
$db = $database->getConnection();

$product = new Product($db);

$stmt = $product->read();
$num = $stmt->rowCount();

if ($num > 0) {
    $products_arr = array();
    $products_arr["data"] = array();

    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        extract($row);
        
        // Convert JSON image string back to array
        $image_array = json_decode($image, true) ?: [];

        $product_item = array(
            "id" => $id,
            "name" => $name,
            "price" => $price,
            "image" => $image_array,
            "description" => $description,
            "category" => $category,
            "inStock" => (bool)$inStock,
            "rating" => (float)$rating,
            "reviews" => (int)$reviews,
            "created_at" => $created_at
        );

        array_push($products_arr["data"], $product_item);
    }

    http_response_code(200);
    echo json_encode([
        "success" => true,
        "data" => $products_arr["data"]
    ]);
} else {
    http_response_code(404);
    echo json_encode([
        "success" => false,
        "message" => "No products found."
    ]);
}
?>