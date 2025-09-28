<?php
class ProductController {
    private $product;
    private $db;
    private $upload_path;

    public function __construct() {
        $this->db = (new Database())->getConnection();
        $this->product = new Product($this->db);
        $this->upload_path = dirname(__FILE__) . '/../uploads/products/';
        
        // Create uploads directory if it doesn't exist
        if (!file_exists($this->upload_path)) {
            mkdir($this->upload_path, 0777, true);
        }
    }

 public function createProduct($data, $files = null) {
    try {
        // Set product properties
        $this->product->name = $data['name'] ?? '';
        $this->product->price = $data['price'] ?? 0;
        $this->product->description = $data['description'] ?? '';
        $this->product->category = $data['category'] ?? '';
        $this->product->inStock = isset($data['inStock']) ? (bool)$data['inStock'] : true;
        $this->product->rating = $data['rating'] ?? 0.0;
        $this->product->reviews = $data['reviews'] ?? 0;

        // Validate required fields
        if(empty($this->product->name) || empty($this->product->price)) {
            return $this->jsonResponse(false, "Name and price are required fields");
        }

        // Handle image uploads - FIXED for bracket notation
        $uploaded_images = [];
        
        // Check for images with bracket notation first
        if ($files && isset($files['images'])) {
            // Check if it's the bracket notation format (multiple files)
            if (is_array($files['images']['name'])) {
                // This is the correct multiple files structure
                $uploaded_images = $this->handleImageUpload($files['images']);
            } else {
                // Single file - convert to multiple format
                $uploaded_images = $this->handleImageUpload([
                    'name' => [$files['images']['name']],
                    'type' => [$files['images']['type']],
                    'tmp_name' => [$files['images']['tmp_name']],
                    'error' => [$files['images']['error']],
                    'size' => [$files['images']['size']]
                ]);
            }
            
            if (isset($uploaded_images['error'])) {
                return $this->jsonResponse(false, $uploaded_images['error']);
            }
        }

        $this->product->image = $uploaded_images;

        // Create product
        if($this->product->create()) {
            return $this->jsonResponse(true, "Product created successfully", [
                'product_id' => $this->db->lastInsertId(),
                'images' => $uploaded_images,
                'image_count' => count($uploaded_images)
            ]);
        } else {
            return $this->jsonResponse(false, "Unable to create product");
        }
    } catch (Exception $e) {
        return $this->jsonResponse(false, "Error: " . $e->getMessage());
    }
}

private function handleImageUpload($images) {
    $uploaded_files = [];
    
    // Debug: Log the file structure
    error_log("File upload structure received: " . print_r($images, true));
    
    // Handle multiple images (bracket notation)
    if (is_array($images['name'])) {
        for ($i = 0; $i < count($images['name']); $i++) {
            // Skip if no file was actually uploaded
            if ($images['error'][$i] === UPLOAD_ERR_NO_FILE) {
                continue;
            }
            
            $result = $this->uploadSingleImage([
                'name' => $images['name'][$i],
                'type' => $images['type'][$i],
                'tmp_name' => $images['tmp_name'][$i],
                'error' => $images['error'][$i],
                'size' => $images['size'][$i]
            ]);
            
            if (isset($result['error'])) {
                return ['error' => $result['error']];
            }
            $uploaded_files[] = $result['file_path'];
        }
    } else {
        // Handle single image
        if ($images['error'] !== UPLOAD_ERR_NO_FILE) {
            $result = $this->uploadSingleImage($images);
            if (isset($result['error'])) {
                return ['error' => $result['error']];
            }
            $uploaded_files[] = $result['file_path'];
        }
    }

    return $uploaded_files;
}

    private function uploadSingleImage($image) {
        // Check for upload errors
        if ($image['error'] !== UPLOAD_ERR_OK) {
            return ['error' => 'File upload error: ' . $image['error']];
        }

        // Validate file type
        $allowed_types = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        $file_type = mime_content_type($image['tmp_name']);
        
        if (!in_array($file_type, $allowed_types)) {
            return ['error' => 'Invalid file type. Only JPG, PNG, GIF, and WEBP are allowed.'];
        }

        // Validate file size (max 5MB)
        if ($image['size'] > 5 * 1024 * 1024) {
            return ['error' => 'File size too large. Maximum size is 5MB.'];
        }

        // Generate unique filename
        $file_extension = pathinfo($image['name'], PATHINFO_EXTENSION);
        $unique_filename = uniqid() . '_' . time() . '.' . $file_extension;
        $target_path = $this->upload_path . $unique_filename;

        // Move uploaded file
        if (move_uploaded_file($image['tmp_name'], $target_path)) {
            // Return relative path for database storage
            return ['file_path' => 'uploads/products/' . $unique_filename];
        } else {
            return ['error' => 'Failed to move uploaded file.'];
        }
    }

