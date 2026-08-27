export type Language = 'en' | 'ur';

export interface Translations {
  [key: string]: {
    en: string;
    ur: string;
  };
}

export const translations: Translations = {
  // Brand & Hospital
  hospitalName: {
    en: 'Yasmeen Maternity & Medical Center',
    ur: 'یاسمین میٹرنٹی اینڈ میڈیکل سینٹر'
  },
  tagline: {
    en: 'Maternity, Child Healthcare & Family Medicine',
    ur: 'زچہ و بچہ، خاندانی نگہداشت اور جنرل میڈیکل کلینک'
  },
  location: {
    en: 'Near Raiwind / Sundar Road, Lahore, Pakistan',
    ur: 'نزد رائیونڈ / سندر روڈ، لاہور، پاکستان'
  },
  offlineReady: {
    en: '100% Offline (Local XAMPP)',
    ur: '۱۰۰٪ آف لائن (لوکل سرور)'
  },

  // Main Navigation / Sidebar
  dashboard: { en: 'Dashboard', ur: 'ڈیش بورڈ' },
  patients: { en: 'Patients', ur: 'مریض' },
  appointments: { en: 'Appointments', ur: 'اپوائنٹمنٹس' },
  consultations: { en: 'Consultations', ur: 'معائنہ (OPD)' },
  prescriptions: { en: 'Prescriptions', ur: 'نسخہ جات (Rx)' },
  pharmacy: { en: 'Pharmacy', ur: 'فارمیسی' },
  medicines: { en: 'Medicines', ur: 'ادویات' },
  stock: { en: 'Medicine Stock', ur: 'اسٹاک' },
  sales: { en: 'Pharmacy Sales', ur: 'سیلز (POS)' },
  purchases: { en: 'Purchases', ur: 'خریداری (Stock In)' },
  suppliers: { en: 'Suppliers', ur: 'سپلائرز' },
  billing: { en: 'Billing', ur: 'بلنگ و فیس' },
  expenses: { en: 'Expenses', ur: 'اخراجات' },
  reports: { en: 'Reports', ur: 'رپورٹس' },
  settings: { en: 'Settings', ur: 'سیٹنگز' },
  backup: { en: 'Backup & Restore', ur: 'بیک اپ و بحالی' },
  logout: { en: 'Logout', ur: 'لاگ آؤٹ' },
  mainNavigation: { en: 'Main Navigation', ur: 'مرکزی مینو' },
  quickActions: { en: 'Quick Actions', ur: 'فوری اقدامات' },

  // Common Actions & Buttons
  newPatient: { en: 'New Patient', ur: 'نیا مریض' },
  newAppointment: { en: 'New Appointment', ur: 'نئی اپوائنٹمنٹ' },
  newConsultation: { en: 'New Consultation', ur: 'نیا معائنہ' },
  newPrescription: { en: 'New Prescription', ur: 'نیا نسخہ' },
  newSale: { en: 'New Sale', ur: 'نئی سیل' },
  addMedicine: { en: 'Add Medicine', ur: 'دوا شامل کریں' },
  newBill: { en: 'New Bill', ur: 'نیا بل' },
  addExpense: { en: 'Add Expense', ur: 'خرچہ درج کریں' },
  save: { en: 'Save', ur: 'محفوظ کریں' },
  cancel: { en: 'Cancel', ur: 'منسوخ کریں' },
  close: { en: 'Close', ur: 'بند کریں' },
  edit: { en: 'Edit', ur: 'ترمیم کریں' },
  delete: { en: 'Delete', ur: 'حذف کریں' },
  search: { en: 'Search', ur: 'تلاش کریں' },
  print: { en: 'Print', ur: 'پرنٹ کریں' },
  printPreview: { en: 'Print Preview', ur: 'پرنٹ جائزہ' },
  export: { en: 'Export', ur: 'ایکسپورٹ' },
  import: { en: 'Import', ur: 'امپورٹ' },
  filter: { en: 'Filter', ur: 'فلٹر' },
  all: { en: 'All', ur: 'تمام' },
  status: { en: 'Status', ur: 'حیثیت' },
  date: { en: 'Date', ur: 'تاریخ' },
  time: { en: 'Time', ur: 'وقت' },
  action: { en: 'Action', ur: 'عمل' },
  view: { en: 'View', ur: 'دیکھیں' },
  back: { en: 'Back', ur: 'واپس' },
  total: { en: 'Total', ur: 'کل رقم' },
  paid: { en: 'Paid', ur: 'وصول شدہ' },
  balance: { en: 'Balance', ur: 'بقایا' },
  subtotal: { en: 'Subtotal', ur: 'ذیلی رقم' },
  discount: { en: 'Discount', ur: 'رعایت' },
  grandTotal: { en: 'Grand Total', ur: 'میزان کل' },
  pkr: { en: 'PKR (₨)', ur: 'روپے (₨)' },
  notes: { en: 'Notes', ur: 'نوٹس' },
  optional: { en: 'Optional Information', ur: 'اضافی معلومات (اختیاری)' },
  moreDetails: { en: 'More Details', ur: 'مزید تفصیلات' },

  // Dashboard Cards & Stats
  todayPatients: { en: "Today's Patients", ur: 'آج کے مریض' },
  todayAppointments: { en: "Today's Appointments", ur: 'آج کی اپوائنٹمنٹس' },
  todayIncome: { en: "Today's Income", ur: 'آج کی آمدن' },
  lowStockMedicines: { en: 'Low Stock Medicines', ur: 'کم اسٹاک ادویات' },
  recentPatients: { en: 'Recent Patients', ur: 'حالیہ مریض' },
  lowStockAlerts: { en: 'Low Stock Alerts', ur: 'کم اسٹاک انتباہ' },
  totalIncome: { en: 'Total Revenue', ur: 'مجموعی آمدن' },
  totalExpenses: { en: 'Total Expenses', ur: 'کل اخراجات' },
  netSurplus: { en: 'Net Profit / Surplus', ur: 'خالص منافع / بچت' },

  // Patient Fields
  patientId: { en: 'Patient ID / MR No', ur: 'مریض نمبر (MR No)' },
  fullName: { en: 'Full Name', ur: 'پورا نام' },
  fatherHusbandName: { en: 'Father / Husband Name', ur: 'والد یا شوہر کا نام' },
  gender: { en: 'Gender', ur: 'جنس' },
  male: { en: 'Male', ur: 'مرد' },
  female: { en: 'Female', ur: 'خاتون' },
  other: { en: 'Other', ur: 'دیگر' },
  age: { en: 'Age', ur: 'عمر' },
  dob: { en: 'Date of Birth', ur: 'تاریخ پیدائش' },
  phone: { en: 'Phone Number', ur: 'فون نمبر' },
  cnic: { en: 'CNIC / B-Form', ur: 'شناختی کارڈ / ب فارم' },
  address: { en: 'Address', ur: 'پتہ' },
  city: { en: 'City', ur: 'شہر' },
  bloodGroup: { en: 'Blood Group', ur: 'بلڈ گروپ' },
  allergies: { en: 'Allergies', ur: 'الرجی' },
  emergencyContact: { en: 'Emergency Contact', ur: 'ایمرجنسی رابطہ' },
  lastVisit: { en: 'Last Visit', ur: 'آخری وزٹ' },
  registrationDate: { en: 'Registration Date', ur: 'رجسٹریشن کی تاریخ' },
  patientOverview: { en: 'Overview', ur: 'مختصر جائزہ' },
  patientVisits: { en: 'Visits & Consultations', ur: 'سابقہ وزٹ و معائنے' },
  patientPrescriptions: { en: 'Prescriptions', ur: 'نسخہ جات' },
  patientBilling: { en: 'Bills & Payments', ur: 'بل و ادائیگیاں' },
  patientLabReports: { en: 'Lab & Diagnostics', ur: 'لیب و الٹراساؤنڈ رپورٹس' },
  printPatientCard: { en: 'Print Patient Card', ur: 'مریض کارڈ پرنٹ کریں' },
  printPatientProfile: { en: 'Print Patient Profile', ur: 'مریض پروفائل پرنٹ کریں' },

  // Clinical & Maternity Fields
  chiefComplaint: { en: 'Chief Complaint', ur: 'بنیادی تکلیف / علامات' },
  vitalSigns: { en: 'Vital Signs', ur: 'وائٹلز (معائنہ علامات)' },
  bloodPressure: { en: 'Blood Pressure (BP)', ur: 'بلڈ پریشر (BP)' },
  pulse: { en: 'Pulse (Heart Rate)', ur: 'نبض کی رفتار' },
  temperature: { en: 'Temperature (°F)', ur: 'درجہ حرارت (°F)' },
  weight: { en: 'Weight (kg)', ur: 'وزن (کلو)' },
  height: { en: 'Height (cm)', ur: 'قد (سینٹی میٹر)' },
  bloodSugar: { en: 'Random Blood Sugar (RBS)', ur: 'شوگر لیول (RBS)' },
  spo2: { en: 'Oxygen (SpO2 %)', ur: 'آکسیجن (SpO2 %)' },
  diagnosis: { en: 'Diagnosis', ur: 'تشخیص (مرض)' },
  treatmentPlan: { en: 'Treatment Plan & Advice', ur: 'علاج و طبی مشورہ' },
  followUpDate: { en: 'Follow-up Date', ur: 'دوبارہ چیک اپ کی تاریخ' },
  
  // Maternity (ANC)
  maternityANC: { en: 'Antenatal Care (Maternity)', ur: 'زچہ و بچہ / اینٹی نیٹل نگہداشت' },
  isPregnant: { en: 'Pregnant Patient', ur: 'حاملہ مریض' },
  lmp: { en: 'Last Menstrual Period (LMP)', ur: 'آخری ماہواری کی تاریخ (LMP)' },
  edd: { en: 'Expected Date of Delivery (EDD)', ur: 'متوقع تاریخ پیدائش (EDD)' },
  gestationalAge: { en: 'Gestational Age (Weeks)', ur: 'حمل کے ہفتے (Gestational Age)' },
  gravida: { en: 'Gravida (Total Pregnancies)', ur: 'کل حمل (Gravida)' },
  para: { en: 'Para (Live Deliveries)', ur: 'زندہ ولادتیں (Para)' },
  abortions: { en: 'Abortions / Miscarriages', ur: 'اسقاط حمل (Abortions)' },
  livingChildren: { en: 'Living Children', ur: 'زندہ بچے' },
  fundalHeight: { en: 'Fundal Height (cm)', ur: 'فنڈل ہائٹ (cm)' },
  fetalHeartRate: { en: 'Fetal Heart Rate (bpm)', ur: 'بچے کے دل کی دھڑکن (FHR)' },
  fetalPresentation: { en: 'Fetal Presentation', ur: 'پوزیشن (Cephalic / Breech)' },
  ultrasoundNotes: { en: 'Ultrasound Scan Notes', ur: 'الٹراساؤنڈ کی رپورٹ نوٹس' },

  // Prescriptions
  medicineName: { en: 'Medicine Name', ur: 'دوا کا نام' },
  dosage: { en: 'Dosage', ur: 'مقدار (ڈوز)' },
  frequency: { en: 'Frequency', ur: 'دن میں اوقات (Frequency)' },
  duration: { en: 'Duration', ur: 'کتنے دن (Duration)' },
  instructions: { en: 'Instructions / Advice', ur: 'طریقہ استعمال و پرہیز' },
  doctorSignature: { en: 'Doctor Signature & Stamp', ur: 'ڈاکٹر کے دستخط و مہر' },
  printPrescription: { en: 'Print Prescription', ur: 'نسخہ پرنٹ کریں' },

  // Pharmacy & Stock
  genericName: { en: 'Generic Name', ur: 'فارمولا (Generic)' },
  brandName: { en: 'Brand Name', ur: 'برانڈ کا نام' },
  category: { en: 'Category', ur: 'کیٹیگری' },
  batchNumber: { en: 'Batch Number', ur: 'بیچ نمبر' },
  expiryDate: { en: 'Expiry Date', ur: 'تاریخ تنسیخ (Expiry)' },
  purchasePrice: { en: 'Purchase Price', ur: 'قیمت خرید' },
  salePrice: { en: 'Sale Price', ur: 'قیمت فروخت' },
  currentStock: { en: 'Current Stock', ur: 'موجودہ اسٹاک' },
  minStockLevel: { en: 'Reorder Level', ur: 'کم سے کم حد' },
  unit: { en: 'Unit', ur: 'پیمائش (یونٹ)' },
  storageLocation: { en: 'Storage Location (Rack)', ur: 'ریک / الماری کا پتہ' },
  stockStatus: { en: 'Stock Status', ur: 'اسٹاک کی حالت' },
  active: { en: 'In Stock', ur: 'موجود ہے' },
  expiringSoon: { en: 'Expiring Soon (<90 Days)', ur: 'جلد زائد المیعاد' },
  expired: { en: 'Expired (Do Not Sell)', ur: 'زائد المیعاد (فروخت ممنوع)' },
  depleted: { en: 'Out of Stock', ur: 'ختم ہو چکی ہے' },
  adjustStock: { en: 'Adjust Stock', ur: 'اسٹاک درست کریں' },
  adjustmentReason: { en: 'Reason for Adjustment', ur: 'اسٹاک تبدیلی کی وجہ' },

  // POS / Counter Sales
  walkInCustomer: { en: 'Walk-in Customer', ur: 'عام خریدار (Walk-in)' },
  selectPatientOptional: { en: 'Select Patient (Optional)', ur: 'مریض منتخب کریں (اختیاری)' },
  receiptNumber: { en: 'Receipt No', ur: 'رسید نمبر' },
  item: { en: 'Item', ur: 'آئٹم' },
  quantity: { en: 'Quantity', ur: 'تعداد' },
  unitPrice: { en: 'Unit Price', ur: 'فی عدد قیمت' },
  amountPaid: { en: 'Amount Received', ur: 'وصول شدہ رقم' },
  changeReturn: { en: 'Change Return', ur: 'واپسی بقایا' },
  checkoutAndPrint: { en: 'Checkout & Print Receipt', ur: 'ادائیگی و رسید پرنٹ' },
  printReceipt: { en: 'Print Receipt', ur: 'رسید پرنٹ کریں' },

  // Purchases & Suppliers
  supplierName: { en: 'Supplier / Distributor', ur: 'سپلائر / ڈسٹری بیوٹر' },
  supplierCompany: { en: 'Company Name', ur: 'کمپنی کا نام' },
  supplierInvoice: { en: 'Supplier Invoice No', ur: 'وینڈر کا بل نمبر' },
  purchaseDate: { en: 'Purchase Date', ur: 'خریداری کی تاریخ' },
  receiveStock: { en: 'Stock In (Receive)', ur: 'اسٹاک وصول کریں' },

  // Billing
  billNumber: { en: 'Bill Number', ur: 'بل نمبر' },
  billCategory: { en: 'Bill Category', ur: 'شعبہ / مد' },
  consultationFee: { en: 'Consultation Fee', ur: 'ڈاکٹر معائنہ فیس' },
  deliveryCharges: { en: 'Delivery / Maternity Package', ur: 'زچگی / ڈیلیوری پیکیج' },
  labProcedureCharges: { en: 'Lab & Diagnostic Tests', ur: 'لیب ٹیسٹ و الٹراساؤنڈ' },
  procedureCharges: { en: 'Minor Surgery / Procedure', ur: 'پروسیجر / پٹی / انجکشن' },
  bedNursingCharges: { en: 'Bed & Nursing Charges', ur: 'بیڈ و نرسنگ چارجز' },
  paymentMethod: { en: 'Payment Method', ur: 'طریقہ ادائیگی' },
  cash: { en: 'Cash', ur: 'نقد (Cash)' },
  bankTransfer: { en: 'Bank Transfer', ur: 'بینک ٹرانسفر' },
  card: { en: 'Debit / Credit Card', ur: 'کارڈ' },
  jazzcash: { en: 'JazzCash', ur: 'جاز کیش' },
  easypaisa: { en: 'EasyPaisa', ur: 'ایزی پیسہ' },
  printBill: { en: 'Print Hospital Bill', ur: 'ہسپتال بل پرنٹ کریں' },
  recordPayment: { en: 'Record Payment', ur: 'ادائیگی وصول کریں' },

  // Expenses
  expenseNumber: { en: 'Expense Voucher', ur: 'واؤچر نمبر' },
  expenseCategory: { en: 'Expense Category', ur: 'اخراجات کی مد' },
  expenseDescription: { en: 'Description / Purpose', ur: 'تفصیل / مقصد' },
  expenseAmount: { en: 'Amount (PKR)', ur: 'رقم (روپے)' },
  expenseDate: { en: 'Expense Date', ur: 'تاریخ' },
  paidTo: { en: 'Paid To (Person / Vendor)', ur: 'وصول کنندہ کا نام' },
  addedBy: { en: 'Recorded By', ur: 'اندراج کنندہ' },
  electricity: { en: 'Electricity / WAPDA', ur: 'بجلی کا بل (WAPDA)' },
  rent: { en: 'Building Rent', ur: 'عمارت کا کرایہ' },
  salaries: { en: 'Staff Salaries & Wages', ur: 'اسٹاف کی تنخواہیں' },
  medicalSupplies: { en: 'Medical Supplies & Disposables', ur: 'میڈیکل سامان و سرنجیں' },
  maintenance: { en: 'Hospital Maintenance & Repairs', ur: 'مرمت و دیکھ بھال' },
  pharmacyPurchase: { en: 'Pharmacy Stock Purchase', ur: 'ادویات کا اسٹاک بل' },
  transportFuel: { en: 'Transport / Generator Fuel', ur: 'جنریٹر ڈیزل و ٹرانسپورٹ' },
  otherExpense: { en: 'Other General Expenses', ur: 'دیگر متفرق اخراجات' },

  // Reports
  financialSummaryReport: { en: 'Financial Summary', ur: 'مالیاتی گوشوارہ (آمدن و خرچ)' },
  patientReport: { en: 'Patient Registration Report', ur: 'مریضوں کی رجسٹریشن رپورٹ' },
  appointmentReport: { en: 'Appointments Summary', ur: 'اپوائنٹمنٹس کا خلاصہ' },
  pharmacySalesReport: { en: 'Pharmacy Sales Report', ur: 'ادویات فروخت رپورٹ' },
  stockExpiryReport: { en: 'Medicine Stock & Expiry Audit', ur: 'ادویات اسٹاک و ایکسپائری رپورٹ' },
  expenseReport: { en: 'Expense Statement', ur: 'اخراجات کا گوشوارہ' },
  dateRange: { en: 'Date Range', ur: 'تاریخ کی حد' },
  today: { en: 'Today', ur: 'آج' },
  thisWeek: { en: 'This Week', ur: 'اس ہفتے' },
  thisMonth: { en: 'This Month', ur: 'اس مہینے' },
  customDateRange: { en: 'Custom Range', ur: 'مخصوص تاریخیں' },
  printReport: { en: 'Print Report', ur: 'رپورٹ پرنٹ کریں' },

  // User Roles & Authentication
  superAdmin: { en: 'Super Administrator', ur: 'سپر ایڈمنسٹریٹر' },
  doctor: { en: 'Doctor (Medical Officer)', ur: 'ڈاکٹر (طبی معالج)' },
  receptionist: { en: 'Receptionist (Front Desk)', ur: 'ریسیپشنسٹ (فرنٹ ڈیسک)' },
  pharmacist: { en: 'Pharmacist (Store Manager)', ur: 'فارماسسٹ (اسٹور منیجر)' },
  accountant: { en: 'Accountant (Cashier)', ur: 'اکاؤنٹنٹ (کیشیئر)' },
  switchRole: { en: 'Switch User Mode', ur: 'یوزر موڈ تبدیل کریں' },

  // Backup & Maintenance
  backupTitle: { en: 'Offline Backup & MariaDB Database Export', ur: 'آف لائن بیک اپ اور ڈیٹا بیس ایکسپورٹ' },
  downloadSql: { en: 'Download MySQL/MariaDB SQL Dump (.sql)', ur: 'مائی ایس کیو ایل (SQL) فائل ڈاؤن لوڈ کریں' },
  downloadJson: { en: 'Download JSON Full System Backup (.json)', ur: 'مکمل سسٹم بیک اپ (JSON) ڈاؤن لوڈ کریں' },
  restoreJson: { en: 'Restore System From JSON Backup', ur: 'سسٹم بیک اپ بحال کریں' },
  restoreWarning: { en: 'Restoring backup will replace current local database records.', ur: 'بیک اپ بحال کرنے سے موجودہ ڈیٹا تبدیل ہو جائے گا۔' },
  xamppInstructions: { en: 'XAMPP Local Deployment Instructions', ur: 'لوکل XAMPP پر چلانے کی ہدایات' },

  // Messages
  patientAddedSuccess: { en: 'Patient registered successfully.', ur: 'مریض کا اندراج کامیابی سے ہو گیا۔' },
  appointmentSaved: { en: 'Appointment saved.', ur: 'اپوائنٹمنٹ محفوظ ہو گئی۔' },
  consultationSaved: { en: 'Clinical consultation recorded.', ur: 'ڈاکٹر معائنہ کامیابی سے محفوظ ہوا۔' },
  prescriptionSaved: { en: 'Prescription generated.', ur: 'نسخہ کامیابی سے تیار ہو گیا۔' },
  medicineSaved: { en: 'Medicine recorded.', ur: 'دوا کامیابی سے محفوظ ہوئی۔' },
  stockUpdated: { en: 'Stock quantity updated.', ur: 'اسٹاک کامیابی سے اپ ڈیٹ ہوا۔' },
  saleCompleted: { en: 'Pharmacy sale completed.', ur: 'ادویات کی فروخت کامیابی سے مکمل ہوئی۔' },
  billSaved: { en: 'Hospital invoice saved.', ur: 'بل کامیابی سے محفوظ ہوا۔' },
  paymentRecorded: { en: 'Payment recorded.', ur: 'رقم کی وصولی درج کر لی گئی۔' },
  expenseRecorded: { en: 'Expense logged successfully.', ur: 'خرچہ کامیابی سے درج ہو گیا۔' },
  backupCreated: { en: 'Backup created successfully.', ur: 'بیک اپ کامیابی سے تیار ہو گیا۔' }
};

