<?php
class Product {
    private $conn;
    private $table = "products";

    public $id;
    public $name;
    public $price;
    public $image;
    public $description;
    public $category;
    public $inStock;
    public $rating;
    public $reviews;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table . " 
                SET 
                    name = :name,
                    price = :price,
                    image = :image,
                    description = :description,
                    category = :category,
                    inStock = :inStock,
                    rating = :rating,
                    reviews = :reviews";

        $stmt = $this->conn->prepare($query);

        // Sanitize data
        $this->name = htmlspecialchars(strip_tags($this->name));
        $this->price = htmlspecialchars(strip_tags($this->price));
        $this->description = htmlspecialchars(strip_tags($this->description));
        $this->category = htmlspecialchars(strip_tags($this->category));

        // Convert image array to JSON string
        $image_json = json_encode($this->image);

        // Bind parameters
        $stmt->bindParam(":name", $this->name);
        $stmt->bindParam(":price", $this->price);
        $stmt->bindParam(":image", $image_json);
        $stmt->bindParam(":description", $this->description);
        $stmt->bindParam(":category", $this->category);
        $stmt->bindParam(":inStock", $this->inStock);
        $stmt->bindParam(":rating", $this->rating);
        $stmt->bindParam(":reviews", $this->reviews);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    public function read() {
    $query = "SELECT * FROM " . $this->table . " ORDER BY created_at DESC";
    $stmt = $this->conn->prepare($query);
    $stmt->execute();
    return $stmt;
}


    public function getProductById($id) {
        $query = "SELECT * FROM " . $this->table . " WHERE id = :id LIMIT 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();
        
        return $stmt;
    }

    public function delete() {
    $query = "DELETE FROM " . $this->table . " WHERE id = :id";
    
    $stmt = $this->conn->prepare($query);
    
    // Sanitize the ID
    $this->id = htmlspecialchars(strip_tags($this->id));
    
    // Bind the parameter
    $stmt->bindParam(":id", $this->id);
    
    if ($stmt->execute()) {
        return true;
    }
    return false;
}

public function update() {
    $query = "UPDATE " . $this->table . " 
            SET 
                name = :name,
                price = :price,
                image = :image,
                description = :description,
                category = :category,
                inStock = :inStock,
                rating = :rating,
                reviews = :reviews,
                updated_at = CURRENT_TIMESTAMP
            WHERE 
                id = :id";

    $stmt = $this->conn->prepare($query);

    // Sanitize data
    $this->name = htmlspecialchars(strip_tags($this->name));
    $this->price = htmlspecialchars(strip_tags($this->price));
    $this->description = htmlspecialchars(strip_tags($this->description));
    $this->category = htmlspecialchars(strip_tags($this->category));
    $this->id = htmlspecialchars(strip_tags($this->id));

    // Convert image array to JSON string
    $image_json = json_encode($this->image);

    // Bind parameters
    $stmt->bindParam(":name", $this->name);
    $stmt->bindParam(":price", $this->price);
    $stmt->bindParam(":image", $image_json);
    $stmt->bindParam(":description", $this->description);
    $stmt->bindParam(":category", $this->category);
    $stmt->bindParam(":inStock", $this->inStock);
    $stmt->bindParam(":rating", $this->rating);
    $stmt->bindParam(":reviews", $this->reviews);
    $stmt->bindParam(":id", $this->id);

    if($stmt->execute()) {
        return true;
    }
    return false;
}

public function addToFeatured($product_id, $featured_order = 0) {
    try {
        // First check if product exists in featured_products (active or inactive)
        $checkQuery = "SELECT id FROM featured_products WHERE product_id = :product_id";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->bindParam(":product_id", $product_id);
        $checkStmt->execute();
        
        if ($checkStmt->rowCount() > 0) {
            // Update existing record
            $query = "UPDATE featured_products 
                     SET featured_order = :featured_order, is_active = 1, updated_at = CURRENT_TIMESTAMP 
                     WHERE product_id = :product_id";
        } else {
            // Insert new record
            $query = "INSERT INTO featured_products (product_id, featured_order, is_active) 
                     VALUES (:product_id, :featured_order, 1)";
        }
        
        $stmt = $this->conn->prepare($query);
        $product_id = htmlspecialchars(strip_tags($product_id));
        $featured_order = htmlspecialchars(strip_tags($featured_order));
        
        $stmt->bindParam(":product_id", $product_id);
        $stmt->bindParam(":featured_order", $featured_order);

        return $stmt->execute();
    } catch (Exception $e) {
        error_log("Error in addToFeatured: " . $e->getMessage());
        return false;
    }
}

public function removeFromFeatured($product_id) {
    $query = "UPDATE featured_products SET is_active = 0, featured_order = 0 WHERE product_id = :product_id";
    
    $stmt = $this->conn->prepare($query);
    $product_id = htmlspecialchars(strip_tags($product_id));
    $stmt->bindParam(":product_id", $product_id);

    return $stmt->execute();
}

public function updateFeaturedOrder($product_id, $featured_order) {
    $query = "UPDATE featured_products SET featured_order = :featured_order WHERE product_id = :product_id AND is_active = 1";
    
    $stmt = $this->conn->prepare($query);
    $product_id = htmlspecialchars(strip_tags($product_id));
    $featured_order = htmlspecialchars(strip_tags($featured_order));
    
    $stmt->bindParam(":product_id", $product_id);
    $stmt->bindParam(":featured_order", $featured_order);

    return $stmt->execute();
}

public function readFeatured() {
    $query = "SELECT p.*, fp.featured_order, fp.featured_since 
              FROM " . $this->table . " p
              INNER JOIN featured_products fp ON p.id = fp.product_id
              WHERE fp.is_active = 1
              ORDER BY fp.featured_order ASC, fp.featured_since DESC";

    $stmt = $this->conn->prepare($query);
    $stmt->execute();
    return $stmt;
}



}
?>