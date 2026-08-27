import {
  User,
  Doctor,
  Patient,
  Appointment,
  Consultation,
  Prescription,
  Medicine,
  MedicineBatch,
  Supplier,
  Purchase,
  PharmacySale,
  Invoice,
  Expense,
  AuditLog,
  HospitalSettings,
  UserRole,
  LabOrder
} from '../types';

import {
  initialSettings,
  initialUsers,
  initialDoctors,
  initialPatients,
  initialAppointments,
  initialConsultations,
  initialPrescriptions,
  initialMedicines,
  initialSuppliers,
  initialPurchases,
  initialPharmacySales,
  initialInvoices,
  initialExpenses,
  initialAuditLogs
} from '../data/initialData';

const initialLabOrders: LabOrder[] = [
  {
    id: 1,
    orderNumber: 'LAB-2026-000001',
    patientId: 1,
    doctorId: 1,
    testName: 'Obstetric 2D Ultrasound & Doppler Assessment',
    testCategory: 'Ultrasound / Imaging',
    orderDate: '2026-08-20',
    status: 'Completed',
    price: 2000,
    results: [
      { parameter: 'Gestational Age (BPD/FL)', value: '32 Weeks 1 Day', unit: 'weeks', referenceRange: '31 - 33 wks', isNormal: true },
      { parameter: 'Amniotic Fluid Index (AFI)', value: '13.5', unit: 'cm', referenceRange: '10 - 20 cm', isNormal: true },
      { parameter: 'Fetal Heart Rate (FHR)', value: '144', unit: 'bpm', referenceRange: '120 - 160 bpm', isNormal: true },
      { parameter: 'Estimated Fetal Weight (EFW)', value: '1850', unit: 'grams', referenceRange: '1700 - 2000g', isNormal: true }
    ],
    comments: 'Single live intrauterine pregnancy in cephalic presentation. Normal placenta and liquor volume.',
    reportedBy: 'Dr. Tariq Mahmood (Consultant Radiologist)',
    createdAt: '2026-08-20 11:30:00'
  },
  {
    id: 2,
    orderNumber: 'LAB-2026-000002',
    patientId: 2,
    doctorId: 1,
    testName: 'Complete Blood Count (CBC) with Platelets',
    testCategory: 'Hematology',
    orderDate: '2026-08-21',
    status: 'Completed',
    price: 850,
    results: [
      { parameter: 'Hemoglobin (Hb)', value: '10.8', unit: 'g/dL', referenceRange: '12.0 - 15.5', isNormal: false },
      { parameter: 'Total Leukocyte Count (TLC)', value: '8,400', unit: '/uL', referenceRange: '4,000 - 11,000', isNormal: true },
      { parameter: 'Platelet Count', value: '245,000', unit: '/uL', referenceRange: '150,000 - 450,000', isNormal: true },
      { parameter: 'Hematocrit (HCT)', value: '33.2', unit: '%', referenceRange: '36.0 - 46.0', isNormal: false }
    ],
    comments: 'Mild microcytic hypochromic anemia consistent with gestational iron deficiency.',
    reportedBy: 'Dr. Tariq Mahmood (Consultant Pathologist)',
    createdAt: '2026-08-21 14:15:00'
  },
  {
    id: 3,
    orderNumber: 'LAB-2026-000003',
    patientId: 3,
    doctorId: 2,
    testName: 'Urine Routine Examination (R/E)',
    testCategory: 'Clinical Pathology',
    orderDate: '2026-08-22',
    status: 'Completed',
    price: 450,
    results: [
      { parameter: 'Color & Appearance', value: 'Pale Yellow, Clear', unit: 'visual', referenceRange: 'Pale Yellow', isNormal: true },
      { parameter: 'Albumin / Proteins', value: 'Nil / Negative', unit: 'dipstick', referenceRange: 'Negative', isNormal: true },
      { parameter: 'Glucose', value: 'Nil', unit: 'dipstick', referenceRange: 'Nil', isNormal: true },
      { parameter: 'Pus Cells', value: '1-2', unit: '/HPF', referenceRange: '0 - 5 /HPF', isNormal: true }
    ],
    comments: 'Normal urine examination. No evidence of infection or proteinuria.',
    reportedBy: 'Dr. Tariq Mahmood (Consultant Pathologist)',
    createdAt: '2026-08-22 10:00:00'
  }
];

const STORAGE_KEYS = {
  SETTINGS: 'ymmc_settings',
  CURRENT_USER: 'ymmc_current_user',
  USERS: 'ymmc_users',
  DOCTORS: 'ymmc_doctors',
  PATIENTS: 'ymmc_patients',
  APPOINTMENTS: 'ymmc_appointments',
  CONSULTATIONS: 'ymmc_consultations',
  PRESCRIPTIONS: 'ymmc_prescriptions',
  MEDICINES: 'ymmc_medicines',
  SUPPLIERS: 'ymmc_suppliers',
  PURCHASES: 'ymmc_purchases',
  PHARMACY_SALES: 'ymmc_pharmacy_sales',
  INVOICES: 'ymmc_invoices',
  EXPENSES: 'ymmc_expenses',
  AUDIT_LOGS: 'ymmc_audit_logs',
  LAB_ORDERS: 'ymmc_lab_orders'
};

class DBStore {
  private get<T>(key: string, fallback: T): T {
    try {
      const item = localStorage.getItem(key);
      if (!item) return fallback;
      return JSON.parse(item);
    } catch {
      return fallback;
    }
  }