const LANGUAGE_STORAGE_KEY = 'ymmc_app_language';

class I18nService {
  private currentLanguage: Language = 'en';
  private listeners: ((lang: Language) => void)[] = [];

  constructor() {
    // Read from localStorage if available
    try {
      const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (stored === 'ur' || stored === 'en') {
        this.currentLanguage = stored;
      }
    } catch {
      this.currentLanguage = 'en';
    }
    this.applyDocumentDirection();
  }

  public getLanguage(): Language {
    return this.currentLanguage;
  }

  public isRTL(): boolean {
    return this.currentLanguage === 'ur';
  }

  public setLanguage(lang: Language): void {
    if (this.currentLanguage === lang) return;
    this.currentLanguage = lang;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    this.applyDocumentDirection();
    this.notifyListeners();
  }

  public t(key: string, defaultText?: string): string {
    const entry = translations[key];
    if (!entry) {
      return defaultText || key;
    }
    return entry[this.currentLanguage] || defaultText || key;
  }

  public subscribe(listener: (lang: Language) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.currentLanguage));
  }

  private applyDocumentDirection(): void {
    if (typeof document !== 'undefined') {
      const isRtl = this.currentLanguage === 'ur';
      document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
      document.documentElement.lang = this.currentLanguage;
      
      if (isRtl) {
        document.body.classList.add('font-urdu');
      } else {
        document.body.classList.remove('font-urdu');
      }
    }
  }
}

export const i18n = new I18nService();