  public function deleteProduct($product_id) {
    try {
        // Validate product ID
        if (!is_numeric($product_id) || $product_id <= 0) {
            return $this->jsonResponse(false, "Invalid product ID");
        }

        // First, get the product to retrieve image paths for deletion
        $stmt = $this->product->getProductById($product_id);
        
        if ($stmt->rowCount() == 0) {
            return $this->jsonResponse(false, "Product not found");
        }

        $product = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // Delete associated images from server
        if (!empty($product['image'])) {
            $image_paths = json_decode($product['image'], true);
            if (is_array($image_paths)) {
                $this->deleteProductImages($image_paths);
            }
        }

        // Delete the product
        $this->product->id = $product_id;
        if ($this->product->delete()) {
            return $this->jsonResponse(true, "Product deleted successfully");
        } else {
            return $this->jsonResponse(false, "Unable to delete product");
        }
    } catch (Exception $e) {
        return $this->jsonResponse(false, "Error: " . $e->getMessage());
    }
}

private function deleteProductImages($image_paths) {
    foreach ($image_paths as $image_path) {
        $full_path = dirname(__FILE__) . '/../' . $image_path;
        if (file_exists($full_path) && is_file($full_path)) {
            unlink($full_path);
        }
    }
}

public function updateProduct($data, $files = null) {
    try {
        error_log("Update Product Data: " . print_r($data, true));
        error_log("Update Product Files: " . print_r($files, true));

        // Validate product ID
        $product_id = $data['id'] ?? '';
        if (empty($product_id) || !is_numeric($product_id)) {
            return $this->jsonResponse(false, "Valid product ID is required");
        }

        // Check if product exists
        $stmt = $this->product->getProductById($product_id);
        if ($stmt->rowCount() == 0) {
            return $this->jsonResponse(false, "Product not found with ID: " . $product_id);
        }

        $existing_product = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // Set product properties
        $this->product->id = $product_id;
        $this->product->name = $data['name'] ?? $existing_product['name'];
        $this->product->price = $data['price'] ?? $existing_product['price'];
        $this->product->description = $data['description'] ?? $existing_product['description'];
        $this->product->category = $data['category'] ?? $existing_product['category'];
        $this->product->inStock = isset($data['inStock']) ? (bool)$data['inStock'] : (bool)$existing_product['inStock'];
        $this->product->rating = $data['rating'] ?? $existing_product['rating'];
        $this->product->reviews = $data['reviews'] ?? $existing_product['reviews'];

        // Validate required fields
        if(empty($this->product->name) || empty($this->product->price)) {
            return $this->jsonResponse(false, "Name and price are required fields");
        }

        // Handle image management
        $current_images = json_decode($existing_product['image'], true) ?: [];
        $updated_images = $current_images;

        // Handle image deletions
        if (isset($data['images_to_delete']) && !empty($data['images_to_delete'])) {
            $images_to_delete = is_array($data['images_to_delete']) ? 
                $data['images_to_delete'] : 
                explode(',', $data['images_to_delete']);
            
            $updated_images = $this->handleImageDeletion($current_images, $images_to_delete);
        }

        // Handle new image uploads - check both 'new_images' and 'images'
        $new_uploaded_images = [];
        if ($files) {
            // Check for 'new_images' first, then 'images'
            $upload_key = isset($files['new_images']) ? 'new_images' : (isset($files['images']) ? 'images' : null);
            
            if ($upload_key) {
                $new_uploaded_images = $this->handleImageUpload($files[$upload_key]);
                if (isset($new_uploaded_images['error'])) {
                    return $this->jsonResponse(false, $new_uploaded_images['error']);
                }
            }
        }

        // Combine existing and new images
        $this->product->image = array_merge($updated_images, $new_uploaded_images);

        // Update product
        if($this->product->update()) {
            return $this->jsonResponse(true, "Product updated successfully", [
                'product_id' => $product_id,
                'images' => $this->product->image
            ]);
        } else {
            return $this->jsonResponse(false, "Unable to update product. Please check the data.");
        }


        // Handle image deletions
if (isset($data['images_to_delete']) && !empty($data['images_to_delete'])) {
    $images_to_delete = $data['images_to_delete'];
    
    // If it's a string (comma-separated), convert to array
    if (is_string($images_to_delete)) {
        $images_to_delete = explode(',', $images_to_delete);
    }
    
    // If it's already an array, use it directly
    // Also handle the case where it might be sent as images_to_delete[] array
    if (!is_array($images_to_delete) && isset($data['images_to_delete']) && is_array($data['images_to_delete'])) {
        $images_to_delete = $data['images_to_delete'];
    }
    
    // Clean up the array - remove any empty values
    $images_to_delete = array_filter($images_to_delete);
    
    if (!empty($images_to_delete)) {
        $updated_images = $this->handleImageDeletion($current_images, $images_to_delete);
    }
}


    } catch (Exception $e) {
        error_log("Update Product Error: " . $e->getMessage());
        return $this->jsonResponse(false, "Error: " . $e->getMessage());
    }
}

private function handleImageDeletion($current_images, $images_to_delete) {
    $remaining_images = [];
    
    foreach ($current_images as $image_path) {
        if (!in_array($image_path, $images_to_delete)) {
            $remaining_images[] = $image_path;
        } else {
            // Delete the physical file
            $full_path = dirname(__FILE__) . '/../' . $image_path;
            if (file_exists($full_path) && is_file($full_path)) {
                unlink($full_path);
            }
        }
    }
    
    return $remaining_images;
}

    private function jsonResponse($success, $message, $data = null) {
        header('Content-Type: application/json');
        return json_encode([
            'success' => $success,
            'message' => $message,
            'data' => $data
        ]);
    }
}
?>