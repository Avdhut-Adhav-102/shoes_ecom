# Astar Sports | Premium Footwear E-Commerce 👟

A modern, full-featured E-Commerce web application for browsing, categorizing, and purchasing premium shoes. Built with Node.js, Express.js (v5), EJS templates, and a MySQL database backend.

---

## 🚀 Features

### **User Experience (Storefront)**
* **Interactive Homepage:** A responsive carousel showing featured promotions and trending items.
* **Smart Catalog:** Browse shoes filtered by categories:
  * **Gender/Age:** Men, Women, Kids (Boys/Girls).
  * **Styles:** Formal, Sports, Sneakers, etc.
  * **Types:** Running, Casual, and more.
* **Product Search & Filtering:** Dynamic query filters for gender, styles, types, and trending status.
* **Authentication System:** Secure registration and login session management.

### **Admin Dashboard**
* **Inventory Control:** Complete CRUD operations for shoes (add, edit, update, delete).
* **Category Management:** Manage and update available Brands, Styles, and Types.
* **Promotional Slider:** Add or edit home page carousel slides, upload slider images, and define promotional links.

---

## 🛠️ Tech Stack
* **Backend:** Node.js, Express.js (v5.2)
* **Views / Frontend:** EJS (Embedded JavaScript), Bootstrap 5, Bootstrap Icons
* **Database:** MySQL
* **Session Management:** `express-session`
* **File Uploads:** `express-fileupload`
* **Development:** `nodemon` (auto-restarts server)

---

## 📂 Project Structure

```text
shoes_ecom/
├── routes/                 # Express route handlers
│   ├── admin_login.js      # Admin authentication routes
│   ├── admin_route.js      # Admin dashboard & management routes
│   ├── auth_route.js       # User login & registration routes
│   └── user_route.js       # User-facing store routes
├── views/                  # EJS Template Engine pages
│   ├── admin/              # Admin dashboard templates
│   └── user/               # Storefront EJS views (Navbar, Footer, Catalog)
├── public/                 # Static assets (CSS, JS, Images, Uploads)
├── connection.js           # MySQL database connection configuration
├── db_init.js              # Database & table creation script
├── db_seed.js              # Pre-populates the database with initial mock data
├── index.js                # App entrypoint and configuration
├── package.json            # NPM scripts & dependencies
└── README.md               # Documentation (This file)
```

---

## 🏁 Getting Started

### **1. Prerequisites**
Ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v16 or higher)
* [MySQL Server](https://dev.mysql.com/downloads/installer/) (or running via XAMPP/WAMP)

### **2. Setup Database**
1. Start your local MySQL server.
2. In `connection.js`, make sure your database credentials (host, user, password) are correct:
   ```javascript
   var conn = mysql.createConnection({
       host: 'localhost',      
       user: 'root',
       password: '', // Add your database password here
       database: 'shoes_ecom'
   });
   ```

### **3. Installation & Run**

1. Clone or navigate to the repository directory:
   ```bash
   cd shoes_ecom
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

3. Initialize the database and tables:
   ```bash
   npm run db:init
   ```

4. Seed the database with mock shoes, styles, brands, types, and sliders:
   ```bash
   npm run db:seed
   ```

5. Run the server in **Development Mode** (uses Nodemon):
   ```bash
   npm run dev
   ```

6. Open your browser and navigate to:
   ```text
   http://localhost:1000
   ```

---

## 🧑‍💻 Available Scripts

* **`npm run dev`**: Starts the application using `nodemon` on port `1000`.
* **`npm start`**: Starts the application using standard `node` on port `1000`.
* **`npm run db:init`**: Creates the `shoes_ecom` database and the required tables if they don't already exist.
* **`npm run db:seed`**: Populates the database tables with mock products, brands, types, styles, and slides.
