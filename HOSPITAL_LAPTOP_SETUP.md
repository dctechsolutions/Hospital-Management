# Hospital Laptop Transfer & Setup Guide
## Yasmeen Maternity & Medical Center

---

## 1. Preparing the Hospital Windows Laptop

### Checklist:
* Windows 10 or Windows 11 (64-bit)
* Dedicated Hospital USB Flash Drive (labeled **"YMMC HMS Backup"**)
* Connected Office Printer (A4 Laser Printer and/or 80mm/58mm Thermal Receipt Printer)
* **No internet connection is required.**

---

## 2. Transfer Steps (USB Method)

1. **Copy Distribution Files to USB**:
   On your development machine, copy the entire project folder or the production build to your USB flash drive.
2. **Paste on Hospital Laptop**:
   Insert the USB drive into the hospital laptop and copy the folder to `C:\Yasmeen_HMS\`.
3. **Install Prerequisites on Hospital Laptop**:
   * Install **XAMPP for Windows** to `C:\xampp\`.
   * Install Google Chrome or Microsoft Edge.
4. **Desktop Shortcut Creation**:
   * Create a desktop shortcut pointing to the application launcher (`Start_Hospital_HMS.bat` or `http://localhost:3000`).
   * Rename the shortcut to: **"Yasmeen Hospital System (یاسمین ہسپتال)"**.

---

## 3. Printer Configuration

### A4 Clinical Printing (Prescriptions, Invoices, Lab Reports, Discharge Slips)
1. Open Windows **Printers & Scanners**.
2. Select your default laser printer (e.g. HP LaserJet / Canon).
3. Set default paper size to **A4**.
4. In Chrome/Edge print dialog, check **"Background graphics"** and set margins to **Default** or **Minimum**.

### Thermal Slip Printing (Pharmacy POS & Token Receipts)
1. Set default paper size to **80mm** or **58mm** Roll.
2. Set Margins to **None**.

---

## 4. Daily Operational Routine for Staff

1. **Morning Startup**:
   * Turn on Laptop.
   * Open XAMPP Control Panel and start MySQL & Apache (or run `Start_Hospital_HMS.bat`).
   * Double-click the desktop shortcut.
2. **Evening Backup Procedure**:
   * Before shutting down the clinic, navigate to **Backup & Restore (بیک اپ)**.
   * Click **"Download JSON Backup"**.
   * Copy the downloaded `.json` file to the hospital USB drive.
