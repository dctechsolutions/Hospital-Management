# Yasmeen Maternity and Medical Center — Hospital Management System (HMS)

**Location:** Near Raiwind / Sundar Road, Lahore, Punjab, Pakistan  
**Platform:** Offline Local Hospital Management System for XAMPP (Apache + MariaDB/MySQL + PHP 8+) & Cross-Platform Interactive Management Suite.

---

## 🏥 Overview

**Yasmeen Maternity & Medical Center Hospital Management System** is a purpose-built, secure, offline-first hospital information system engineered to eliminate manual register-based workflows. It provides comprehensive digital record keeping for outpatient care, antenatal/maternity health records (EHR), batch-tracked pharmacy inventory, point of sale (POS), multi-category billing, operational expenses, and clinical audit reporting.

### 🌟 Key Capabilities

1. **Patient Demographic & Medical Records:** Auto-generated MR numbers (`YMMC-000001`), CNIC tracking, emergency contacts, allergy logs, chronic conditions, and deep visit histories with soft-deletion safety.
2. **Specialized Maternity & Obstetric EHR:** Dedicated ante-natal (ANC) and post-natal (PNC) tools: Gravida, Para, Living children, Abortions, automatic EDD (Estimated Date of Delivery) calculation from LMP, Gestational Age in weeks, Fundal height, Fetal Heart Rate (FHR), presentation, and ultrasound doppler logging.
3. **OPD Consultations & Clinical Vitals:** Chief complaints, automated BMI calculation, blood pressure categorization, random blood glucose, diagnosis with ICD coding, treatment directives, and doctor notes.
4. **Pakistan-Standard Prescription Builder:** Multi-drug prescription generation linked to consultation notes, with dosage, frequency (OD, BD, TDS, SOS), duration, food instructions, and one-click printable letterhead with QR code.
5. **Batch-Wise Pharmacy & Medical Store Inventory:** Detailed tracking per medicine batch with individual expiry dates, purchase/sale prices, minimum stock thresholds, expiring-soon alerts (90 days), expired drug lockouts, and manual stock adjustment audit reasons.
6. **Pharmacy POS & Instant Receipt Generation:** Live counter sales with barcode/search lookup, batch-level stock deductions, customer linking or walk-in sales, discounts, and print-ready thermal/A4 pharmacy receipts (`PH-2026-000001`).
7. **Hospital Billing & Itemized Invoicing:** Consultation fees, normal delivery packages, C-section packages, laboratory diagnostics, ultrasound scans, room charges, partial payments, balance tracking, and official invoices (`INV-2026-000001`).
8. **Operational Expense Management:** Hospital utility tracking (LESCO electricity, generator diesel fuel, medical oxygen cylinder refills, cleaning consumables, staff salaries) with voucher reference numbers.
9. **Role-Based Access Control (RBAC):** 5 distinct access levels (Super Admin, Doctor, Receptionist, Pharmacist, Accountant) with server-side authorization enforcement.
10. **Zero Internet Dependency:** All styling, scripts, fonts, and database interactions run 100% locally on the hospital computer.
11. **One-Click Backup & Database Restore:** Direct SQL database export (`yasmeen_hospital.sql`), JSON backup export, and restoration engine.

---

## 🛠️ Technology Stack

