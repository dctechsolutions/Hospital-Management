-- =======================================================================
-- Seed / Demo Data for Yasmeen Maternity & Medical Center
-- Location: Near Raiwind / Sundar Road, Lahore, Pakistan
-- =======================================================================

USE `yasmeen_hospital`;
SET FOREIGN_KEY_CHECKS=0;
START TRANSACTION;

-- Seed Users (Password for all accounts: Admin@123)
-- Hash: $2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi
INSERT INTO `users` (`id`, `role_id`, `username`, `email`, `password_hash`, `full_name`, `phone`, `department`, `is_active`) VALUES
(2, 2, 'dr.yasmeen', 'dryasmeen@yasmeenmedical.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Dr. Yasmeen Akhtar', '+92 300 8491234', 'Obstetrics & Gynecology', 1),
(3, 2, 'dr.tariq', 'drtariq@yasmeenmedical.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Dr. Tariq Mahmood', '+92 321 4567890', 'General Medicine & OPD', 1),
(4, 3, 'reception', 'reception@yasmeenmedical.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Farhan Ali (Chief Receptionist)', '+92 333 1234567', 'Front Desk', 1),
(5, 4, 'pharmacy', 'pharmacy@yasmeenmedical.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Sana Javed (Head Pharmacist)', '+92 302 9876543', 'In-house Pharmacy', 1),
(6, 5, 'accounts', 'accounts@yasmeenmedical.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Bilal Khan (Finance & Billing)', '+92 345 6789012', 'Finance', 1)
ON DUPLICATE KEY UPDATE `full_name` = VALUES(`full_name`);

