# Acadify - Webinar Landing Page

## Project Overview
This represents a landing page for a Data Analytics webinar. It includes a responsive frontend (HTML/Bootstrap/JS) and a simple PHP/MySQL backend for registration.

## Requirements
- **XAMPP** (or any AMP stack like WAMP, MAMP, or a configured PHP+MySQL environment).
- **Web Browser**.

## Setup Instructions

### Option 1: Using XAMPP (Recommended for Windows)

1.  **Start Services**: Open XAMPP Control Panel and start **Apache** and **MySQL**.
2.  **Deploy Files**:
    *   Run the included `deploy_to_xampp.bat` script (double-click it).
    *   *Alternatively*, manually copy the entire project folder to `C:\xampp\htdocs\acadify`.
3.  **Setup Database**:
    *   Open your browser and go to `http://localhost/phpmyadmin`.
    *   Create a new database named `acadify_db`.
    *   Import the `db_schema.sql` file provided in this project into that database.
4.  **Run**:
    *   Open `http://localhost/acadify` in your browser.

### Option 2: Manual / Custom PHP Server

1.  **Database**: Ensure you have a MySQL database running.
    *   Create a database named `acadify_db`.
    *   Import `db_schema.sql`.
    *   Update `api/db_config.php` if your credentials differ from the default (User: `root`, Pass: `""`).
2.  **Serve**:
    *   Place the project files in your web server's document root.
    *   Navigate to the project URL (e.g., `http://localhost/my-project/`).

## Project Structure
- `index.html`: Main landing page.
- `main.js`: Frontend logic (animations, form handling).
- `style.css`: Custom styles.
- `api/`: PHP backend scripts.
    - `register.php`: Handles form submissions.
    - `db_config.php`: Database connection settings.
- `db_schema.sql`: SQL script to create the database table.

## Troubleshooting
- **"Database Connection Failed"**: Check if MySQL is running and `api/db_config.php` has the correct username/password.
- **Form simulates success (Demo Mode)**: If the frontend cannot reach `api/register.php`, it falls back to a demo mode. Ensure your PHP server is running and the URL path is correct.
