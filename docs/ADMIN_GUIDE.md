# Administrator & System Management Guide
## Yasmeen Maternity & Medical Center

---

## 1. System Roles & Access Control (RBAC)

The system enforces strict Role-Based Access Control:

| Role | Permissions & Access Scope |
| :--- | :--- |
| **Super Admin** | Unrestricted access: Settings, Database Export, User Management, Financial Audits, Stock Corrections, Full CRUD on all modules. |
| **Doctor** | Access to Patients (EHR), Appointments, OPD/Maternity Consultations, Prescriptions, Lab Investigations, and clinical reports. |
| **Receptionist** | Front-desk patient intake, appointment scheduling, token generation, and OPD fee invoicing. |
| **Pharmacist** | Pharmacy POS counter sales, medicine catalog, batch stock-in, stock adjustments, purchase invoices, and supplier management. |
| **Accountant** | Invoices, payments, expense vouchers, revenue reports, and financial statements. |

---

## 2. Hospital Settings Customization

To modify clinic information, letterheads, and default charges:
1. Log in as **Super Admin**.
2. Click **Settings (سیٹنگز)** in the sidebar.
3. Configure:
   * **Hospital Name & Subtitle**: `Yasmeen Maternity and Medical Center`
   * **Location & Address**: `Near Raiwind / Sundar Road, Lahore, Pakistan`
   * **Contact Numbers**: Landline, Reception Mobile, Emergency Helpline.
   * **Doctor Credentials**: Dr. Yasmeen Akhtar (MBBS, FCPS / PMDC Reg #).
   * **Default OPD Consultation Fee**: e.g., ₨ 1,000.
   * **Invoice & Prescription Number Prefixes**: `YMMC-`, `RX-`, `POS-`, `INV-`, `LAB-`.

---

## 3. Stock Level & Expiry Alerts

The system constantly audits the medicine catalog:
* **Low Stock Alert**: Triggered when a medicine's cumulative non-expired batch stock falls below `minStockLevel` (default: 15 units).
* **Expiring Soon Alert**: Triggered when any active batch's expiration date is within **90 days** of current system date.
* **Expired Batches**: Automatically highlighted in red and blocked from counter dispensing at POS.
