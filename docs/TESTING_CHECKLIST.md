# Comprehensive Verification & Testing Checklist
## Yasmeen Maternity & Medical Center

---

## 1. Core Verification Tests

| # | Test Area | Test Description | Expected Result | Status |
| :- | :--- | :--- | :--- | :--- |
| 1 | **Language Switcher** | Toggle between English and اردو in Navbar | Whole UI switches RTL layout and displays translated text |  PASS |
| 2 | **Patient Intake** | Create new patient with guardian name, phone, age, maternity flag | Assigned unique MR number (e.g. YMMC-000001) |  PASS |
| 3 | **Appointment & Token** | Book appointment for Dr. Yasmeen | Token number generated and scheduled in queue |  PASS |
| 4 | **Consultation EHR** | Record BP, pulse, temp, LMP, EDD, and clinical notes | Saved under patient profile; linked to prescription |  PASS |
| 5 | **Prescription Print** | Add medicines, dosage, instructions, and click Print | Clean A4 printable sheet with letterhead and PMDC signature |  PASS |
| 6 | **Pharmacy POS** | Add medicine from active batch, enter payment, checkout | Batch stock deducted, prints 80mm thermal/A4 receipt |  PASS |
| 7 | **Stock Purchase (PO)** | Receive new batch from distributor with expiry and purchase price | Batch added to catalog, available for sale |  PASS |
| 8 | **Expiry Alert** | View medicines expiring within 90 days | Highlighted with warning tag; expired items blocked from sale |  PASS |
| 9 | **Hospital Billing** | Create invoice for OPD, Normal Delivery, or Lab test | Paid status recorded, printable receipt generated |  PASS |
| 10 | **Expenses Module** | Record Electricity/Salaries expense voucher | Calculated in financial summary statement |  PASS |
| 11 | **Financial Report** | Generate Daily/Monthly Financial Statement | Accurate total revenue, expenses, and net surplus |  PASS |
| 12 | **Backup & Restore** | Download JSON and MariaDB SQL dump; restore test file | Instant data persistence without loss |  PASS |
| 13 | **Offline Independence** | Disconnect all network / WiFi and navigate system | 100% functional with zero external CDN dependencies |  PASS |
