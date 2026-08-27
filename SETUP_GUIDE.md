# Setup & Deployment Guide
## Yasmeen Maternity & Medical Center — Local Hospital Management System

---

## 1. Overview
This software is designed as a **100% offline**, fast, and secure Hospital Management System (HMS) tailored for **Yasmeen Maternity & Medical Center**, located near Raiwind Road / Sundar Road, Lahore, Pakistan.

It operates in two modes:
1. **Modern Single-Page Application (Web GUI)**: Fast interactive interface with English & Urdu support, native printing (A4 and Thermal Receipts), and instant offline storage.
2. **XAMPP / MariaDB Database Server**: Local relational database with automated schema, foreign keys, views, and SQL dump export.

---

## 2. Developer Laptop Setup (Testing & Initial Customization)

### Requirements
* Windows 10/11
* Node.js (v18 or higher recommended)
* XAMPP (Apache + MariaDB 10.4+)
* Modern browser (Google Chrome, Microsoft Edge, or Firefox)

### Step-by-Step Instructions
1. **Clone or Extract Project Files**:
   Extract all project files into your chosen directory, for example: `C:\hms\yasmeen-hospital\`.
2. **Install Node Dependencies**:
   Open Windows Command Prompt or PowerShell in the folder:
   ```cmd
   npm install
   ```
3. **Start Development Server**:
   ```cmd
   npm run dev
   ```
4. **Access the Application**:
   Open your browser and navigate to: `http://localhost:3000` (or the port specified by Vite/Server).

---

## 3. XAMPP MariaDB Database Setup

1. Open **XAMPP Control Panel** as Administrator.
2. Start the **Apache** and **MySQL** services (they should turn green).
3. Open your browser and go to: `http://localhost/phpmyadmin/`
4. Click on **New** in the left sidebar to create a new database.
5. Set Database Name to: `yasmeen_hospital` and Collation to `utf8mb4_unicode_ci`. Click **Create**.
6. Click on the newly created `yasmeen_hospital` database.
7. Go to the **Import** tab at the top.
8. Click **Choose File** and select `database/yasmeen_hospital.sql` from the project root.
9. Click **Go** (or Import) at the bottom.
10. All tables, seed records, sample patients, medicines, batches, and audit triggers are automatically imported.

---

## 4. Building for Production Deployment

To generate the standalone optimized production build:
```cmd
npm run build
```
This will compile all TypeScript and CSS into the `dist/` directory.

You can serve this folder via:
* XAMPP Apache `htdocs` directory (`C:\xampp\htdocs\yasmeen\`)
* Local Node.js server (`npm run start` or custom server)
* Standalone Windows executable shortcut.
