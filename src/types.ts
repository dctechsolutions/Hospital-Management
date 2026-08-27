export type UserRole = 'super_admin' | 'doctor' | 'receptionist' | 'pharmacist' | 'accountant';

export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone?: string;
  department?: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
}

export interface Doctor {
  id: number;
  userId?: number;
  fullName: string;
  specialization: string;
  qualification: string;
  pmdcNumber: string; // Pakistan Medical and Dental Council registration
  phone: string;
  email?: string;
  department: string;
  consultationFee: number;
  availableDays: string | string[];
  timing?: string;
  shiftTiming?: string;
  isActive: boolean;
}

export interface Patient {
  id: number;
  mrNumber: string; // e.g. YMMC-000001
  fullName: string;
  guardianName: string; // Father / Husband Name
  guardianRelation: 'Father' | 'Husband' | 'Mother' | 'Guardian' | 'Other';
  gender: 'Female' | 'Male' | 'Other';
  dateOfBirth?: string;
  age: number;
  cnic?: string; // Format: 35201-1234567-8
  phone: string;
  alternatePhone?: string;
  address: string;
  city: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-' | 'Unknown';
  allergies?: string;
  chronicConditions?: string;
  medicalNotes?: string;
  isMaternityPatient?: boolean;
  registrationDate: string;
  status: 'active' | 'deactivated';
}

export interface Appointment {
  id: number;
  patientId: number;
  doctorId: number;
  appointmentDate: string; // YYYY-MM-DD
  appointmentTime: string; // HH:MM
  appointmentType: 'Routine Consultation' | 'Antenatal Checkup (ANC)' | 'Postnatal Checkup (PNC)' | 'Ultrasound / Scan' | 'Follow-up' | 'Emergency';
  reason: string;
  status: 'Scheduled' | 'Confirmed' | 'Completed' | 'Cancelled' | 'No Show';
  notes?: string;
  tokenNumber: number;
  createdAt: string;
}

export interface Vitals {
  bpSystolic?: number; // mmHg e.g. 120
  bpDiastolic?: number; // mmHg e.g. 80
  pulseRate?: number; // bpm e.g. 78
  temperature?: number; // °F e.g. 98.6
  weightKg?: number; // kg e.g. 65
  heightCm?: number; // cm e.g. 162
  bmi?: number;
  spO2?: number; // % e.g. 98
  bloodSugarRandom?: number; // mg/dL
}

export interface ObstetricHistory {
  isPregnant: boolean;
  gravida?: number; // total pregnancies
  para?: number; // viable deliveries
  abortions?: number; // miscarriages/terminations
  livingChildren?: number;
  lmp?: string; // Last Menstrual Period date (YYYY-MM-DD)
  edd?: string; // Estimated Date of Delivery (computed or manual)
  gestationalAgeWeeks?: number; // e.g. 28 weeks 4 days
  fundalHeightCm?: number;
  fetalHeartRateBpm?: number;
  fetalPresentation?: 'Cephalic' | 'Breech' | 'Transverse' | 'Unstable' | 'Not Determined';
  fetalMovement?: 'Normal' | 'Reduced' | 'Excessive' | 'Not felt';
  ultrasoundFindings?: string;
  riskCategory?: 'Low Risk' | 'High Risk' | 'Moderate Risk';
  riskNotes?: string;
}

export interface Consultation {
  id: number;
  patientId: number;
  doctorId: number;
  appointmentId?: number;
  visitDate: string;
  chiefComplaint: string;
  symptoms: string;
  vitals: Vitals;
  obstetricDetails?: ObstetricHistory;
  diagnosis: string;
  icdCode?: string;
  clinicalFindings?: string;
  treatmentPlan: string;
  doctorNotes?: string;
  followUpDate?: string;
  prescriptionId?: number;
  createdAt: string;
  // Compatibility getters/fields
  bpSystolic?: number;
  bpDiastolic?: number;
  pulseRate?: number;
  temperature?: number;
  weightKg?: number;
  heightCm?: number;
  bmi?: number;
  spO2?: number;
  bloodSugarRandom?: number;
  isPregnant?: boolean;
  gestationalAgeWeeks?: number;
  edd?: string;
  lmp?: string;
  gravida?: number;
  para?: number;
  abortions?: number;
  livingChildren?: number;
  fundalHeightCm?: number;
  fetalHeartRate?: number;
  fetalPresentation?: string;
  ultrasoundFindings?: string;
}

export interface PrescriptionItem {
  id: string;
  medicineId?: number;
  medicineName: string;
  genericName?: string;
  dosage: string; // e.g. 500mg, 10ml, 1 drop
  frequency: string;
  duration: string; // e.g. 5 days, 1 month, 2 weeks
  route: string;
  instructions: string;
  quantityToDispense?: number;
}

export interface Prescription {
  id: number;
  prescriptionNumber: string; // e.g. RX-2026-000001
  patientId: number;
  doctorId: number;
  consultationId?: number;
  prescriptionDate: string;
  diagnosis: string;
  items: PrescriptionItem[];
  generalAdvice?: string;
  dietaryRestrictions?: string;
  followUpDate?: string;
  isDispensed?: boolean;
  createdAt: string;
}

export interface MedicineBatch {
  id: number;
  medicineId: number;
  batchNumber: string;
  expiryDate: string; // YYYY-MM-DD
  manufactureDate?: string;
  purchasePrice: number; // PKR
  salePrice: number; // PKR
  quantity: number; // current stock in this batch
  receivedQuantity?: number;
  initialQuantity?: number;
  supplierId?: number;
  supplierName?: string;
  invoiceNumber?: string;
  receivedDate?: string;
  status: 'active' | 'expiring_soon' | 'expired' | 'depleted';
}