-- Seed Doctors
INSERT INTO `doctors` (`id`, `user_id`, `full_name`, `specialization`, `qualification`, `pmdc_number`, `phone`, `email`, `department`, `consultation_fee`, `available_days`, `timing`, `is_active`) VALUES
(1, 2, 'Dr. Yasmeen Akhtar', 'Consultant Obstetrician & Gynecologist', 'MBBS, FCPS (Obs & Gynae), Fellowship in Laparoscopy', '48219-P', '+92 300 8491234', 'dryasmeen@yasmeenmedical.com', 'Obstetrics & Gynecology', 1500.00, 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday', '10:00 AM - 03:00 PM & 06:00 PM - 09:00 PM', 1),
(2, 3, 'Dr. Tariq Mahmood', 'Consultant Physician & Pediatrician', 'MBBS, MCPS (Family Medicine), DCH (Pediatrics)', '39104-P', '+92 321 4567890', 'drtariq@yasmeenmedical.com', 'General Medicine & OPD', 1000.00, 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday', '09:00 AM - 02:00 PM & 05:00 PM - 08:00 PM', 1)
ON DUPLICATE KEY UPDATE `full_name` = VALUES(`full_name`);

-- Seed Patients
INSERT INTO `patients` (`id`, `mr_number`, `full_name`, `guardian_name`, `guardian_relation`, `gender`, `date_of_birth`, `age`, `cnic`, `phone`, `alternate_phone`, `address`, `city`, `emergency_contact_name`, `emergency_contact_phone`, `blood_group`, `allergies`, `chronic_conditions`, `medical_notes`, `is_maternity_patient`, `registration_date`, `status`) VALUES
(1, 'YMMC-000001', 'Zainab Bibi', 'Muhammad Arshad', 'Husband', 'Female', '1998-04-12', 28, '35201-8472910-2', '0301-4829104', '0322-9182736', 'House # 14, St 2, Sundar Village, Raiwind Road', 'Lahore', 'Muhammad Arshad (Husband)', '0301-4829104', 'B+', 'Penicillin allergy (skin rash)', 'Mild Gestational Hypertension', 'Primigravida, 32 weeks ANC checkups ongoing. Fetal movements good.', 1, '2026-02-10', 'active'),
(2, 'YMMC-000002', 'Maryam Fatima', 'Hamza Rafique', 'Husband', 'Female', '1995-11-20', 30, '35202-1928374-4', '0321-7654321', '', 'Flat 4B, Eden Park Housing Scheme, Raiwind Road', 'Lahore', 'Hamza Rafique (Husband)', '0321-7654321', 'O+', 'None reported', 'History of previous Lower Segment C-Section in 2023', 'G2P1, 24 weeks gestation. Regular antenatal monitoring recommended.', 1, '2026-03-01', 'active'),
(3, 'YMMC-000003', 'Muhammad Usman', 'Bashir Ahmed', 'Father', 'Male', '1982-06-15', 44, '35201-5629183-1', '0300-9871234', '0345-1239876', 'Near Railway Station, Main Bazaar Raiwind City', 'Lahore', 'Bashir Ahmed (Father)', '0345-1239876', 'A+', 'None', 'Type 2 Diabetes Mellitus, Essential Hypertension', 'On Metformin 500mg and Amlodipine 5mg. Regular fasting blood sugar monitoring.', 0, '2026-04-15', 'active'),
(4, 'YMMC-000004', 'Ayesha Siddiqua', 'Usman Ghani', 'Husband', 'Female', '2001-08-09', 25, '35202-9812734-6', '0334-5678901', '', 'Mohalla Sheikhan, Manga Mandi, Multan Road', 'Lahore', 'Usman Ghani (Husband)', '0334-5678901', 'AB+', 'Sulfa drugs', 'Iron deficiency anemia (Hb 9.2 g/dL)', 'G1P0, 18 weeks. Started on oral Iron and Folic acid supplements.', 1, '2026-06-20', 'active'),
(5, 'YMMC-000005', 'Baby Ayaan (Infant)', 'Muhammad Rizwan', 'Father', 'Male', '2026-05-10', 0, '', '0312-3456789', '', 'Sector C, Bahria Orchard, Raiwind Road', 'Lahore', 'Muhammad Rizwan', '0312-3456789', 'O+', 'None', 'None', 'Vaccinated up to 3 months. Came for routine growth check and colic pain.', 0, '2026-07-05', 'active')
ON DUPLICATE KEY UPDATE `full_name` = VALUES(`full_name`);

-- Seed Suppliers
INSERT INTO `suppliers` (`id`, `name`, `company_name`, `phone`, `email`, `address`, `city`, `ntn_number`, `contact_person`, `notes`, `is_active`) VALUES
(1, 'Lahore Pharma Distributors', 'LPD Pharma Pvt Ltd', '042-37210984', 'sales@lpdpharma.com', 'Medicine Market, Circular Road, Lahore', 'Lahore', '1982734-9', 'Mian Tariq (Distributor Head)', 'Authorized distributor for GSK, Getz Pharma, Abbott, Searle', 1),
(2, 'Sundar Medical Supplies & Surgicals', 'Sundar Surgico', '0300-4123890', 'info@sundarsurgico.pk', 'Sundar Industrial Estate Road, Raiwind, Lahore', 'Lahore', '2819203-1', 'Rana Zulfiqar', 'Supplier for IV cannulas, syringes, IV drip sets, cotton, obstetric disposables', 1)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- Seed Medicines
INSERT INTO `medicines` (`id`, `code`, `name`, `generic_name`, `brand_name`, `category`, `dosage_form`, `strength`, `manufacturer`, `storage_location`, `min_stock_level`, `unit`, `description`, `requires_prescription`) VALUES
(1, 'MED-001', 'Panadol 500mg Tablets', 'Paracetamol', 'Panadol', 'Analgesics & Antipyretics', 'Tablet', '500mg', 'GSK Pakistan', 'Rack A-01', 50, 'Tablets', 'First-line antipyretic and analgesic safe in pregnancy', 0),
(2, 'MED-002', 'Augmentin 625mg Tablets', 'Co-Amoxiclav (Amoxicillin + Clavulanic Acid)', 'Augmentin', 'Antibiotics', 'Tablet', '625mg', 'GSK Pakistan', 'Rack A-03', 20, 'Tablets', 'Broad-spectrum antibiotic for respiratory, ENT, UTI, and postpartum infections', 1),
(3, 'MED-003', 'Cefspan 400mg Capsules', 'Cefixime', 'Cefspan', 'Antibiotics', 'Capsule', '400mg', 'Sami Pharmaceuticals', 'Rack A-04', 15, 'Capsules', 'Third-generation cephalosporin for severe urinary tract & systemic infections', 1),
(4, 'MED-004', 'Gravinate Tablets 50mg', 'Dimenhydrinate', 'Gravinate', 'Gynecology & Obstetrics', 'Tablet', '50mg', 'Searle Company Limited', 'Rack B-01', 25, 'Tablets', 'Anti-emetic for hyperemesis gravidarum and pregnancy morning sickness', 0),
(5, 'MED-005', 'Folvite / Folic Acid 5mg Tablets', 'Folic Acid', 'Folvite', 'Vitamins & Supplements', 'Tablet', '5mg', 'Wyeth / Pfizer', 'Rack B-02', 50, 'Tablets', 'Essential neural tube defect prevention supplement during pregnancy', 0),
(6, 'MED-006', 'Caltrate-D Plus Tablets', 'Calcium Carbonate + Vitamin D3 + Minerals', 'Caltrate-D', 'Vitamins & Supplements', 'Tablet', '600mg / 400IU', 'GSK Consumer Healthcare', 'Rack B-03', 30, 'Tablets', 'Maternal calcium & bone density maintenance during antenatal and lactation', 0),
(7, 'MED-007', 'Syntocinon (Oxytocin) 5 IU Injection', 'Oxytocin', 'Syntocinon', 'Gynecology & Obstetrics', 'Injection / Ampoule', '5 IU / 1ml', 'Novartis / Sandoz', 'Refrigerator (2°C - 8°C)', 20, 'Vials', 'Induction of labor and postpartum hemorrhage (PPH) active management', 1),
(8, 'MED-008', 'Glucophage 500mg Tablets', 'Metformin Hydrochloride', 'Glucophage', 'Gastrointestinal', 'Tablet', '500mg', 'Merck Serono', 'Rack C-01', 30, 'Tablets', 'Type 2 Diabetes Mellitus & Polycystic Ovarian Syndrome (PCOS) management', 1),
(9, 'MED-009', 'Norvasc 5mg Tablets', 'Amlodipine Besylate', 'Norvasc', 'Cardiovascular', 'Tablet', '5mg', 'Pfizer Pakistan', 'Rack C-02', 25, 'Tablets', 'Antihypertensive calcium channel blocker for chronic hypertension', 1),
(10, 'MED-010', 'Ponstan Forte 500mg Tablets', 'Mefenamic Acid', 'Ponstan', 'Analgesics & Antipyretics', 'Tablet', '500mg', 'Pfizer Pakistan', 'Rack A-02', 30, 'Tablets', 'Postoperative and post-delivery pain relief, dysmenorrhea management', 1),
(11, 'MED-011', 'Normal Saline 0.9% IV Infusion 1000ml', 'Sodium Chloride 0.9% w/v', 'Normal Saline (Otsuka)', 'IV Fluids & Injections', 'IV Infusion', '1000ml', 'Otsuka Pakistan Ltd', 'IV Storage Shelf D', 20, 'Bottles', 'Isotonic IV fluid for rehydration, intrapartum & surgical maintenance', 1),
(12, 'MED-012', 'Risek 20mg Capsules', 'Omeprazole', 'Risek', 'Gastrointestinal', 'Capsule', '20mg', 'Getz Pharma', 'Rack B-04', 25, 'Capsules', 'Proton pump inhibitor for GERD, gastric acidity, and ulcer prophylaxis', 0)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- Seed Medicine Batches
INSERT INTO `medicine_batches` (`id`, `medicine_id`, `supplier_id`, `batch_number`, `expiry_date`, `purchase_price`, `sale_price`, `quantity`, `received_quantity`, `received_date`, `status`) VALUES
(101, 1, 1, 'PND-2025-084', '2027-06-30', 2.10, 3.00, 200, 300, '2025-11-10', 'active'),
(102, 1, 1, 'PND-2026-019', '2028-02-28', 2.20, 3.00, 180, 200, '2026-02-15', 'active'),
(103, 2, 1, 'AUG-2025-412', '2027-04-15', 28.50, 35.00, 85, 120, '2026-01-12', 'active'),
(104, 3, 1, 'CFS-2025-110', '2027-08-30', 52.00, 65.00, 45, 60, '2026-02-01', 'active'),
(105, 4, 1, 'GRV-2025-901', '2027-11-20', 6.50, 9.00, 110, 150, '2026-03-05', 'active'),
(106, 5, 1, 'FOL-2026-004', '2028-01-31', 1.20, 2.00, 420, 500, '2026-04-10', 'active'),
(107, 6, 1, 'CLT-2025-334', '2027-09-15', 12.00, 16.00, 140, 200, '2026-01-18', 'active'),
(108, 7, 1, 'OXY-2026-077', '2027-03-31', 45.00, 60.00, 35, 50, '2026-05-01', 'active'),
(109, 8, 1, 'GLU-2025-612', '2027-10-31', 4.80, 7.00, 190, 250, '2026-02-20', 'active'),
(110, 9, 1, 'NRV-2025-221', '2027-05-30', 11.50, 15.00, 95, 120, '2026-01-25', 'active'),
(111, 10, 1, 'PNS-2025-099', '2026-10-31', 7.20, 10.00, 12, 100, '2025-10-15', 'expiring_soon'),
(112, 11, 2, 'NS-2025-881', '2028-06-30', 85.00, 110.00, 65, 100, '2026-03-01', 'active'),
(113, 12, 1, 'RSK-2026-042', '2027-12-31', 16.00, 22.00, 160, 200, '2026-04-05', 'active')
ON DUPLICATE KEY UPDATE `quantity` = VALUES(`quantity`);

-- Seed Appointments
INSERT INTO `appointments` (`id`, `patient_id`, `doctor_id`, `appointment_date`, `appointment_time`, `appointment_type`, `reason`, `status`, `notes`, `token_number`) VALUES
(1, 1, 1, '2026-08-24', '10:30:00', 'Antenatal Checkup (ANC)', '32 Weeks routine obstetric ultrasound review & BP evaluation', 'Confirmed', 'Patient advised to bring previous scan report', 1),
(2, 2, 1, '2026-08-24', '11:15:00', 'Antenatal Checkup (ANC)', '2nd Trimester routine follow-up and anomaly scan discussion', 'Scheduled', 'Check blood sugar & Hb', 2),
(3, 3, 2, '2026-08-24', '11:45:00', 'Routine Consultation', 'Blood sugar checkup & recurring headache complaint', 'Scheduled', 'Check fasting glucose logs', 3)
ON DUPLICATE KEY UPDATE `reason` = VALUES(`reason`);

-- Seed Consultations
INSERT INTO `consultations` (`id`, `patient_id`, `doctor_id`, `appointment_id`, `visit_date`, `chief_complaint`, `symptoms`, `bp_systolic`, `bp_diastolic`, `pulse_rate`, `temperature`, `weight_kg`, `height_cm`, `bmi`, `sp_o2`, `blood_sugar_random`, `is_pregnant`, `gravida`, `para`, `abortions`, `living_children`, `lmp`, `edd`, `gestational_age_weeks`, `fundal_height_cm`, `fetal_heart_rate`, `fetal_presentation`, `ultrasound_findings`, `diagnosis`, `icd_code`, `clinical_findings`, `treatment_plan`, `doctor_notes`, `follow_up_date`) VALUES
(1, 1, 1, 1, '2026-08-24', 'Mild lower back ache and lower limb swelling in evening', 'Swelling in feet after standing, mild pelvic pressure, normal fetal kicks > 10 per 12 hours', 125, 82, 80, 98.4, 68.00, 160.00, 26.56, 99, 110, 1, 1, 0, 0, 0, '2026-01-10', '2026-10-17', 32.0, 32, 142, 'Cephalic', 'Single live intrauterine fetus in cephalic presentation, adequate liquor (AFI 13cm), placenta fundoposterior Grade II maturity.', 'Primigravida at 32 Weeks Gestation with Mild Dependent Edema', 'O26.8', 'No proteinuria on dipstick. Reflexes normal. Fetal heart sounds regular 142 bpm.', '1. Leg elevation while resting.\n2. Continue daily iron & calcium.\n3. Adequate water intake (2.5L/day).\n4. Repeat ultrasound at 36 weeks.', 'Reassured patient regarding normal physiologic swelling. Return if severe headache or epigastric pain occurs.', '2026-09-07')
ON DUPLICATE KEY UPDATE `diagnosis` = VALUES(`diagnosis`);

-- Seed Prescriptions
INSERT INTO `prescriptions` (`id`, `prescription_number`, `patient_id`, `doctor_id`, `consultation_id`, `prescription_date`, `diagnosis`, `general_advice`, `dietary_restrictions`, `follow_up_date`, `is_dispensed`) VALUES
(1, 'RX-2026-000001', 1, 1, 1, '2026-08-24', 'Antenatal Care - 32 Weeks Gestation', 'Drink 8-10 glasses of water daily. Walk 20 minutes in the morning and evening.', 'Increase fresh milk, dates, eggs, and green leafy vegetables. Limit excess table salt.', '2026-09-07', 1)
ON DUPLICATE KEY UPDATE `diagnosis` = VALUES(`diagnosis`);

INSERT INTO `prescription_items` (`id`, `prescription_id`, `medicine_id`, `medicine_name`, `dosage`, `frequency`, `duration`, `route`, `instructions`, `quantity`) VALUES
(1, 1, 5, 'Folvite / Folic Acid + Iron 5mg', '1 Tablet', 'Once daily (OD)', '30 days', 'Oral', 'After meals', 30),
(2, 1, 6, 'Caltrate-D Plus (Calcium + Vitamin D)', '1 Tablet', 'Twice daily (BD)', '30 days', 'Oral', 'After meals', 60),
(3, 1, 1, 'Panadol 500mg (Paracetamol)', '1 Tablet', 'As needed (SOS/PRN)', '5 days', 'Oral', 'After meals', 10)
ON DUPLICATE KEY UPDATE `medicine_name` = VALUES(`medicine_name`);

-- Seed Invoices & Payments
INSERT INTO `invoices` (`id`, `invoice_number`, `patient_id`, `doctor_id`, `invoice_date`, `due_date`, `subtotal`, `discount_amount`, `tax_amount`, `grand_total`, `paid_amount`, `balance_due`, `status`, `payment_method`, `notes`, `created_by`) VALUES
(1, 'INV-2026-000001', 1, 1, '2026-08-24', '2026-08-24', 4000.00, 500.00, 0.00, 3500.00, 3500.00, 0.00, 'Paid', 'Cash', 'Consultation and Ultrasound service invoice', 'Farhan Ali (Receptionist)')
ON DUPLICATE KEY UPDATE `grand_total` = VALUES(`grand_total`);

INSERT INTO `invoice_items` (`id`, `invoice_id`, `category`, `description`, `quantity`, `unit_price`, `total`) VALUES
(1, 1, 'Consultation Fee', 'Specialist ANC Consultation - Dr. Yasmeen Akhtar', 1, 1500.00, 1500.00),
(2, 1, 'Ultrasound / Radiology', '3rd Trimester Obstetric Color Doppler & Biophysical Profile Scan', 1, 2500.00, 2500.00)
ON DUPLICATE KEY UPDATE `description` = VALUES(`description`);

INSERT INTO `payments` (`id`, `invoice_id`, `payment_date`, `amount`, `payment_method`, `transaction_ref`, `received_by`, `notes`) VALUES
(1, 1, '2026-08-24 11:15:00', 3500.00, 'Cash', NULL, 'Farhan Ali (Receptionist)', 'Full payment received at front desk')
ON DUPLICATE KEY UPDATE `amount` = VALUES(`amount`);

-- Seed Pharmacy Sales
INSERT INTO `pharmacy_sales` (`id`, `invoice_number`, `patient_id`, `customer_name`, `customer_phone`, `prescription_id`, `sale_date`, `subtotal`, `discount_amount`, `tax_amount`, `grand_total`, `amount_paid`, `change_amount`, `payment_method`, `sold_by`, `notes`) VALUES
(1, 'PH-2026-000001', 1, 'Zainab Bibi', '0301-4829104', 1, '2026-08-24 11:00:00', 1050.00, 50.00, 0.00, 1000.00, 1000.00, 0.00, 'Cash', 'Sana Javed (Pharmacist)', 'Prescription RX-2026-000001 fully dispensed')
ON DUPLICATE KEY UPDATE `grand_total` = VALUES(`grand_total`);

INSERT INTO `pharmacy_sale_items` (`id`, `pharmacy_sale_id`, `medicine_id`, `batch_id`, `unit_price`, `quantity`, `total`) VALUES
(1, 1, 5, 106, 2.00, 30, 60.00),
(2, 1, 6, 107, 16.00, 60, 960.00),
(3, 1, 1, 101, 3.00, 10, 30.00)
ON DUPLICATE KEY UPDATE `quantity` = VALUES(`quantity`);

-- Seed Expenses
INSERT INTO `expenses` (`id`, `expense_number`, `category`, `description`, `amount`, `expense_date`, `payment_method`, `paid_to`, `added_by`, `voucher_number`, `notes`) VALUES
(1, 'EXP-2026-000001', 'Electricity / WAPDA', 'LESCO Commercial Electricity Bill for Hospital Building (July 2026)', 68500.00, '2026-08-05', 'Bank Transfer', 'LESCO WAPDA', 'Bilal Khan (Accountant)', 'V-2026-0801', 'Paid via HBL corporate portal'),
(2, 'EXP-2026-000002', 'Oxygen Cylinders', 'Refill of 4x 240 cu.ft Medical Grade Oxygen Cylinders for Labor Room & OT', 14000.00, '2026-08-12', 'Cash', 'Pakistan Oxygen Gas Services, Raiwind', 'Bilal Khan (Accountant)', 'V-2026-0802', 'Delivered to OT storage with test certificates'),
(3, 'EXP-2026-000003', 'Generator Fuel / Diesel', '150 Liters Diesel for 50kVA Standby Generator backup power', 42000.00, '2026-08-18', 'Cash', 'PSO Petrol Pump, Sundar Bypass', 'Farhan Ali (Receptionist)', 'V-2026-0803', 'Tank topped up for deliveries')
ON DUPLICATE KEY UPDATE `amount` = VALUES(`amount`);

SET FOREIGN_KEY_CHECKS=1;
COMMIT;
