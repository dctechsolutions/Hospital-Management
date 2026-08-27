# Offline Backup & Disaster Recovery Guide
## Yasmeen Maternity & Medical Center

---

## 1. Daily Backup Strategy (Zero Internet Required)

To guarantee zero data loss, the hospital should follow the **"3-2-1 Local Rule"**:
1. **Live State**: The primary database running on the clinic laptop.
2. **Local Daily File**: A downloaded JSON backup stored in `C:\Yasmeen_HMS\Backups\`.
3. **External USB Flash Drive**: A copy of the daily JSON/SQL backup copied to the physical hospital USB stick.

---

## 2. Performing a Backup

1. In the system, navigate to **Backup & Restore (بیک اپ)**.
2. Choose your preferred export:
   * **JSON Backup (.json)**: Recommended for fast browser-level restore.
   * **MariaDB SQL Dump (.sql)**: Recommended for archiving directly into XAMPP MySQL.
3. Save the file. Filename format: `yasmeen_hospital_backup_YYYY-MM-DD.json`.
4. Copy this file into your USB drive.

---

## 3. Restoring on a New or Formatted Laptop

1. Install XAMPP and the Yasmeen HMS package on the new laptop.
2. Open the system and log in as **Super Admin**.
3. Navigate to **Backup & Restore**.
4. Click **Select & Upload JSON Backup File**.
5. Select your `.json` file from the USB drive.
6. The system verifies checksums and restores all patients, consultations, medicines, batches, and invoices instantly.