export interface Medicine {
  id: number;
  code: string; // e.g. MED-001
  name: string; // e.g. Panadol Extra 500mg
  genericName: string; // e.g. Paracetamol + Caffeine
  brandName: string; // e.g. Panadol
  category: string;
  dosageForm: string;
  strength: string; // e.g. 500mg, 625mg, 1000ml
  manufacturer: string; // e.g. GSK, Getz, Searle, Sami, Abbott, Hilton
  storageLocation: string; // e.g. Rack A-2, Refrigerator
  minStockLevel: number; // low stock alert trigger
  totalStock: number; // auto-computed sum of active batches
  unit: 'Strips' | 'Bottles' | 'Vials' | 'Tablets' | 'Boxes' | 'Pieces' | 'Capsules' | string;
  description?: string;
  requiresPrescription: boolean;
  batches: MedicineBatch[];
}

export interface Supplier {
  id: number;
  name: string;
  companyName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  ntnNumber?: string;
  contactPerson?: string;
  notes?: string;
  isActive: boolean;
}

export interface PurchaseItem {
  id: string;
  medicineId: number;
  medicineName: string;
  batchNumber: string;
  expiryDate: string;
  quantity: number;
  purchasePrice: number;
  salePrice: number;
  total: number;
}

export interface Purchase {
  id: number;
  purchaseInvoiceNumber: string; // e.g. PUR-2026-000001
  supplierId: number;
  supplierInvoiceNumber: string;
  purchaseDate: string;
  items: PurchaseItem[];
  subtotal: number;
  tax: number;
  discount: number;
  totalAmount: number;
  paidAmount: number;
  paymentStatus: 'Paid' | 'Partial' | 'Pending';
  paymentMethod: 'Cash' | 'Bank Transfer' | 'Cheque';
  notes?: string;
  receivedBy: string;
  createdAt: string;
}

export interface PharmacySaleItem {
  id: string;
  medicineId: number;
  batchId: number;
  medicineName: string;
  batchNumber: string;
  expiryDate: string;
  unitPrice: number;
  quantity: number;
  total: number;
}

export interface PharmacySale {
  id: number;
  invoiceNumber: string; // e.g. PH-2026-000001
  patientId?: number; // optional for walk-in
  customerName?: string;
  customerPhone?: string;
  prescriptionId?: number;
  saleDate: string;
  items: PharmacySaleItem[];
  subtotal: number;
  discountAmount: number;
  discountPercentage: number;
  taxAmount: number;
  grandTotal: number;
  amountPaid: number;
  changeAmount: number;
  paymentMethod: string;
  soldBy: string;
  notes?: string;
  createdAt: string;
}

export interface InvoiceItem {
  id?: string;
  category?: string;
  itemType?: string;
  description?: string;
  itemDescription?: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  paymentMethod: 'Cash' | 'Bank Transfer' | 'Card' | 'JazzCash' | 'EasyPaisa';
  transactionRef?: string;
  receivedBy: string;
  notes?: string;
}

export interface Invoice {
  id: number;
  invoiceNumber: string; // e.g. INV-2026-000001
  patientId: number;
  doctorId?: number;
  invoiceDate: string;
  dueDate?: string;
  items: InvoiceItem[];
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  grandTotal: number;
  paidAmount: number;
  balanceDue: number;
  status: 'Paid' | 'Partially Paid' | 'Pending' | 'Partial' | 'Unpaid';
  paymentStatus?: 'Paid' | 'Partially Paid' | 'Pending' | 'Partial' | 'Unpaid';
  paymentMethod: string;
  payments?: PaymentRecord[];
  notes?: string;
  createdBy?: string;
  createdAt: string;
}

export interface LabResult {
  parameter: string;
  value: string;
  unit: string;
  referenceRange: string;
  isNormal: boolean;
}

export interface LabOrder {
  id: number;
  orderNumber: string;
  patientId: number;
  doctorId?: number;
  testName: string;
  testCategory: string;
  orderDate: string;
  status: 'Completed' | 'Pending' | 'In Progress';
  price: number;
  results: LabResult[];
  comments?: string;
  reportedBy?: string;
  createdAt: string;
}

export interface Expense {
  id: number;
  expenseNumber: string; // e.g. EXP-2026-000001
  category: string;
  description: string;
  amount: number;
  expenseDate: string;
  paymentMethod: string;
  paidTo: string;
  addedBy: string;
  voucherNumber?: string;
  notes?: string;
  createdAt: string;
}

export interface AuditLog {
  id: number;
  timestamp: string;
  userId: number;
  userName: string;
  userRole: string;
  action: string;
  module: string;
  description: string;
  ipAddress: string;
}

export interface HospitalSettings {
  hospitalName: string;
  tagline: string;
  address: string;
  locationDetails: string;
  city: string;
  phone: string;
  contactPhone?: string;
  emergencyPhone: string;
  emergencyHelpline?: string;
  email: string;
  website: string;
  currency: string;
  currencySymbol: string;
  patientIdPrefix: string;
  invoicePrefix: string;
  pharmacyPrefix: string;
  prescriptionPrefix: string;
  lowStockThreshold: number;
  expiryWarningDays: number;
  taxPercentage: number;
  prescriptionFooter: string;
  receiptFooter: string;
  invoiceTerms: string;
  maternityEnabled?: boolean;
}
