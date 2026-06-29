var mysql = require('mysql');

// Connect to MySQL server without specifying the database
var conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ''
});

conn.connect(function(err) {
    if (err) {
        console.error('Error connecting to MySQL server:', err.message);
        console.error('Please make sure MySQL is running on localhost with user "root" and no password.');
        process.exit(1);
    }
    console.log('Connected to MySQL server.');

    // Create database if not exists
    conn.query('CREATE DATABASE IF NOT EXISTS shoes_ecom', function(err) {
        if (err) {
            console.error('Error creating database:', err.message);
            conn.end();
            process.exit(1);
        }
        console.log('Database "shoes_ecom" checked/created successfully.');

        // Switch to the shoes_ecom database
        conn.query('USE shoes_ecom', function(err) {
            if (err) {
                console.error('Error selecting database:', err.message);
                conn.end();
                process.exit(1);
            }

            // Create tables
            var tables = [
                {
                    name: 'product_brands',
                    sql: `CREATE TABLE IF NOT EXISTS product_brands (
                        product_brand_id INT AUTO_INCREMENT PRIMARY KEY,
                        product_brand_name VARCHAR(255) NOT NULL
                    )`
                },
                {
                    name: 'product_styles',
                    sql: `CREATE TABLE IF NOT EXISTS product_styles (
                        product_style_id INT AUTO_INCREMENT PRIMARY KEY,
                        product_style_name VARCHAR(255) NOT NULL,
                        product_style_image VARCHAR(255) DEFAULT ''
                    )`
                },
                {
                    name: 'product_types',
                    sql: `CREATE TABLE IF NOT EXISTS product_types (
                        product_type_id INT AUTO_INCREMENT PRIMARY KEY,
                        product_type_name VARCHAR(255) NOT NULL,
                        product_type_image VARCHAR(255) DEFAULT ''
                    )`
                },
                {
                    name: 'products',
                    sql: `CREATE TABLE IF NOT EXISTS products (
                        product_id INT AUTO_INCREMENT PRIMARY KEY,
                        product_name VARCHAR(255) NOT NULL,
                        product_market_price VARCHAR(255) DEFAULT '',
                        product_price VARCHAR(255) DEFAULT '',
                        product_brand_id INT,
                        product_style_id INT,
                        product_type_id INT,
                        product_is_trending VARCHAR(10) DEFAULT 'no',
                        product_for VARCHAR(50) DEFAULT '',
                        product_kid_type VARCHAR(50) DEFAULT '',
                        product_stock INT DEFAULT 0,
                        product_color VARCHAR(50) DEFAULT '',
                        product_main_image VARCHAR(255) DEFAULT '',
                        product_description TEXT
                    )`
                },
                {
                    name: 'slider',
                    sql: `CREATE TABLE IF NOT EXISTS slider (
                        slider_id INT AUTO_INCREMENT PRIMARY KEY,
                        slider_title VARCHAR(255) DEFAULT '',
                        slider_image VARCHAR(255) DEFAULT '',
                        slider_description TEXT,
                        slider_button_text VARCHAR(255) DEFAULT '',
                        slider_button_link VARCHAR(255) DEFAULT ''
                    )`
                },
                {
                    name: 'users',
                    sql: `CREATE TABLE IF NOT EXISTS users (
                        user_id INT AUTO_INCREMENT PRIMARY KEY,
                        username VARCHAR(255) NOT NULL,
                        email VARCHAR(255) NOT NULL UNIQUE,
                        password_hash VARCHAR(255) NOT NULL,
                        password_salt VARCHAR(255) NOT NULL,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    )`
                }
            ];

            var completed = 0;
            tables.forEach(function(table) {
                conn.query(table.sql, function(err) {
                    if (err) {
                        console.error('Error creating table ' + table.name + ':', err.message);
                        conn.end();
                        process.exit(1);
                    }
                    console.log('Table "' + table.name + '" checked/created successfully.');
                    completed++;
                    if (completed === tables.length) {
                        console.log('Database initialization completed successfully!');
                        conn.end();
                        process.exit(0);
                    }
                });
            });
        });
    });
});
