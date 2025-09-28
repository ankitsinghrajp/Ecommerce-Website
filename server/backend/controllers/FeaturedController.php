<?php
class FeaturedController {
    private $product;
    private $db;

    public function __construct() {
        include_once '../../config/database.php';
        $database = new Database();
        $this->db = $database->getConnection();
        $this->product = new Product($this->db);
    }

    public function getFeaturedProducts() {
        try {
            $stmt = $this->product->readFeatured();
            $num = $stmt->rowCount();

            if ($num > 0) {
                $products_arr = array();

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
                        "featured_order" => $featured_order,
                        "featured_since" => $featured_since,
                        "created_at" => $created_at
                    );

                    array_push($products_arr, $product_item);
                }

                return $this->jsonResponse(true, "Featured products retrieved successfully", $products_arr);
            } else {
                return $this->jsonResponse(true, "No featured products found", []);
            }
        } catch (Exception $e) {
            return $this->jsonResponse(false, "Error retrieving featured products: " . $e->getMessage());
        }
    }

    public function addFeaturedProduct($data) {
        try {
            $product_id = $data['product_id'] ?? '';
            $featured_order = $data['featured_order'] ?? 0;

            if (empty($product_id)) {
                return $this->jsonResponse(false, "Product ID is required");
            }

            // Validate product ID is numeric
            if (!is_numeric($product_id)) {
                return $this->jsonResponse(false, "Invalid product ID format");
            }

            // Check if product exists
            $stmt = $this->product->getProductById($product_id);
            if ($stmt->rowCount() == 0) {
                return $this->jsonResponse(false, "Product not found with ID: " . $product_id);
            }

            // Check if product is already featured and active
            $check_stmt = $this->db->prepare("SELECT * FROM featured_products WHERE product_id = :product_id AND is_active = 1");
            $check_stmt->bindParam(":product_id", $product_id);
            $check_stmt->execute();

            if ($check_stmt->rowCount() > 0) {
                return $this->jsonResponse(false, "Product is already featured");
            }

            // If adding to a specific position, rearrange other products
            if ($featured_order > 0) {
                $this->rearrangeFeaturedOrders($featured_order);
            }

            // Use the Product model method
            if ($this->product->addToFeatured($product_id, $featured_order)) {
                return $this->jsonResponse(true, "Product added to featured successfully", [
                    'product_id' => $product_id,
                    'featured_order' => $featured_order
                ]);
            } else {
                return $this->jsonResponse(false, "Failed to add product to featured");
            }
        } catch (Exception $e) {
            return $this->jsonResponse(false, "Error adding featured product: " . $e->getMessage());
        }
    }

    public function removeFeaturedProduct($product_id) {
        try {
            if (empty($product_id)) {
                return $this->jsonResponse(false, "Product ID is required");
            }

            // Validate product ID is numeric
            if (!is_numeric($product_id)) {
                return $this->jsonResponse(false, "Invalid product ID format");
            }

            // Check if product is actually featured
            $check_stmt = $this->db->prepare("SELECT * FROM featured_products WHERE product_id = :product_id AND is_active = 1");
            $check_stmt->bindParam(":product_id", $product_id);
            $check_stmt->execute();

            if ($check_stmt->rowCount() == 0) {
                return $this->jsonResponse(false, "Product is not currently featured");
            }

            // Use the Product model method
            if ($this->product->removeFromFeatured($product_id)) {
                return $this->jsonResponse(true, "Product removed from featured successfully", [
                    'product_id' => $product_id
                ]);
            } else {
                return $this->jsonResponse(false, "Failed to remove product from featured");
            }
        } catch (Exception $e) {
            return $this->jsonResponse(false, "Error removing featured product: " . $e->getMessage());
        }
    }

    public function updateFeaturedOrder($data) {
        try {
            $product_id = $data['product_id'] ?? '';
            $featured_order = $data['featured_order'] ?? 0;

            if (empty($product_id)) {
                return $this->jsonResponse(false, "Product ID is required");
            }

            if (empty($featured_order) || $featured_order < 1) {
                return $this->jsonResponse(false, "Valid featured order is required");
            }

            // Validate product ID is numeric
            if (!is_numeric($product_id)) {
                return $this->jsonResponse(false, "Invalid product ID format");
            }

            // Check if product exists in featured products
            $check_stmt = $this->db->prepare("SELECT * FROM featured_products WHERE product_id = :product_id AND is_active = 1");
            $check_stmt->bindParam(":product_id", $product_id);
            $check_stmt->execute();

            if ($check_stmt->rowCount() == 0) {
                return $this->jsonResponse(false, "Featured product not found");
            }

            // Rearrange orders to make space for the new position
            $this->rearrangeFeaturedOrders($featured_order, $product_id);

            // Use the Product model method
            if ($this->product->updateFeaturedOrder($product_id, $featured_order)) {
                return $this->jsonResponse(true, "Featured order updated successfully", [
                    'product_id' => $product_id,
                    'featured_order' => $featured_order
                ]);
            } else {
                return $this->jsonResponse(false, "Failed to update featured order");
            }
        } catch (Exception $e) {
            return $this->jsonResponse(false, "Error updating featured order: " . $e->getMessage());
        }
    }

    private function rearrangeFeaturedOrders($new_order, $exclude_product_id = null) {
        try {
            // Get current featured products ordered by featured_order
            $sql = "SELECT product_id, featured_order FROM featured_products WHERE is_active = 1";
            
            if ($exclude_product_id) {
                $sql .= " AND product_id != :exclude_product_id";
            }
            
            $sql .= " ORDER BY featured_order ASC";
            
            $stmt = $this->db->prepare($sql);
            
            if ($exclude_product_id) {
                $stmt->bindParam(":exclude_product_id", $exclude_product_id);
            }
            
            $stmt->execute();
            
            $current_order = 1;
            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                // If we've reached the position where we want to insert the new product
                if ($current_order == $new_order) {
                    $current_order++; // Skip this position for the new product
                }
                
                // Update the order if it has changed
                if ($row['featured_order'] != $current_order) {
                    $update_stmt = $this->db->prepare("UPDATE featured_products SET featured_order = :new_order WHERE product_id = :product_id");
                    $update_stmt->bindParam(":new_order", $current_order);
                    $update_stmt->bindParam(":product_id", $row['product_id']);
                    $update_stmt->execute();
                }
                
                $current_order++;
            }
            
            return true;
        } catch (Exception $e) {
            error_log("Error rearranging featured orders: " . $e->getMessage());
            return false;
        }
    }

    private function jsonResponse($success, $message, $data = null) {
        return json_encode([
            'success' => $success,
            'message' => $message,
            'data' => $data
        ]);
    }
}
?>