* **Backend:** PHP 8.0+ with PDO (Prepared Statements, Transactions, BCrypt Hashing)
* **Database:** MariaDB 10.4+ / MySQL 8.0+ (InnoDB, Foreign Keys, UTF8mb4)
* **Frontend:** Responsive UI, Bootstrap 5 / Tailwind, Lucide Icons, Print Media CSS
* **Runtime:** XAMPP for Windows (`C:\xampp\htdocs\yasmeen-hospital\`)

---

## 🚀 Quick XAMPP Setup Guide (Windows)

1. **Install XAMPP** with PHP 8.1+ and MySQL/MariaDB from [apachefriends.org](https://www.apachefriends.org/).
2. **Start Apache & MySQL** in the XAMPP Control Panel.
3. **Copy the project folder** `yasmeen-hospital` to:
   ```text
   C:\xampp\htdocs\yasmeen-hospital\
   ```
4. **Open phpMyAdmin:** Navigate to `http://localhost/phpmyadmin/` in your browser.
5. **Create Database:** Create a new database named `yasmeen_hospital` with collation `utf8mb4_unicode_ci`.
6. **Import Schema & Seed Data:**
   * Go to **Import** tab.
   * Choose `/database/yasmeen_hospital.sql` and click **Import**.
   * Optionally import `/database/seed.sql` for pre-loaded realistic Pakistani hospital demo records.
7. **Access the Application:** Open your web browser and navigate to:
   ```text
   http://localhost/yasmeen-hospital/
   ```

---

## 🔐 Default Login Credentials

| Role | Username | Default Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin` | `Admin@123` | Full unrestricted access to all modules, settings & users |
| **Doctor (Gynecologist)** | `dr.yasmeen` | `Admin@123` | Patients, Consultations, Prescriptions, Appointments |
| **Doctor (Physician/Pediatrics)** | `dr.tariq` | `Admin@123` | General OPD, Prescriptions, Patient History |
| **Receptionist** | `reception` | `Admin@123` | Patient Registration, Appointments, Invoices & Cash Intake |
| **Pharmacist** | `pharmacy` | `Admin@123` | Medicine Inventory, Batches, Stock In, POS Sales Counter |
| **Accountant** | `accounts` | `Admin@123` | Billing Reconciliation, Hospital Expenses, Financial Reports |

> ⚠️ **Security Warning:** Change default passwords immediately after initial deployment using the **Users & Permissions** or **Settings** module.

---

## 📁 Project Directory Structure

```text
yasmeen-hospital/
│
├── app/
│   ├── config/
│   │   ├── config.php          # Application environment settings & hospital constants
│   │   └── database.php        # PDO Database connection singleton
│   ├── controllers/            # MVC Controller handlers (Auth, Patients, Pharmacy, Billing, etc.)
│   ├── models/                 # Database Entity models (Patient, Medicine, Invoice, Consultation)
│   ├── helpers/
│   │   ├── auth.php            # Session security & RBAC permission helpers
│   │   └── helpers.php         # Formatting, EDD calculation & currency helpers
│   └── middleware/
│
├── public/
│   ├── assets/
│   │   ├── css/                # Local stylesheets (Bootstrap / Custom CSS)
│   │   ├── js/                 # Local scripts (No external CDNs required)
│   │   └── images/             # Hospital logos and icons
│   └── index.php               # Application entry point & router
│
├── views/                      # Presentation layer templates
│   ├── auth/login.php          # Secure authentication view
│   ├── layout/                 # Header, sidebar, footer & modal layouts
│   ├── dashboard/              # Analytics KPI dashboard
│   ├── patients/               # Patient records, registration & profile views
│   ├── appointments/           # Appointment scheduling & token queue
│   ├── consultations/          # OPD & Maternity consultation forms
│   ├── prescriptions/          # Prescription composer & printable sheets
│   ├── pharmacy/               # Medicine catalog, batch manager & POS register
│   ├── billing/                # Invoice generation, payments & receipts
│   ├── expenses/               # Operational hospital expenditure log
│   ├── reports/                # Clinical & financial report generators
│   ├── users/                  # User accounts & role management
│   ├── settings/               # Hospital settings configuration
│   └── backups/                # Database backup & restore console
│
├── database/
│   ├── yasmeen_hospital.sql    # Complete MariaDB/MySQL table schema with constraints
│   └── seed.sql                # Pakistani medical center seed & demo data
│
├── storage/
│   ├── backups/                # Local database dumps
│   └── logs/                   # System error & audit logs
│
├── docs/                       # Comprehensive documentation guides
│   ├── SETUP_GUIDE.md          # Step-by-step XAMPP installation guide
│   ├── HOSPITAL_LAPTOP_SETUP.md# Developer to hospital laptop migration guide
│   ├── USER_GUIDE.md           # Non-technical staff user manual
│   ├── ADMIN_GUIDE.md          # Administrator configuration & security guide
│   ├── DATABASE_GUIDE.md       # Relational database schema reference
│   ├── BACKUP_RESTORE.md       # Backup, export and recovery protocol
│   ├── TROUBLESHOOTING.md      # Common troubleshooting resolutions
│   └── TESTING_CHECKLIST.md    # Quality assurance test cases
│
├── .env.example
├── .gitignore
└── README.md
```

---

## 📄 Complete Documentation Links

* [**XAMPP Setup Guide**](docs/SETUP_GUIDE.md): Visual walkthrough for non-technical users.
* [**Hospital Laptop Setup Guide**](docs/HOSPITAL_LAPTOP_SETUP.md): Deployment checklist from developer laptop to hospital laptop.
* [**Staff User Guide**](docs/USER_GUIDE.md): Guide for receptionists, doctors, pharmacists, and cashiers.
* [**Admin Guide**](docs/ADMIN_GUIDE.md): Role configuration, audit logs, and settings.
* [**Database Architecture Guide**](docs/DATABASE_GUIDE.md): Tables, relationships, and data dictionary.
* [**Backup & Disaster Recovery**](docs/BACKUP_RESTORE.md): Daily backup SOPs.
* [**Troubleshooting Manual**](docs/TROUBLESHOOTING.md): Quick fixes for port conflicts and database errors.
* [**Testing Checklist**](docs/TESTING_CHECKLIST.md): Verification test matrix.

---

## 🔒 Data Privacy & Compliance Notice

* All patient data is confidential and stored locally on the hospital hardware.
* Regular daily backups must be kept on an external USB flash drive stored in a secure location.
* Keep the XAMPP web server bound to `localhost` (`127.0.0.1`) unless local area network (LAN) sharing within the hospital building is intentionally configured behind a secure firewall.
