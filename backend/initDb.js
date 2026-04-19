const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    db.run(`DROP TABLE IF EXISTS users`);
    db.run(`DROP TABLE IF EXISTS services`);
    db.run(`DROP TABLE IF EXISTS reservations`);
    
    db.run(`CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'admin'
    )`);

    db.run(`CREATE TABLE services (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        duration INTEGER DEFAULT 60,
        price INTEGER NOT NULL
    )`);

    db.run(`CREATE TABLE reservations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        customer_email TEXT,
        service_id INTEGER,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        notes TEXT,
        status TEXT DEFAULT 'pending'
    )`);

    const hashedPassword = bcrypt.hashSync('admin123', 10);
    
    db.run(`INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`, 
        ['Admin Utama', 'admin@saloon.com', hashedPassword, 'admin']);

    db.run(`INSERT INTO services (name, description, duration, price) VALUES (?, ?, ?, ?)`, 
        ['Potong Rambut Pria', 'Potong rambut standar untuk pria', 30, 50000]);
    db.run(`INSERT INTO services (name, description, duration, price) VALUES (?, ?, ?, ?)`, 
        ['Potong Rambut Wanita', 'Potong rambut standar untuk wanita', 45, 75000]);
    db.run(`INSERT INTO services (name, description, duration, price) VALUES (?, ?, ?, ?)`, 
        ['Creambath', 'Perawatan rambut dengan creambath', 60, 100000]);
    db.run(`INSERT INTO services (name, description, duration, price) VALUES (?, ?, ?, ?)`, 
        ['Catok Rambut', 'Pelurusan rambut sementara', 30, 60000]);

    console.log('');
    console.log('========================================');
    console.log('   DATABASE BERHASIL DIBUAT');
    console.log('========================================');
    console.log('   Email: admin@saloon.com');
    console.log('   Password: admin123');
    console.log('========================================');
    console.log('');
});

db.close();