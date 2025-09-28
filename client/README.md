# Creating product table in database 
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image JSON,
    description TEXT,
    category VARCHAR(100),
    inStock BOOLEAN DEFAULT TRUE,
    rating DECIMAL(3,2) DEFAULT 0.00,
    reviews INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);



INSERT INTO products (name, price, image, description, category, inStock, rating, reviews)
VALUES
('Wireless Mouse', 899.00, JSON_ARRAY('mouse1.jpg', 'mouse2.jpg'), 'Ergonomic wireless mouse with adjustable DPI', 'Electronics', TRUE, 4.5, 120),

('Mechanical Keyboard', 2499.00, JSON_ARRAY('keyboard1.jpg', 'keyboard2.jpg'), 'RGB backlit mechanical keyboard with blue switches', 'Electronics', TRUE, 4.7, 230),

('Bluetooth Headphones', 1999.00, JSON_ARRAY('headphones1.jpg', 'headphones2.jpg'), 'Noise-cancelling over-ear Bluetooth headphones', 'Electronics', TRUE, 4.4, 340),

('Smartwatch', 4999.00, JSON_ARRAY('watch1.jpg'), 'Fitness smartwatch with heart rate monitor and GPS', 'Wearables', TRUE, 4.3, 150),

('Gaming Chair', 11999.00, JSON_ARRAY('chair1.jpg', 'chair2.jpg'), 'High back ergonomic gaming chair with lumbar support', 'Furniture', TRUE, 4.6, 90),

('Laptop Stand', 1299.00, JSON_ARRAY('stand1.jpg'), 'Adjustable aluminum laptop stand for desk setup', 'Accessories', TRUE, 4.2, 80),

('USB-C Hub', 1599.00, JSON_ARRAY('hub1.jpg'), '7-in-1 USB-C hub with HDMI, USB 3.0, SD card reader', 'Accessories', TRUE, 4.1, 60),

('4K Monitor', 24999.00, JSON_ARRAY('monitor1.jpg', 'monitor2.jpg'), '27-inch 4K Ultra HD monitor with HDR and IPS panel', 'Electronics', TRUE, 4.8, 310),

('External Hard Drive', 3999.00, JSON_ARRAY('hdd1.jpg'), '2TB portable external hard drive with USB 3.0', 'Storage', TRUE, 4.4, 210),

('Smartphone Cover', 499.00, JSON_ARRAY('cover1.jpg', 'cover2.jpg'), 'Shockproof transparent smartphone cover', 'Accessories', TRUE, 4.0, 45);




# Featured Products 

-- Create featured_products table
CREATE TABLE featured_products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    featured_order INT DEFAULT 0,
    featured_since TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_product (product_id)
);

-- Insert some sample featured products
INSERT INTO featured_products (product_id, featured_order, is_active) VALUES
(1, 1, TRUE),
(2, 2, TRUE),
(3, 3, TRUE),
(4, 4, TRUE),
(5, 5, TRUE);





