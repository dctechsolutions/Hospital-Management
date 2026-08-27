# MariaDB / MySQL Relational Database Guide
## Yasmeen Maternity & Medical Center

---

## 1. Database Architecture
The backend database `yasmeen_hospital` is built on MariaDB 10.4+ / MySQL 8.0+ and uses the `InnoDB` storage engine with `utf8mb4_unicode_ci` character encoding for seamless Urdu script and Pakistani currency storage.

### Key Relational Tables:
1. `hospital_settings`: Single-row hospital configuration and clinic metadata.
2. `users`: System users with hashed credentials and assigned roles.
3. `doctors`: Medical practitioners with PMDC registration numbers and shift rosters.
4. `patients`: Core electronic health records with unique `mr_number` constraint.
5. `appointments`: Queue-based patient bookings with calculated tokens.
6. `consultations`: Clinical encounter notes with maternity (LMP, EDD, Gravida, Para) and vitals.
7. `prescriptions` & `prescription_items`: Multi-item electronic prescriptions.
8. `medicines`: Master pharmaceutical catalog.
9. `medicine_batches`: Batch numbers, expiry dates, purchase costs, and stock levels.
10. `suppliers`: Drug distributors and pharmaceutical vendor contacts.
11. `purchases` & `purchase_items`: Stock-in invoices from vendors.
12. `pharmacy_sales` & `pharmacy_sale_items`: POS checkout transactions.
13. `invoices` & `invoice_items`: Hospital OPD, maternity delivery, and procedure billing.
14. `expenses`: Operational expenses categorized by WAPDA, salaries, rent, and supplies.
15. `lab_orders`: Diagnostic pathology and ultrasound orders.
16. `audit_logs`: Immutable trail of creations, modifications, and deletions.

---

## 2. Views & Stored Procedures
The schema includes pre-computed views for instant reporting:
* `view_daily_financial_summary`: Real-time aggregated OPD revenue, pharmacy sales, hospital expenses, and net surplus.
* `view_expiring_medicines`: Batches expiring within 90 days.
* `view_low_stock_medicines`: Medicines needing reorder.

---

## 3. MariaDB Connection Configuration (XAMPP)

* **Host**: `localhost` (127.0.0.1)
* **Port**: `3306`
* **User**: `root`
* **Password**: `""` (Empty by default in standard XAMPP)
* **Database Name**: `yasmeen_hospital`
