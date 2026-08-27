-- =======================================================================
-- Database Schema for Yasmeen Maternity & Medical Center
-- Location: Near Raiwind / Sundar Road, Lahore, Punjab, Pakistan
-- Designed for: XAMPP MariaDB 10.4+ / MySQL 8.0+
-- Character Set: utf8mb4 / utf8mb4_unicode_ci
-- =======================================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+05:00";

CREATE DATABASE IF NOT EXISTS `yasmeen_hospital` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `yasmeen_hospital`;

-- --------------------------------------------------------
-- Table: roles
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `roles` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `role_name` VARCHAR(50) NOT NULL UNIQUE,
  `display_name` VARCHAR(100) NOT NULL,
  `description` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: users
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `role_id` INT UNSIGNED NOT NULL,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(30) NULL,
  `department` VARCHAR(100) NULL,
  `is_active` TINYINT(1) DEFAULT 1,
  `last_login` DATETIME NULL,
  `remember_token` VARCHAR(100) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_users_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: doctors
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `doctors` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `specialization` VARCHAR(150) NOT NULL,
  `qualification` VARCHAR(200) NOT NULL,
  `pmdc_number` VARCHAR(50) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `email` VARCHAR(100) NULL,
  `department` VARCHAR(100) NOT NULL,
  `consultation_fee` DECIMAL(10,2) DEFAULT 0.00,
  `available_days` VARCHAR(255) DEFAULT 'Mon,Tue,Wed,Thu,Fri,Sat',
  `timing` VARCHAR(100) DEFAULT '10:00 AM - 02:00 PM',
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_doctors_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: patients
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `patients` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `mr_number` VARCHAR(30) NOT NULL UNIQUE,
  `full_name` VARCHAR(120) NOT NULL,
  `guardian_name` VARCHAR(120) NULL,
  `guardian_relation` ENUM('Father', 'Husband', 'Mother', 'Guardian', 'Other') DEFAULT 'Father',
  `gender` ENUM('Female', 'Male', 'Other') NOT NULL DEFAULT 'Female',
  `date_of_birth` DATE NULL,
  `age` INT UNSIGNED NOT NULL DEFAULT 0,
  `cnic` VARCHAR(25) NULL,
  `phone` VARCHAR(30) NOT NULL,
  `alternate_phone` VARCHAR(30) NULL,
  `address` VARCHAR(255) NOT NULL,
  `city` VARCHAR(100) NOT NULL DEFAULT 'Lahore',
  `emergency_contact_name` VARCHAR(120) NULL,
  `emergency_contact_phone` VARCHAR(30) NULL,
  `blood_group` ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown') DEFAULT 'Unknown',
  `allergies` TEXT NULL,
  `chronic_conditions` TEXT NULL,
  `medical_notes` TEXT NULL,
  `is_maternity_patient` TINYINT(1) DEFAULT 1,
  `registration_date` DATE NOT NULL,
  `status` ENUM('active', 'deactivated') DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_patient_mr` (`mr_number`),
  INDEX `idx_patient_name` (`full_name`),
  INDEX `idx_patient_phone` (`phone`),
  INDEX `idx_patient_cnic` (`cnic`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: appointments
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `appointments` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `patient_id` INT UNSIGNED NOT NULL,
  `doctor_id` INT UNSIGNED NOT NULL,
  `appointment_date` DATE NOT NULL,
  `appointment_time` TIME NOT NULL,
  `appointment_type` VARCHAR(100) DEFAULT 'Routine Consultation',
  `reason` VARCHAR(255) NOT NULL,
  `status` ENUM('Scheduled', 'Confirmed', 'Completed', 'Cancelled', 'No Show') DEFAULT 'Scheduled',
  `notes` TEXT NULL,
  `token_number` INT UNSIGNED NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_appointments_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_appointments_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON UPDATE CASCADE,
  INDEX `idx_appt_date` (`appointment_date`),
  INDEX `idx_appt_doctor` (`doctor_id`, `appointment_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: consultations (OPD & Maternity)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `consultations` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `patient_id` INT UNSIGNED NOT NULL,
  `doctor_id` INT UNSIGNED NOT NULL,
  `appointment_id` INT UNSIGNED NULL,
  `visit_date` DATE NOT NULL,
  `chief_complaint` TEXT NOT NULL,
  `symptoms` TEXT NULL,
  `bp_systolic` INT UNSIGNED NULL,
  `bp_diastolic` INT UNSIGNED NULL,
  `pulse_rate` INT UNSIGNED NULL,
  `temperature` DECIMAL(4,1) NULL,
  `weight_kg` DECIMAL(5,2) NULL,
  `height_cm` DECIMAL(5,2) NULL,
  `bmi` DECIMAL(4,2) NULL,
  `sp_o2` INT UNSIGNED NULL,
  `blood_sugar_random` INT UNSIGNED NULL,
  `is_pregnant` TINYINT(1) DEFAULT 0,
  `gravida` INT UNSIGNED NULL,
  `para` INT UNSIGNED NULL,
  `abortions` INT UNSIGNED NULL,
  `living_children` INT UNSIGNED NULL,
  `lmp` DATE NULL,
  `edd` DATE NULL,
  `gestational_age_weeks` DECIMAL(4,1) NULL,
  `fundal_height_cm` INT UNSIGNED NULL,
  `fetal_heart_rate` INT UNSIGNED NULL,
  `fetal_presentation` VARCHAR(50) NULL,
  `ultrasound_findings` TEXT NULL,
  `diagnosis` VARCHAR(255) NOT NULL,
  `icd_code` VARCHAR(50) NULL,
  `clinical_findings` TEXT NULL,
  `treatment_plan` TEXT NOT NULL,
  `doctor_notes` TEXT NULL,
  `follow_up_date` DATE NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_consultations_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_consultations_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_consultations_appt` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`) ON DELETE SET NULL,
  INDEX `idx_consult_patient` (`patient_id`),
  INDEX `idx_consult_date` (`visit_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: prescriptions
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `prescriptions` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `prescription_number` VARCHAR(50) NOT NULL UNIQUE,
  `patient_id` INT UNSIGNED NOT NULL,
  `doctor_id` INT UNSIGNED NOT NULL,
  `consultation_id` INT UNSIGNED NULL,
  `prescription_date` DATE NOT NULL,
  `diagnosis` VARCHAR(255) NOT NULL,
  `general_advice` TEXT NULL,
  `dietary_restrictions` TEXT NULL,
  `follow_up_date` DATE NULL,
  `is_dispensed` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_prescriptions_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_prescriptions_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_prescriptions_consult` FOREIGN KEY (`consultation_id`) REFERENCES `consultations` (`id`) ON DELETE SET NULL,
  INDEX `idx_rx_patient` (`patient_id`),
  INDEX `idx_rx_number` (`prescription_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: prescription_items
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `prescription_items` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `prescription_id` INT UNSIGNED NOT NULL,
  `medicine_id` INT UNSIGNED NULL,
  `medicine_name` VARCHAR(150) NOT NULL,
  `dosage` VARCHAR(50) NOT NULL,
  `frequency` VARCHAR(50) NOT NULL,
  `duration` VARCHAR(50) NOT NULL,
  `route` VARCHAR(50) DEFAULT 'Oral',
  `instructions` VARCHAR(150) DEFAULT 'After meals',
  `quantity` INT UNSIGNED DEFAULT 1,
  CONSTRAINT `fk_rxitems_prescription` FOREIGN KEY (`prescription_id`) REFERENCES `prescriptions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: suppliers
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `suppliers` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(120) NOT NULL,
  `company_name` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `email` VARCHAR(100) NULL,
  `address` VARCHAR(255) NOT NULL,
  `city` VARCHAR(100) DEFAULT 'Lahore',
  `ntn_number` VARCHAR(50) NULL,
  `contact_person` VARCHAR(100) NULL,
  `notes` TEXT NULL,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: medicines
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `medicines` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(150) NOT NULL,
  `generic_name` VARCHAR(150) NOT NULL,
  `brand_name` VARCHAR(100) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `dosage_form` VARCHAR(50) NOT NULL,
  `strength` VARCHAR(50) NOT NULL,
  `manufacturer` VARCHAR(120) NOT NULL,
  `storage_location` VARCHAR(100) DEFAULT 'Main Shelf',
  `min_stock_level` INT UNSIGNED DEFAULT 20,
  `unit` VARCHAR(50) DEFAULT 'Tablets',
  `description` TEXT NULL,
  `requires_prescription` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_med_name` (`name`),
  INDEX `idx_med_generic` (`generic_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: medicine_batches
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `medicine_batches` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `medicine_id` INT UNSIGNED NOT NULL,
  `supplier_id` INT UNSIGNED NULL,
  `batch_number` VARCHAR(60) NOT NULL,
  `expiry_date` DATE NOT NULL,
  `purchase_price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `sale_price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `quantity` INT NOT NULL DEFAULT 0,
  `received_quantity` INT NOT NULL DEFAULT 0,
  `received_date` DATE NOT NULL,
  `status` ENUM('active', 'expiring_soon', 'expired', 'depleted') DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_batches_medicine` FOREIGN KEY (`medicine_id`) REFERENCES `medicines` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_batches_supplier` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON DELETE SET NULL,
  INDEX `idx_batch_expiry` (`expiry_date`),
  INDEX `idx_batch_num` (`batch_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: purchases
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `purchases` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `purchase_invoice_number` VARCHAR(60) NOT NULL UNIQUE,
  `supplier_id` INT UNSIGNED NOT NULL,
  `supplier_invoice_number` VARCHAR(60) NOT NULL,
  `purchase_date` DATE NOT NULL,
  `subtotal` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `tax` DECIMAL(10,2) DEFAULT 0.00,
  `discount` DECIMAL(10,2) DEFAULT 0.00,
  `total_amount` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `paid_amount` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `payment_status` ENUM('Paid', 'Partial', 'Pending') DEFAULT 'Paid',
  `payment_method` VARCHAR(50) DEFAULT 'Cash',
  `received_by` VARCHAR(100) NOT NULL,
  `notes` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_purchases_supplier` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: pharmacy_sales
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `pharmacy_sales` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `invoice_number` VARCHAR(60) NOT NULL UNIQUE,
  `patient_id` INT UNSIGNED NULL,
  `customer_name` VARCHAR(120) NOT NULL DEFAULT 'Walk-in Customer',
  `customer_phone` VARCHAR(30) NULL,
  `prescription_id` INT UNSIGNED NULL,
  `sale_date` DATETIME NOT NULL,
  `subtotal` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `discount_amount` DECIMAL(10,2) DEFAULT 0.00,
  `tax_amount` DECIMAL(10,2) DEFAULT 0.00,
  `grand_total` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `amount_paid` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `change_amount` DECIMAL(10,2) DEFAULT 0.00,
  `payment_method` VARCHAR(50) DEFAULT 'Cash',
  `sold_by` VARCHAR(100) NOT NULL,
  `notes` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_sales_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_sales_prescription` FOREIGN KEY (`prescription_id`) REFERENCES `prescriptions` (`id`) ON DELETE SET NULL,
  INDEX `idx_sale_date` (`sale_date`),
  INDEX `idx_sale_inv` (`invoice_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: pharmacy_sale_items
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `pharmacy_sale_items` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `pharmacy_sale_id` INT UNSIGNED NOT NULL,
  `medicine_id` INT UNSIGNED NOT NULL,
  `batch_id` INT UNSIGNED NOT NULL,
  `unit_price` DECIMAL(10,2) NOT NULL,
  `quantity` INT UNSIGNED NOT NULL,
  `total` DECIMAL(12,2) NOT NULL,
  CONSTRAINT `fk_saleitems_sale` FOREIGN KEY (`pharmacy_sale_id`) REFERENCES `pharmacy_sales` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_saleitems_medicine` FOREIGN KEY (`medicine_id`) REFERENCES `medicines` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_saleitems_batch` FOREIGN KEY (`batch_id`) REFERENCES `medicine_batches` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: invoices (Hospital Billing)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `invoices` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `invoice_number` VARCHAR(60) NOT NULL UNIQUE,
  `patient_id` INT UNSIGNED NOT NULL,
  `doctor_id` INT UNSIGNED NULL,
  `invoice_date` DATE NOT NULL,
  `due_date` DATE NOT NULL,
  `subtotal` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `discount_amount` DECIMAL(10,2) DEFAULT 0.00,
  `tax_amount` DECIMAL(10,2) DEFAULT 0.00,
  `grand_total` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `paid_amount` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `balance_due` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `status` ENUM('Paid', 'Partially Paid', 'Pending') DEFAULT 'Pending',
  `payment_method` VARCHAR(50) DEFAULT 'Cash',
  `notes` TEXT NULL,
  `created_by` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_invoices_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_invoices_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON DELETE SET NULL,
  INDEX `idx_inv_number` (`invoice_number`),
  INDEX `idx_inv_patient` (`patient_id`),
  INDEX `idx_inv_date` (`invoice_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: invoice_items
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `invoice_items` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `invoice_id` INT UNSIGNED NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `description` VARCHAR(255) NOT NULL,
  `quantity` INT UNSIGNED NOT NULL DEFAULT 1,
  `unit_price` DECIMAL(10,2) NOT NULL,
  `total` DECIMAL(12,2) NOT NULL,
  CONSTRAINT `fk_invitems_invoice` FOREIGN KEY (`invoice_id`) REFERENCES `invoices` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: payments
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `payments` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `invoice_id` INT UNSIGNED NOT NULL,
  `payment_date` DATETIME NOT NULL,
  `amount` DECIMAL(12,2) NOT NULL,
  `payment_method` VARCHAR(50) NOT NULL DEFAULT 'Cash',
  `transaction_ref` VARCHAR(100) NULL,
  `received_by` VARCHAR(100) NOT NULL,
  `notes` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_payments_invoice` FOREIGN KEY (`invoice_id`) REFERENCES `invoices` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: expenses
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `expenses` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `expense_number` VARCHAR(60) NOT NULL UNIQUE,
  `category` VARCHAR(100) NOT NULL,
  `description` TEXT NOT NULL,
  `amount` DECIMAL(12,2) NOT NULL,
  `expense_date` DATE NOT NULL,
  `payment_method` VARCHAR(50) DEFAULT 'Cash',
  `paid_to` VARCHAR(120) NOT NULL,
  `added_by` VARCHAR(100) NOT NULL,
  `voucher_number` VARCHAR(50) NULL,
  `notes` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_exp_date` (`expense_date`),
  INDEX `idx_exp_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: audit_logs
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NULL,
  `user_name` VARCHAR(100) NOT NULL,
  `user_role` VARCHAR(50) NOT NULL,
  `action` VARCHAR(50) NOT NULL,
  `module` VARCHAR(50) NOT NULL,
  `description` TEXT NOT NULL,
  `ip_address` VARCHAR(50) DEFAULT '127.0.0.1',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_audit_module` (`module`),
  INDEX `idx_audit_user` (`user_id`),
  INDEX `idx_audit_date` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: settings
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `settings` (
  `setting_key` VARCHAR(100) PRIMARY KEY,
  `setting_value` TEXT NOT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================================
-- INITIAL CORE DATA / DEFAULTS
-- ========================================================

-- Insert standard roles
INSERT INTO `roles` (`id`, `role_name`, `display_name`, `description`) VALUES
(1, 'super_admin', 'Super Administrator', 'Full unrestricted administrative access to all modules and configurations'),
(2, 'doctor', 'Doctor / Consultant', 'Access to patient records, consultations, prescriptions, and medical histories'),
(3, 'receptionist', 'Receptionist / Front Desk', 'Patient intake, appointment scheduling, and primary billing'),
(4, 'pharmacist', 'Pharmacist / Medical Store', 'Pharmacy dispensing, medicine inventory, purchases, and batch tracking'),
(5, 'accountant', 'Accountant / Cashier', 'Hospital billing, payments reconciliation, expenses, and financial audits')
ON DUPLICATE KEY UPDATE `display_name` = VALUES(`display_name`);

-- Insert default admin (Password: Admin@123)
-- Hash generated via password_hash('Admin@123', PASSWORD_BCRYPT)
INSERT INTO `users` (`id`, `role_id`, `username`, `email`, `password_hash`, `full_name`, `phone`, `department`, `is_active`) VALUES
(1, 1, 'admin', 'admin@yasmeenmedical.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Dr. Yasmeen Akhtar (Medical Director)', '+92 300 8491234', 'Administration & Gynecology', 1)
ON DUPLICATE KEY UPDATE `full_name` = VALUES(`full_name`);

-- Default hospital settings
INSERT INTO `settings` (`setting_key`, `setting_value`) VALUES
('hospital_name', 'Yasmeen Maternity & Medical Center'),
('tagline', 'Excellence in Maternity, Gynecology & General Healthcare'),
('address', 'Main Raiwind Road, Near Sundar Bypass & Adda Plot'),
('location_details', 'Near Raiwind / Sundar Road, Lahore, Punjab, Pakistan'),
('city', 'Lahore'),
('phone', '+92 42 35391200'),
('emergency_phone', '+92 300 8491234'),
('email', 'info@yasmeenmedical.com'),
('currency', 'PKR'),
('currency_symbol', '₨'),
('patient_id_prefix', 'YMMC-'),
('invoice_prefix', 'INV-2026-'),
('pharmacy_prefix', 'PH-2026-'),
('prescription_prefix', 'RX-2026-'),
('low_stock_threshold', '15'),
('expiry_warning_days', '90'),
('tax_percentage', '0'),
('prescription_footer', 'Always consult your doctor before changing medication dosage. In case of emergency or severe bleeding/fever, visit the emergency ward immediately.'),
('receipt_footer', 'Thank you for choosing Yasmeen Maternity & Medical Center. Medicines sold are non-refundable once unsealed.')
ON DUPLICATE KEY UPDATE `setting_value` = VALUES(`setting_value`);

COMMIT;
