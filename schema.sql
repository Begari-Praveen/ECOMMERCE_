CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    description TEXT,
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Seed some sample products
INSERT INTO products (name, price, description, image) VALUES 
('Premium Wireless Headphones', 199.99, 'Experience crystal clear sound with active noise cancellation.', 'https://placehold.co/400x300?text=Headphones'),
('Smart Fitness Watch', 89.99, 'Track your health and fitness goals with this advanced smartwatch.', 'https://placehold.co/400x300?text=SmartWatch'),
('Ergonomic Office Chair', 249.50, 'Work in comfort with this fully adjustable ergonomic chair.', 'https://placehold.co/400x300?text=OfficeChair'),
('Mechanical Keyboard', 120.00, 'Tactile feedback and RGB lighting for the ultimate typing experience.', 'https://placehold.co/400x300?text=Keyboard'),
('4K Ultra HD Monitor', 349.99, 'Stunning visuals with a 27-inch 4K display.', 'https://placehold.co/400x300?text=Monitor');
