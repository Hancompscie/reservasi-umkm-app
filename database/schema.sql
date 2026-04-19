CREATE DATABASE IF NOT EXISTS reservasi_umkm;
USE reservasi_umkm;

CREATE TABLE IF NOT EXISTS businesses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    address TEXT,
    phone VARCHAR(20),
    email VARCHAR(100),
    logo_url TEXT,
    time_open TIME DEFAULT '09:00:00',
    time_close TIME DEFAULT '21:00:00',
    slot_duration INT DEFAULT 60,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    business_id INT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('owner', 'admin', 'staff') DEFAULT 'staff',
    phone VARCHAR(20),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS services (
    id INT PRIMARY KEY AUTO_INCREMENT,
    business_id INT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    duration INT DEFAULT 60,
    price DECIMAL(10, 2),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS reservations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    business_id INT,
    service_id INT,
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(100),
    reservation_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
    notes TEXT,
    payment_status ENUM('unpaid', 'deposit', 'paid') DEFAULT 'unpaid',
    deposit_amount DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL,
    UNIQUE KEY unique_slot (reservation_date, start_time, business_id)
);

CREATE TABLE IF NOT EXISTS notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    reservation_id INT,
    type ENUM('whatsapp', 'email') NOT NULL,
    recipient VARCHAR(100),
    status ENUM('sent', 'failed', 'pending') DEFAULT 'pending',
    sent_at TIMESTAMP NULL,
    FOREIGN KEY (reservation_id) REFERENCES reservations(id) ON DELETE CASCADE
);

CREATE INDEX idx_reservation_date ON reservations(reservation_date);
CREATE INDEX idx_reservation_status ON reservations(status);
CREATE INDEX idx_business_id ON reservations(business_id);

INSERT INTO businesses (name, address, phone, email, time_open, time_close) VALUES 
('Saloon & Barber Shop', 'Jl. Merdeka No. 123, Jakarta', '081234567890', 'saloon@example.com', '09:00:00', '21:00:00');

INSERT INTO services (business_id, name, description, duration, price) VALUES 
(1, 'Potong Rambut Pria', 'Potong rambut standar untuk pria', 30, 50000),
(1, 'Potong Rambut Wanita', 'Potong rambut standar untuk wanita', 45, 75000),
(1, 'Creambath', 'Perawatan rambut dengan creambath', 60, 100000),
(1, 'Catok Rambut', 'Pelurusan rambut sementara', 30, 60000);

INSERT INTO users (business_id, name, email, password_hash, role, phone) VALUES 
(1, 'Admin Utama', 'admin@saloon.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.cTQ.8q7KxXpXpXpXpXpXpXpXpX', 'owner', '081234567890');