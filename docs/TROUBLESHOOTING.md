# Troubleshooting & Common Issues Guide
## Yasmeen Maternity & Medical Center

---

## 1. Browser & Display Issues

### Issue: The system shows blank white screen or does not load.
* **Solution**:
  1. Ensure XAMPP or local node server is running.
  2. Clear browser cache (`Ctrl + F5` on Windows).
  3. Try opening in Google Chrome or Microsoft Edge.

### Issue: Urdu text looks broken or unaligned.
* **Solution**:
  1. Ensure the top navigation bar language toggle is set to **اردو**.
  2. The system embeds native standard system Urdu fonts (`Noto Nastaliq Urdu`, `Jameel Noori Nastaleeq`, `Segoe UI`) offline.

---

## 2. Printing Issues

### Issue: The print preview cuts off the right side of the paper or includes URL headers/footers.
* **Solution**:
  1. In the Chrome/Edge print dialog, click **More settings**.
  2. Uncheck **"Headers and footers"**.
  3. Check **"Background graphics"**.
  4. Ensure Paper Size is set to **A4** (for prescriptions/invoices) or **80mm Roll** (for thermal POS receipts).

---

## 3. Database & XAMPP Issues

### Issue: MySQL service in XAMPP does not start (Port 3306 in use).
* **Solution**:
  1. Open XAMPP Control Panel as Administrator.
  2. Check if another MySQL/MariaDB service or Skype is running.
  3. If necessary, change MySQL port to 3307 in `my.ini` and update connection parameters.