  private set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Storage error:', e);
    }
  }

  // Settings
  getSettings(): HospitalSettings {
    const stored = this.get<Partial<HospitalSettings>>(STORAGE_KEYS.SETTINGS, initialSettings);
    return { ...initialSettings, ...(stored || {}) };
  }

  updateSettings(settings: Partial<HospitalSettings>): HospitalSettings {
    const current = this.getSettings();
    const updated = { ...current, ...settings };
    this.set(STORAGE_KEYS.SETTINGS, updated);
    this.logAudit('UPDATE', 'SETTINGS', 'Hospital configuration settings updated');
    return updated;
  }

  // Auth & Current User
  getCurrentUser(): User {
    const user = this.get<User | null>(STORAGE_KEYS.CURRENT_USER, null);
    if (user) return user;
    return initialUsers[0]; // Default to Super Admin
  }

  setCurrentUser(user: User): void {
    this.set(STORAGE_KEYS.CURRENT_USER, user);
    this.logAudit('LOGIN', 'AUTH', `User ${user.fullName} (${user.role}) active session switched`);
  }

  setCurrentUserRole(role: UserRole): User {
    const users = this.getUsers();
    const existing = users.find(u => u.role === role);
    const userForRole: User = existing || {
      id: Date.now(),
      username: `${role}_demo`,
      email: `${role}@yasmeenmedical.com`,
      fullName: role === 'doctor' ? 'Dr. Yasmeen Akhtar' : role === 'super_admin' ? 'Dr. Yasmeen (Director)' : `${role.charAt(0).toUpperCase() + role.slice(1)} Staff`,
      role: role,
      department: 'Clinical & Admin',
      isActive: true,
      createdAt: new Date().toISOString()
    };
    this.setCurrentUser(userForRole);
    return userForRole;
  }

  // Users
  getUsers(): User[] {
    return this.get<User[]>(STORAGE_KEYS.USERS, initialUsers);
  }

  saveUser(userData: Partial<User>): User {
    const users = this.getUsers();
    if (userData.id) {
      const index = users.findIndex(u => u.id === userData.id);
      if (index >= 0) {
        users[index] = { ...users[index], ...userData } as User;
        this.set(STORAGE_KEYS.USERS, users);
        this.logAudit('UPDATE', 'AUTH', `Updated user: ${users[index].fullName}`);
        return users[index];
      }
    }
    const newUser: User = {
      id: Date.now(),
      username: userData.username || `user_${Date.now()}`,
      email: userData.email || '',
      fullName: userData.fullName || 'Staff Member',
      role: userData.role || 'receptionist',
      phone: userData.phone,
      department: userData.department,
      isActive: userData.isActive !== false,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    users.push(newUser);
    this.set(STORAGE_KEYS.USERS, users);
    this.logAudit('CREATE', 'AUTH', `Created new user: ${newUser.fullName} (${newUser.role})`);
    return newUser;
  }

  // Doctors
  getDoctors(): Doctor[] {
    return this.get<Doctor[]>(STORAGE_KEYS.DOCTORS, initialDoctors);
  }

  getDoctorById(id: number): Doctor | undefined {
    return this.getDoctors().find(d => d.id === id);
  }

  // Patients
  getPatients(): Patient[] {
    return this.get<Patient[]>(STORAGE_KEYS.PATIENTS, initialPatients);
  }

  getPatientById(id: number): Patient | undefined {
    return this.getPatients().find(p => p.id === id);
  }

  getNextPatientMRNumber(): string {
    const patients = this.getPatients();
    const settings = this.getSettings();
    const count = patients.length + 1;
    return `${settings.patientIdPrefix}${count.toString().padStart(6, '0')}`;
  }

  savePatient(patientData: Partial<Patient>): Patient {
    const patients = this.getPatients();
    if (patientData.id) {
      const idx = patients.findIndex(p => p.id === patientData.id);
      if (idx >= 0) {
        patients[idx] = { ...patients[idx], ...patientData } as Patient;
        this.set(STORAGE_KEYS.PATIENTS, patients);
        this.logAudit('UPDATE', 'PATIENTS', `Updated patient record: ${patients[idx].fullName} (${patients[idx].mrNumber})`);
        return patients[idx];
      }
    }
    const newPatient: Patient = {
      id: Date.now(),
      mrNumber: patientData.mrNumber || this.getNextPatientMRNumber(),
      fullName: patientData.fullName || 'Unknown Patient',
      guardianName: patientData.guardianName || '',
      guardianRelation: patientData.guardianRelation || 'Father',
      gender: patientData.gender || 'Female',
      dateOfBirth: patientData.dateOfBirth,
      age: patientData.age || 0,
      cnic: patientData.cnic || '',
      phone: patientData.phone || '',
      alternatePhone: patientData.alternatePhone || '',
      address: patientData.address || '',
      city: patientData.city || 'Lahore',
      emergencyContactName: patientData.emergencyContactName,
      emergencyContactPhone: patientData.emergencyContactPhone,
      bloodGroup: patientData.bloodGroup || 'Unknown',
      allergies: patientData.allergies || '',
      chronicConditions: patientData.chronicConditions || '',
      medicalNotes: patientData.medicalNotes || '',
      isMaternityPatient: patientData.isMaternityPatient ?? (patientData.gender === 'Female'),
      registrationDate: patientData.registrationDate || new Date().toISOString().substring(0, 10),
      status: 'active'
    };
    patients.unshift(newPatient);
    this.set(STORAGE_KEYS.PATIENTS, patients);
    this.logAudit('CREATE', 'PATIENTS', `Registered new patient: ${newPatient.fullName} (${newPatient.mrNumber})`);
    return newPatient;
  }

  deletePatient(id: number, soft: boolean = true): boolean {
    const patients = this.getPatients();
    const patient = patients.find(p => p.id === id);
    if (!patient) return false;

    if (soft) {
      patient.status = 'deactivated';
      this.set(STORAGE_KEYS.PATIENTS, patients);
      this.logAudit('UPDATE', 'PATIENTS', `Deactivated patient record: ${patient.fullName} (${patient.mrNumber})`);
    } else {
      const filtered = patients.filter(p => p.id !== id);
      this.set(STORAGE_KEYS.PATIENTS, filtered);
      this.logAudit('DELETE', 'PATIENTS', `Permanently deleted patient record: ${patient.fullName} (${patient.mrNumber})`);
    }
    return true;
  }

  // Appointments
  getAppointments(): Appointment[] {
    return this.get<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
  }

  saveAppointment(appointmentData: Partial<Appointment>): Appointment {
    const appointments = this.getAppointments();
    if (appointmentData.id) {
      const idx = appointments.findIndex(a => a.id === appointmentData.id);
      if (idx >= 0) {
        appointments[idx] = { ...appointments[idx], ...appointmentData } as Appointment;
        this.set(STORAGE_KEYS.APPOINTMENTS, appointments);
        this.logAudit('UPDATE', 'APPOINTMENTS', `Updated appointment status to ${appointments[idx].status}`);
        return appointments[idx];
      }
    }
    const todayCount = appointments.filter(a => a.appointmentDate === appointmentData.appointmentDate).length + 1;
    const newAppointment: Appointment = {
      id: Date.now(),
      patientId: appointmentData.patientId || 0,
      doctorId: appointmentData.doctorId || 1,
      appointmentDate: appointmentData.appointmentDate || new Date().toISOString().substring(0, 10),
      appointmentTime: appointmentData.appointmentTime || '10:00',
      appointmentType: appointmentData.appointmentType || 'Routine Consultation',
      reason: appointmentData.reason || 'General checkup',
      status: appointmentData.status || 'Confirmed',
      notes: appointmentData.notes,
      tokenNumber: appointmentData.tokenNumber || todayCount,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    appointments.unshift(newAppointment);
    this.set(STORAGE_KEYS.APPOINTMENTS, appointments);
    const patient = this.getPatientById(newAppointment.patientId);
    this.logAudit('CREATE', 'APPOINTMENTS', `Booked appointment for ${patient?.fullName || 'Patient'} with Token #${newAppointment.tokenNumber}`);
    return newAppointment;
  }

  // Consultations
  getConsultations(): Consultation[] {
    return this.get<Consultation[]>(STORAGE_KEYS.CONSULTATIONS, initialConsultations);
  }

  getConsultationById(id: number): Consultation | undefined {
    return this.getConsultations().find(c => c.id === id);
  }

  saveConsultation(consultationData: Partial<Consultation>): Consultation {
    const consultations = this.getConsultations();
    if (consultationData.id) {
      const idx = consultations.findIndex(c => c.id === consultationData.id);
      if (idx >= 0) {
        consultations[idx] = { ...consultations[idx], ...consultationData } as Consultation;
        this.set(STORAGE_KEYS.CONSULTATIONS, consultations);
        this.logAudit('UPDATE', 'CONSULTATIONS', `Updated consultation ID ${consultationData.id}`);
        return consultations[idx];
      }
    }
    const newConsultation: Consultation = {
      id: Date.now(),
      patientId: consultationData.patientId || 0,
      doctorId: consultationData.doctorId || 1,
      appointmentId: consultationData.appointmentId,
      visitDate: consultationData.visitDate || new Date().toISOString().substring(0, 10),
      chiefComplaint: consultationData.chiefComplaint || '',
      symptoms: consultationData.symptoms || '',
      vitals: consultationData.vitals || {},
      obstetricDetails: consultationData.obstetricDetails,
      diagnosis: consultationData.diagnosis || 'Clinical evaluation',
      icdCode: consultationData.icdCode,
      clinicalFindings: consultationData.clinicalFindings,
      treatmentPlan: consultationData.treatmentPlan || '',
      doctorNotes: consultationData.doctorNotes,
      followUpDate: consultationData.followUpDate,
      prescriptionId: consultationData.prescriptionId,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    consultations.unshift(newConsultation);
    this.set(STORAGE_KEYS.CONSULTATIONS, consultations);

    // If linked to appointment, mark appointment completed
    if (newConsultation.appointmentId) {
      const appts = this.getAppointments();
      const appt = appts.find(a => a.id === newConsultation.appointmentId);
      if (appt) {
        appt.status = 'Completed';
        this.set(STORAGE_KEYS.APPOINTMENTS, appts);
      }
    }

    const patient = this.getPatientById(newConsultation.patientId);
    this.logAudit('CREATE', 'CONSULTATIONS', `Logged OPD Consultation for ${patient?.fullName || 'Patient'}: ${newConsultation.diagnosis}`);
    return newConsultation;
  }

  // Prescriptions
  getPrescriptions(): Prescription[] {
    return this.get<Prescription[]>(STORAGE_KEYS.PRESCRIPTIONS, initialPrescriptions);
  }

  getPrescriptionById(id: number): Prescription | undefined {
    return this.getPrescriptions().find(p => p.id === id);
  }

  getNextPrescriptionNumber(): string {
    const rx = this.getPrescriptions();
    const settings = this.getSettings();
    const count = rx.length + 1;
    return `${settings.prescriptionPrefix}${count.toString().padStart(6, '0')}`;
  }

  savePrescription(rxData: Partial<Prescription>): Prescription {
    const prescriptions = this.getPrescriptions();
    if (rxData.id) {
      const idx = prescriptions.findIndex(p => p.id === rxData.id);
      if (idx >= 0) {
        prescriptions[idx] = { ...prescriptions[idx], ...rxData } as Prescription;
        this.set(STORAGE_KEYS.PRESCRIPTIONS, prescriptions);
        this.logAudit('UPDATE', 'PRESCRIPTIONS', `Updated prescription: ${prescriptions[idx].prescriptionNumber}`);
        return prescriptions[idx];
      }
    }
    const newRx: Prescription = {
      id: Date.now(),
      prescriptionNumber: rxData.prescriptionNumber || this.getNextPrescriptionNumber(),
      patientId: rxData.patientId || 0,
      doctorId: rxData.doctorId || 1,
      consultationId: rxData.consultationId,
      prescriptionDate: rxData.prescriptionDate || new Date().toISOString().substring(0, 10),
      diagnosis: rxData.diagnosis || '',
      items: rxData.items || [],
      generalAdvice: rxData.generalAdvice,
      dietaryRestrictions: rxData.dietaryRestrictions,
      followUpDate: rxData.followUpDate,
      isDispensed: false,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    prescriptions.unshift(newRx);
    this.set(STORAGE_KEYS.PRESCRIPTIONS, prescriptions);

    // Link to consultation if provided
    if (newRx.consultationId) {
      const consults = this.getConsultations();
      const consult = consults.find(c => c.id === newRx.consultationId);
      if (consult) {
        consult.prescriptionId = newRx.id;
        this.set(STORAGE_KEYS.CONSULTATIONS, consults);
      }
    }

    const patient = this.getPatientById(newRx.patientId);
    this.logAudit('CREATE', 'PRESCRIPTIONS', `Created prescription ${newRx.prescriptionNumber} for ${patient?.fullName || 'Patient'}`);
    return newRx;
  }

  // Medicines & Pharmacy Inventory
  getMedicines(): Medicine[] {
    const medicines = this.get<Medicine[]>(STORAGE_KEYS.MEDICINES, initialMedicines);
    // Recalculate total stock from batches
    return medicines.map(med => {
      const totalStock = (med.batches || []).reduce((sum, b) => sum + (b.status !== 'expired' ? b.quantity : 0), 0);
      return { ...med, totalStock };
    });
  }

  getMedicineById(id: number): Medicine | undefined {
    return this.getMedicines().find(m => m.id === id);
  }

  saveMedicine(medData: Partial<Medicine>): Medicine {
    const medicines = this.getMedicines();
    if (medData.id) {
      const idx = medicines.findIndex(m => m.id === medData.id);
      if (idx >= 0) {
        medicines[idx] = { ...medicines[idx], ...medData } as Medicine;
        this.set(STORAGE_KEYS.MEDICINES, medicines);
        this.logAudit('UPDATE', 'PHARMACY', `Updated medicine details: ${medicines[idx].name}`);
        return medicines[idx];
      }
    }
    const newMed: Medicine = {
      id: Date.now(),
      code: medData.code || `MED-${(medicines.length + 1).toString().padStart(3, '0')}`,
      name: medData.name || 'New Medicine',
      genericName: medData.genericName || '',
      brandName: medData.brandName || '',
      category: medData.category || 'Analgesics & Antipyretics',
      dosageForm: medData.dosageForm || 'Tablet',
      strength: medData.strength || '',
      manufacturer: medData.manufacturer || 'General Pharma',
      storageLocation: medData.storageLocation || 'Main Shelf',
      minStockLevel: medData.minStockLevel || 20,
      totalStock: medData.totalStock || 0,
      unit: medData.unit || 'Tablets',
      description: medData.description,
      requiresPrescription: !!medData.requiresPrescription,
      batches: medData.batches || []
    };
    medicines.unshift(newMed);
    this.set(STORAGE_KEYS.MEDICINES, medicines);
    this.logAudit('CREATE', 'PHARMACY', `Added new medicine to inventory: ${newMed.name} (${newMed.code})`);
    return newMed;
  }

  addMedicineBatch(medicineId: number, batchData: Partial<MedicineBatch>): MedicineBatch {
    const medicines = this.getMedicines();
    const med = medicines.find(m => m.id === medicineId);
    if (!med) throw new Error('Medicine not found');

    const newBatch: MedicineBatch = {
      id: Date.now(),
      medicineId,
      batchNumber: batchData.batchNumber || `B-${Date.now().toString().slice(-4)}`,
      expiryDate: batchData.expiryDate || new Date(Date.now() + 365 * 86400000).toISOString().substring(0, 10),
      purchasePrice: batchData.purchasePrice || 10,
      salePrice: batchData.salePrice || 15,
      quantity: batchData.quantity || 100,
      receivedQuantity: batchData.receivedQuantity || batchData.quantity || 100,
      supplierId: batchData.supplierId,
      receivedDate: batchData.receivedDate || new Date().toISOString().substring(0, 10),
      status: 'active'
    };

    med.batches = med.batches || [];
    med.batches.push(newBatch);
    med.totalStock = med.batches.reduce((sum, b) => sum + (b.status !== 'expired' ? b.quantity : 0), 0);

    this.set(STORAGE_KEYS.MEDICINES, medicines);
    this.logAudit('STOCK_ADJUSTMENT', 'PHARMACY', `Received batch ${newBatch.batchNumber} (${newBatch.quantity} ${med.unit}) for ${med.name}`);
    return newBatch;
  }

  adjustBatchStock(medicineId: number, batchId: number, newQty: number, reason: string): boolean {
    const medicines = this.getMedicines();
    const med = medicines.find(m => m.id === medicineId);
    if (!med || !med.batches) return false;

    const batch = med.batches.find(b => b.id === batchId);
    if (!batch) return false;

    const oldQty = batch.quantity;
    batch.quantity = Math.max(0, newQty);
    if (batch.quantity === 0) batch.status = 'depleted';

    med.totalStock = med.batches.reduce((sum, b) => sum + (b.status !== 'expired' ? b.quantity : 0), 0);
    this.set(STORAGE_KEYS.MEDICINES, medicines);
    this.logAudit('STOCK_ADJUSTMENT', 'PHARMACY', `Adjusted stock for ${med.name} [Batch ${batch.batchNumber}]: ${oldQty} -> ${newQty} (${med.unit}). Reason: ${reason}`);
    return true;
  }

  // Suppliers & Purchases
  getSuppliers(): Supplier[] {
    return this.get<Supplier[]>(STORAGE_KEYS.SUPPLIERS, initialSuppliers);
  }

  saveSupplier(supData: Partial<Supplier>): Supplier {
    const suppliers = this.getSuppliers();
    if (supData.id) {
      const idx = suppliers.findIndex(s => s.id === supData.id);
      if (idx >= 0) {
        suppliers[idx] = { ...suppliers[idx], ...supData } as Supplier;
        this.set(STORAGE_KEYS.SUPPLIERS, suppliers);
        this.logAudit('UPDATE', 'PHARMACY', `Updated supplier: ${suppliers[idx].name}`);
        return suppliers[idx];
      }
    }
    const newSup: Supplier = {
      id: Date.now(),
      name: supData.name || 'New Supplier',
      companyName: supData.companyName || '',
      phone: supData.phone || '',
      email: supData.email,
      address: supData.address || '',
      city: supData.city || 'Lahore',
      ntnNumber: supData.ntnNumber,
      contactPerson: supData.contactPerson,
      notes: supData.notes,
      isActive: true
    };
    suppliers.push(newSup);
    this.set(STORAGE_KEYS.SUPPLIERS, suppliers);
    this.logAudit('CREATE', 'PHARMACY', `Added supplier: ${newSup.name} (${newSup.companyName})`);
    return newSup;
  }

  getPurchases(): Purchase[] {
    return this.get<Purchase[]>(STORAGE_KEYS.PURCHASES, initialPurchases);
  }

  savePurchase(purchaseData: Partial<Purchase>): Purchase {
    const purchases = this.getPurchases();
    const medicines = this.getMedicines();

    const newPurchase: Purchase = {
      id: Date.now(),
      purchaseInvoiceNumber: purchaseData.purchaseInvoiceNumber || `PUR-2026-${(purchases.length + 1).toString().padStart(6, '0')}`,
      supplierId: purchaseData.supplierId || 1,
      supplierInvoiceNumber: purchaseData.supplierInvoiceNumber || 'INV-001',
      purchaseDate: purchaseData.purchaseDate || new Date().toISOString().substring(0, 10),
      items: purchaseData.items || [],
      subtotal: purchaseData.subtotal || 0,
      tax: purchaseData.tax || 0,
      discount: purchaseData.discount || 0,
      totalAmount: purchaseData.totalAmount || 0,
      paidAmount: purchaseData.paidAmount || purchaseData.totalAmount || 0,
      paymentStatus: purchaseData.paymentStatus || 'Paid',
      paymentMethod: purchaseData.paymentMethod || 'Cash',
      notes: purchaseData.notes,
      receivedBy: purchaseData.receivedBy || this.getCurrentUser().fullName,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    // Auto-increase batch inventory for each purchase item
    newPurchase.items.forEach(item => {
      const med = medicines.find(m => m.id === item.medicineId);
      if (med) {
        med.batches = med.batches || [];
        const existingBatch = med.batches.find(b => b.batchNumber.toLowerCase() === item.batchNumber.toLowerCase());
        if (existingBatch) {
          existingBatch.quantity += item.quantity;
          existingBatch.receivedQuantity += item.quantity;
          existingBatch.purchasePrice = item.purchasePrice;
          existingBatch.salePrice = item.salePrice;
        } else {
          med.batches.push({
            id: Date.now() + Math.floor(Math.random() * 1000),
            medicineId: med.id,
            batchNumber: item.batchNumber,
            expiryDate: item.expiryDate,
            purchasePrice: item.purchasePrice,
            salePrice: item.salePrice,
            quantity: item.quantity,
            receivedQuantity: item.quantity,
            supplierId: newPurchase.supplierId,
            receivedDate: newPurchase.purchaseDate,
            status: 'active'
          });
        }
        med.totalStock = med.batches.reduce((sum, b) => sum + (b.status !== 'expired' ? b.quantity : 0), 0);
      }
    });

    this.set(STORAGE_KEYS.MEDICINES, medicines);
    purchases.unshift(newPurchase);
    this.set(STORAGE_KEYS.PURCHASES, purchases);

    this.logAudit('CREATE', 'PHARMACY', `Recorded purchase ${newPurchase.purchaseInvoiceNumber} (Total: ₨ ${newPurchase.totalAmount.toLocaleString()})`);
    return newPurchase;
  }

  // Pharmacy Sales (POS)
  getPharmacySales(): PharmacySale[] {
    return this.get<PharmacySale[]>(STORAGE_KEYS.PHARMACY_SALES, initialPharmacySales);
  }

  getNextPharmacyInvoiceNumber(): string {
    const sales = this.getPharmacySales();
    const settings = this.getSettings();
    const count = sales.length + 1;
    return `${settings.pharmacyPrefix}${count.toString().padStart(6, '0')}`;
  }

  recordPharmacySale(saleData: Partial<PharmacySale>): PharmacySale {
    const sales = this.getPharmacySales();
    const medicines = this.getMedicines();

    const newSale: PharmacySale = {
      id: Date.now(),
      invoiceNumber: saleData.invoiceNumber || this.getNextPharmacyInvoiceNumber(),
      patientId: saleData.patientId,
      customerName: saleData.customerName || 'Walk-in Customer',
      customerPhone: saleData.customerPhone || '',
      prescriptionId: saleData.prescriptionId,
      saleDate: new Date().toISOString().replace('T', ' ').substring(0, 19),
      items: saleData.items || [],
      subtotal: saleData.subtotal || 0,
      discountAmount: saleData.discountAmount || 0,
      discountPercentage: saleData.discountPercentage || 0,
      taxAmount: saleData.taxAmount || 0,
      grandTotal: saleData.grandTotal || 0,
      amountPaid: saleData.amountPaid || saleData.grandTotal || 0,
      changeAmount: saleData.changeAmount || 0,
      paymentMethod: saleData.paymentMethod || 'Cash',
      soldBy: saleData.soldBy || this.getCurrentUser().fullName,
      notes: saleData.notes,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    // Deduct stock from specific batch in atomic transaction
    newSale.items.forEach(item => {
      const med = medicines.find(m => m.id === item.medicineId);
      if (med && med.batches) {
        const batch = med.batches.find(b => b.id === item.batchId);
        if (batch) {
          batch.quantity = Math.max(0, batch.quantity - item.quantity);
          if (batch.quantity === 0) batch.status = 'depleted';
        }
        med.totalStock = med.batches.reduce((sum, b) => sum + (b.status !== 'expired' ? b.quantity : 0), 0);
      }
    });

    this.set(STORAGE_KEYS.MEDICINES, medicines);
    sales.unshift(newSale);
    this.set(STORAGE_KEYS.PHARMACY_SALES, sales);

    // If linked to prescription, mark prescription dispensed
    if (newSale.prescriptionId) {
      const rxs = this.getPrescriptions();
      const rx = rxs.find(r => r.id === newSale.prescriptionId);
      if (rx) {
        rx.isDispensed = true;
        this.set(STORAGE_KEYS.PRESCRIPTIONS, rxs);
      }
    }

    this.logAudit('DISPENSE', 'PHARMACY', `Processed pharmacy sale ${newSale.invoiceNumber} (Total: ₨ ${newSale.grandTotal.toLocaleString()}) for ${newSale.customerName}`);
    return newSale;
  }

  // Hospital Invoices & Billing
  getInvoices(): Invoice[] {
    return this.get<Invoice[]>(STORAGE_KEYS.INVOICES, initialInvoices);
  }

  getInvoiceById(id: number): Invoice | undefined {
    return this.getInvoices().find(i => i.id === id);
  }

  getNextInvoiceNumber(): string {
    const invoices = this.getInvoices();
    const settings = this.getSettings();
    const count = invoices.length + 1;
    return `${settings.invoicePrefix}${count.toString().padStart(6, '0')}`;
  }

  saveInvoice(invoiceData: Partial<Invoice>): Invoice {
    const invoices = this.getInvoices();
    if (invoiceData.id) {
      const idx = invoices.findIndex(i => i.id === invoiceData.id);
      if (idx >= 0) {
        invoices[idx] = { ...invoices[idx], ...invoiceData } as Invoice;
        this.set(STORAGE_KEYS.INVOICES, invoices);
        this.logAudit('UPDATE', 'BILLING', `Updated invoice ${invoices[idx].invoiceNumber}`);
        return invoices[idx];
      }
    }
    const grandTotal = invoiceData.grandTotal || 0;
    const paidAmount = invoiceData.paidAmount || 0;
    const balanceDue = Math.max(0, grandTotal - paidAmount);
    let status: 'Paid' | 'Partially Paid' | 'Pending' = 'Pending';
    if (paidAmount >= grandTotal && grandTotal > 0) status = 'Paid';
    else if (paidAmount > 0) status = 'Partially Paid';

    const newInvoice: Invoice = {
      id: Date.now(),
      invoiceNumber: invoiceData.invoiceNumber || this.getNextInvoiceNumber(),
      patientId: invoiceData.patientId || 0,
      doctorId: invoiceData.doctorId,
      invoiceDate: invoiceData.invoiceDate || new Date().toISOString().substring(0, 10),
      dueDate: invoiceData.dueDate || new Date().toISOString().substring(0, 10),
      items: invoiceData.items || [],
      subtotal: invoiceData.subtotal || 0,
      discountAmount: invoiceData.discountAmount || 0,
      taxAmount: invoiceData.taxAmount || 0,
      grandTotal,
      paidAmount,
      balanceDue,
      status,
      paymentMethod: invoiceData.paymentMethod || 'Cash',
      payments: invoiceData.payments || (paidAmount > 0 ? [
        {
          id: `pay-${Date.now()}`,
          date: new Date().toISOString().replace('T', ' ').substring(0, 19),
          amount: paidAmount,
          paymentMethod: (invoiceData.paymentMethod === 'Mixed' ? 'Cash' : (invoiceData.paymentMethod || 'Cash')) as 'Cash' | 'Bank Transfer' | 'Card' | 'JazzCash' | 'EasyPaisa',
          receivedBy: this.getCurrentUser().fullName,
          notes: 'Initial payment at invoice creation'
        }
      ] : []),
      notes: invoiceData.notes,
      createdBy: invoiceData.createdBy || this.getCurrentUser().fullName,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    invoices.unshift(newInvoice);
    this.set(STORAGE_KEYS.INVOICES, invoices);
    const patient = this.getPatientById(newInvoice.patientId);
    this.logAudit('BILLING', 'BILLING', `Generated hospital invoice ${newInvoice.invoiceNumber} (₨ ${newInvoice.grandTotal.toLocaleString()}) for ${patient?.fullName || 'Patient'}`);
    return newInvoice;
  }

  addInvoicePayment(invoiceId: number, amount: number, paymentMethod: 'Cash' | 'Bank Transfer' | 'Card' | 'JazzCash' | 'EasyPaisa', ref?: string, notes?: string): boolean {
    const invoices = this.getInvoices();
    const inv = invoices.find(i => i.id === invoiceId);
    if (!inv) return false;

    inv.payments = inv.payments || [];
    inv.payments.push({
      id: `pay-${Date.now()}`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      amount,
      paymentMethod,
      transactionRef: ref,
      receivedBy: this.getCurrentUser().fullName,
      notes
    });

    inv.paidAmount += amount;
    inv.balanceDue = Math.max(0, inv.grandTotal - inv.paidAmount);
    if (inv.paidAmount >= inv.grandTotal) {
      inv.status = 'Paid';
    } else if (inv.paidAmount > 0) {
      inv.status = 'Partially Paid';
    }

    this.set(STORAGE_KEYS.INVOICES, invoices);
    this.logAudit('BILLING', 'BILLING', `Recorded payment of ₨ ${amount.toLocaleString()} for invoice ${inv.invoiceNumber}. Balance: ₨ ${inv.balanceDue.toLocaleString()}`);
    return true;
  }

  // Expenses
  getExpenses(): Expense[] {
    return this.get<Expense[]>(STORAGE_KEYS.EXPENSES, initialExpenses);
  }

  saveExpense(expenseData: Partial<Expense>): Expense {
    const expenses = this.getExpenses();
    if (expenseData.id) {
      const idx = expenses.findIndex(e => e.id === expenseData.id);
      if (idx >= 0) {
        expenses[idx] = { ...expenses[idx], ...expenseData } as Expense;
        this.set(STORAGE_KEYS.EXPENSES, expenses);
        this.logAudit('UPDATE', 'EXPENSES', `Updated expense ${expenses[idx].expenseNumber}`);
        return expenses[idx];
      }
    }
    const newExpense: Expense = {
      id: Date.now(),
      expenseNumber: expenseData.expenseNumber || `EXP-2026-${(expenses.length + 1).toString().padStart(6, '0')}`,
      category: expenseData.category || 'Medical Supplies',
      description: expenseData.description || '',
      amount: expenseData.amount || 0,
      expenseDate: expenseData.expenseDate || new Date().toISOString().substring(0, 10),
      paymentMethod: expenseData.paymentMethod || 'Cash',
      paidTo: expenseData.paidTo || 'Vendor',
      addedBy: expenseData.addedBy || this.getCurrentUser().fullName,
      voucherNumber: expenseData.voucherNumber || `V-${Date.now().toString().slice(-4)}`,
      notes: expenseData.notes,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    expenses.unshift(newExpense);
    this.set(STORAGE_KEYS.EXPENSES, expenses);
    this.logAudit('CREATE', 'EXPENSES', `Logged hospital expense ${newExpense.expenseNumber}: ₨ ${newExpense.amount.toLocaleString()} for ${newExpense.category}`);
    return newExpense;
  }

  // Audit Logs
  getAuditLogs(): AuditLog[] {
    return this.get<AuditLog[]>(STORAGE_KEYS.AUDIT_LOGS, initialAuditLogs);
  }

  private logAudit(
    action: AuditLog['action'],
    module: AuditLog['module'],
    description: string
  ): void {
    const logs = this.getAuditLogs();
    const currentUser = this.getCurrentUser();
    const newLog: AuditLog = {
      id: Date.now() + Math.floor(Math.random() * 100),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      userId: currentUser?.id || 1,
      userName: currentUser?.fullName || 'System',
      userRole: currentUser?.role || 'admin',
      action,
      module,
      description,
      ipAddress: '127.0.0.1 (Localhost)'
    };
    logs.unshift(newLog);
    // Keep max 500 logs in local storage
    if (logs.length > 500) logs.pop();
    this.set(STORAGE_KEYS.AUDIT_LOGS, logs);
  }

  // Statistics & Financial Summary
  getDashboardStats() {
    const todayStr = new Date().toISOString().substring(0, 10);
    const patients = this.getPatients();
    const appointments = this.getAppointments();
    const consultations = this.getConsultations();
    const invoices = this.getInvoices();
    const sales = this.getPharmacySales();
    const expenses = this.getExpenses();
    const medicines = this.getMedicines();

    const todayPatients = patients.filter(p => p.registrationDate === todayStr).length;
    const todayAppointments = appointments.filter(a => a.appointmentDate === todayStr).length;
    const todayConsultations = consultations.filter(c => c.visitDate === todayStr).length;

    const totalInvoiceRevenue = invoices.reduce((sum, i) => sum + i.paidAmount, 0);
    const totalPharmacyRevenue = sales.reduce((sum, s) => sum + s.grandTotal, 0);
    const totalRevenue = totalInvoiceRevenue + totalPharmacyRevenue;

    const todayInvoiceRev = invoices.filter(i => i.invoiceDate === todayStr).reduce((sum, i) => sum + i.paidAmount, 0);
    const todayPharmacyRev = sales.filter(s => s.saleDate.startsWith(todayStr)).reduce((sum, s) => sum + s.grandTotal, 0);
    const todayRevenue = todayInvoiceRev + todayPharmacyRev;

    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const pendingPayments = invoices.reduce((sum, i) => sum + i.balanceDue, 0);

    const lowStockCount = medicines.filter(m => m.totalStock <= m.minStockLevel && m.totalStock > 0).length;
    const outOfStockCount = medicines.filter(m => m.totalStock === 0).length;

    // Check batches expiring within 90 days
    const now = new Date();
    const thresholdDate = new Date(now.getTime() + 90 * 86400000);
    let expiringSoonCount = 0;
    medicines.forEach(m => {
      (m.batches || []).forEach(b => {
        const exp = new Date(b.expiryDate);
        if (exp > now && exp <= thresholdDate && b.quantity > 0) {
          expiringSoonCount++;
        }
      });
    });

    return {
      totalPatients: patients.length,
      todayPatients,
      todayAppointments,
      todayConsultations,
      totalRevenue,
      todayRevenue,
      totalExpenses,
      netProfit: totalRevenue - totalExpenses,
      pendingPayments,
      lowStockCount,
      outOfStockCount,
      expiringSoonCount,
      totalMedicines: medicines.length
    };
  }

  // Backup & Restore
  exportDatabaseJSON(): string {
    const data = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      hospital: this.getSettings().hospitalName,
      settings: this.getSettings(),
      users: this.getUsers(),
      doctors: this.getDoctors(),
      patients: this.getPatients(),
      appointments: this.getAppointments(),
      consultations: this.getConsultations(),
      prescriptions: this.getPrescriptions(),
      medicines: this.getMedicines(),
      suppliers: this.getSuppliers(),
      purchases: this.getPurchases(),
      pharmacySales: this.getPharmacySales(),
      invoices: this.getInvoices(),
      expenses: this.getExpenses(),
      auditLogs: this.getAuditLogs()
    };
    return JSON.stringify(data, null, 2);
  }

  exportDatabaseSQL(): string {
    const timestamp = new Date().toISOString();
    const settings = this.getSettings();
    const patients = this.getPatients();
    const doctors = this.getDoctors();
    const users = this.getUsers();
    const medicines = this.getMedicines();
    const invoices = this.getInvoices();
    const sales = this.getPharmacySales();
    const expenses = this.getExpenses();

    let sql = `-- ========================================================\n`;
    sql += `-- Yasmeen Maternity & Medical Center - MariaDB/MySQL Dump\n`;
    sql += `-- Location: Near Raiwind / Sundar Road, Lahore, Pakistan\n`;
    sql += `-- Generated: ${timestamp}\n`;
    sql += `-- Server version: MariaDB 10.4+ / MySQL 8.0+ (XAMPP)\n`;
    sql += `-- ========================================================\n\n`;
    sql += `SET FOREIGN_KEY_CHECKS=0;\nSET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";\nSTART TRANSACTION;\nSET time_zone = "+05:00";\n\n`;

    // Dump settings
    sql += `-- Dump Settings\n`;
    sql += `DELETE FROM \`settings\`;\n`;
    sql += `INSERT INTO \`settings\` (\`setting_key\`, \`setting_value\`) VALUES\n`;
    sql += `('hospital_name', '${settings.hospitalName.replace(/'/g, "\\'")}'),\n`;
    sql += `('address', '${settings.address.replace(/'/g, "\\'")}'),\n`;
    sql += `('city', '${settings.city}'),\n`;
    sql += `('phone', '${settings.phone}'),\n`;
    sql += `('currency', '${settings.currency}'),\n`;
    sql += `('patient_id_prefix', '${settings.patientIdPrefix}'),\n`;
    sql += `('invoice_prefix', '${settings.invoicePrefix}'),\n`;
    sql += `('pharmacy_prefix', '${settings.pharmacyPrefix}');\n\n`;

    // Dump users
    sql += `-- Dump Users\n`;
    users.forEach(u => {
      sql += `INSERT INTO \`users\` (\`id\`, \`username\`, \`email\`, \`password_hash\`, \`full_name\`, \`role\`, \`is_active\`) VALUES (${u.id}, '${u.username}', '${u.email}', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '${u.fullName.replace(/'/g, "\\'")}', '${u.role}', ${u.isActive ? 1 : 0}) ON DUPLICATE KEY UPDATE \`full_name\`='${u.fullName.replace(/'/g, "\\'")}';\n`;
    });
    sql += `\n`;

    // Dump patients
    sql += `-- Dump Patients\n`;
    patients.forEach(p => {
      sql += `INSERT INTO \`patients\` (\`id\`, \`mr_number\`, \`full_name\`, \`guardian_name\`, \`guardian_relation\`, \`gender\`, \`age\`, \`cnic\`, \`phone\`, \`address\`, \`city\`, \`blood_group\`, \`allergies\`, \`chronic_conditions\`, \`registration_date\`, \`status\`) VALUES (${p.id}, '${p.mrNumber}', '${p.fullName.replace(/'/g, "\\'")}', '${p.guardianName.replace(/'/g, "\\'")}', '${p.guardianRelation}', '${p.gender}', ${p.age}, '${p.cnic || ''}', '${p.phone}', '${p.address.replace(/'/g, "\\'")}', '${p.city}', '${p.bloodGroup || 'Unknown'}', '${(p.allergies || '').replace(/'/g, "\\'")}', '${(p.chronicConditions || '').replace(/'/g, "\\'")}', '${p.registrationDate}', '${p.status}') ON DUPLICATE KEY UPDATE \`full_name\`='${p.fullName.replace(/'/g, "\\'")}';\n`;
    });
    sql += `\n`;

    // Dump medicines
    sql += `-- Dump Medicines\n`;
    medicines.forEach(m => {
      sql += `INSERT INTO \`medicines\` (\`id\`, \`code\`, \`name\`, \`generic_name\`, \`brand_name\`, \`category\`, \`dosage_form\`, \`strength\`, \`manufacturer\`, \`min_stock_level\`, \`unit\`) VALUES (${m.id}, '${m.code}', '${m.name.replace(/'/g, "\\'")}', '${m.genericName.replace(/'/g, "\\'")}', '${m.brandName.replace(/'/g, "\\'")}', '${m.category}', '${m.dosageForm}', '${m.strength}', '${m.manufacturer.replace(/'/g, "\\'")}', ${m.minStockLevel}, '${m.unit}') ON DUPLICATE KEY UPDATE \`name\`='${m.name.replace(/'/g, "\\'")}';\n`;
      (m.batches || []).forEach(b => {
        sql += `INSERT INTO \`medicine_batches\` (\`id\`, \`medicine_id\`, \`batch_number\`, \`expiry_date\`, \`purchase_price\`, \`sale_price\`, \`quantity\`, \`received_quantity\`, \`status\`) VALUES (${b.id}, ${m.id}, '${b.batchNumber}', '${b.expiryDate}', ${b.purchasePrice}, ${b.salePrice}, ${b.quantity}, ${b.receivedQuantity}, '${b.status}') ON DUPLICATE KEY UPDATE \`quantity\`=${b.quantity};\n`;
      });
    });
    sql += `\n`;

    sql += `SET FOREIGN_KEY_CHECKS=1;\nCOMMIT;\n`;
    return sql;
  }

  restoreFromJSON(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      if (data.settings) this.set(STORAGE_KEYS.SETTINGS, data.settings);
      if (data.users) this.set(STORAGE_KEYS.USERS, data.users);
      if (data.doctors) this.set(STORAGE_KEYS.DOCTORS, data.doctors);
      if (data.patients) this.set(STORAGE_KEYS.PATIENTS, data.patients);
      if (data.appointments) this.set(STORAGE_KEYS.APPOINTMENTS, data.appointments);
      if (data.consultations) this.set(STORAGE_KEYS.CONSULTATIONS, data.consultations);
      if (data.prescriptions) this.set(STORAGE_KEYS.PRESCRIPTIONS, data.prescriptions);
      if (data.medicines) this.set(STORAGE_KEYS.MEDICINES, data.medicines);
      if (data.suppliers) this.set(STORAGE_KEYS.SUPPLIERS, data.suppliers);
      if (data.purchases) this.set(STORAGE_KEYS.PURCHASES, data.purchases);
      if (data.pharmacySales) this.set(STORAGE_KEYS.PHARMACY_SALES, data.pharmacySales);
      if (data.invoices) this.set(STORAGE_KEYS.INVOICES, data.invoices);
      if (data.expenses) this.set(STORAGE_KEYS.EXPENSES, data.expenses);
      this.logAudit('RESTORE', 'SYSTEM', 'Database restored successfully from backup file');
      return true;
    } catch (e) {
      console.error('Failed to restore backup:', e);
      return false;
    }
  }

  // Lab Orders
  getLabOrders(): LabOrder[] {
    return this.get<LabOrder[]>(STORAGE_KEYS.LAB_ORDERS, initialLabOrders);
  }

  getLabOrderById(id: number): LabOrder | undefined {
    return this.getLabOrders().find(o => o.id === id);
  }

  addLabOrder(orderData: Partial<LabOrder>): LabOrder {
    const orders = this.getLabOrders();
    const newOrder: LabOrder = {
      id: Date.now(),
      orderNumber: orderData.orderNumber || `LAB-2026-${(orders.length + 1).toString().padStart(6, '0')}`,
      patientId: orderData.patientId || 1,
      doctorId: orderData.doctorId || 1,
      testName: orderData.testName || 'Diagnostic Investigation',
      testCategory: orderData.testCategory || 'General Pathology',
      orderDate: orderData.orderDate || new Date().toISOString().substring(0, 10),
      status: orderData.status || 'Completed',
      price: orderData.price || 500,
      results: orderData.results || [],
      comments: orderData.comments,
      reportedBy: orderData.reportedBy || 'Dr. Tariq Mahmood (Consultant Pathologist)',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    orders.unshift(newOrder);
    this.set(STORAGE_KEYS.LAB_ORDERS, orders);
    this.logAudit('CREATE', 'SYSTEM' as any, `Created lab order ${newOrder.orderNumber}: ${newOrder.testName}`);
    return newOrder;
  }

  // Compatibility helper methods & aliases
  addPatient(patientData: Partial<Patient>): Patient {
    return this.savePatient(patientData);
  }

  updatePatient(id: number, patientData: Partial<Patient>): Patient {
    return this.savePatient({ ...patientData, id });
  }

  addAppointment(appointmentData: Partial<Appointment>): Appointment {
    return this.saveAppointment(appointmentData);
  }

  updateAppointmentStatus(id: number, status: Appointment['status']): boolean {
    const appointments = this.getAppointments();
    const appt = appointments.find(a => a.id === id);
    if (!appt) return false;
    appt.status = status;
    this.set(STORAGE_KEYS.APPOINTMENTS, appointments);
    this.logAudit('UPDATE', 'APPOINTMENTS', `Updated appointment #${id} status to ${status}`);
    return true;
  }

  addConsultation(data: Partial<Consultation>): Consultation {
    return this.saveConsultation(data);
  }

  getConsultationsByPatientId(patientId: number): Consultation[] {
    return this.getConsultations().filter(c => c.patientId === patientId);
  }

  addPrescription(data: Partial<Prescription>): Prescription {
    return this.savePrescription(data);
  }

  getPrescriptionsByPatientId(patientId: number): Prescription[] {
    return this.getPrescriptions().filter(p => p.patientId === patientId);
  }

  addMedicine(data: Partial<Medicine>): Medicine {
    return this.saveMedicine(data);
  }

  addBatch(arg1: number | Partial<MedicineBatch>, arg2?: Partial<MedicineBatch>): MedicineBatch {
    if (typeof arg1 === 'number' && arg2) {
      return this.addMedicineBatch(arg1, arg2);
    }
    const batchData = arg1 as Partial<MedicineBatch>;
    const medId = batchData.medicineId || 1;
    return this.addMedicineBatch(medId, batchData);
  }

  adjustStock(batchId: number, newQty: number, reason: string, medicineIdOrNotes?: any): boolean {
    if (typeof medicineIdOrNotes === 'number') {
      return this.adjustBatchStock(medicineIdOrNotes, batchId, newQty, reason);
    }
    const medicines = this.getMedicines();
    for (const med of medicines) {
      const b = (med.batches || []).find(b => b.id === batchId);
      if (b) {
        return this.adjustBatchStock(med.id, batchId, newQty, reason);
      }
    }
    return false;
  }

  addPharmacySale(data: Partial<PharmacySale>): PharmacySale {
    return this.recordPharmacySale(data);
  }

  addInvoice(data: Partial<Invoice>): Invoice {
    return this.saveInvoice(data);
  }

  getInvoicesByPatientId(patientId: number): Invoice[] {
    return this.getInvoices().filter(i => i.patientId === patientId);
  }

  getBatches(): MedicineBatch[] {
    const medicines = this.getMedicines();
    return medicines.flatMap(m => m.batches || []);
  }

  exportAllData(): string {
    return this.exportDatabaseJSON();
  }

  exportAllDataJson(): string {
    return this.exportDatabaseJSON();
  }

  exportAllDataAsSql(): string {
    return this.exportDatabaseSQL();
  }

  importAllData(json: string): boolean {
    return this.restoreFromJSON(json);
  }

  importAllDataJson(json: string): { success: boolean; message: string } {
    try {
      const ok = this.restoreFromJSON(json);
      return ok
        ? { success: true, message: 'Database restored successfully.' }
        : { success: false, message: 'Failed to restore database from backup.' };
    } catch (e: any) {
      return { success: false, message: e?.message || 'Error restoring database.' };
    }
  }

  resetToDemoData(): void {
    this.set(STORAGE_KEYS.SETTINGS, initialSettings);
    this.set(STORAGE_KEYS.CURRENT_USER, initialUsers[0]);
    this.set(STORAGE_KEYS.USERS, initialUsers);
    this.set(STORAGE_KEYS.DOCTORS, initialDoctors);
    this.set(STORAGE_KEYS.PATIENTS, initialPatients);
    this.set(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
    this.set(STORAGE_KEYS.CONSULTATIONS, initialConsultations);
    this.set(STORAGE_KEYS.PRESCRIPTIONS, initialPrescriptions);
    this.set(STORAGE_KEYS.MEDICINES, initialMedicines);
    this.set(STORAGE_KEYS.SUPPLIERS, initialSuppliers);
    this.set(STORAGE_KEYS.PURCHASES, initialPurchases);
    this.set(STORAGE_KEYS.PHARMACY_SALES, initialPharmacySales);
    this.set(STORAGE_KEYS.INVOICES, initialInvoices);
    this.set(STORAGE_KEYS.EXPENSES, initialExpenses);
    this.set(STORAGE_KEYS.AUDIT_LOGS, initialAuditLogs);
    this.set(STORAGE_KEYS.LAB_ORDERS, initialLabOrders);
    this.logAudit('RESTORE', 'SYSTEM', 'Database reset to default demo data');
  }
}

export const dbStore = new DBStore();
