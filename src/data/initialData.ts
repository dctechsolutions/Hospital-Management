import {
  User,
  Doctor,
  Patient,
  Appointment,
  Consultation,
  Prescription,
  Medicine,
  Supplier,
  Purchase,
  PharmacySale,
  Invoice,
  Expense,
  AuditLog,
  HospitalSettings
} from '../types';

export const initialSettings: HospitalSettings = {
  hospitalName: 'Yasmeen Maternity & Medical Center',
  tagline: 'Excellence in Maternity, Gynecology & General Healthcare',
  address: 'Main Raiwind Road, Near Sundar Bypass & Adda Plot',
  locationDetails: 'Near Raiwind / Sundar Road, Lahore, Punjab, Pakistan',
  city: 'Lahore',
  phone: '+92 42 35391200',
  emergencyPhone: '+92 300 8491234',
  email: 'info@yasmeenmedical.com',
  website: 'www.yasmeenmedical.com',
  currency: 'PKR',
  currencySymbol: '₨',
  patientIdPrefix: 'YMMC-',
  invoicePrefix: 'INV-2026-',
  pharmacyPrefix: 'PH-2026-',
  prescriptionPrefix: 'RX-2026-',
  lowStockThreshold: 15,
  expiryWarningDays: 90,
  taxPercentage: 0,
  prescriptionFooter: 'Always consult your doctor before changing medication dosage. In case of emergency or severe bleeding/fever, visit the emergency ward immediately.',
  receiptFooter: 'Thank you for choosing Yasmeen Maternity & Medical Center. Medicines sold are non-refundable once unsealed.',
  invoiceTerms: 'Payment due upon receipt of services. All medical care is rendered with highest care and dedication.'
};

export const initialUsers: User[] = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@yasmeenmedical.com',
    fullName: 'Dr. Yasmeen Akhtar (Medical Director)',
    role: 'super_admin',
    phone: '+92 300 8491234',
    department: 'Administration & Gynecology',
    isActive: true,
    lastLogin: '2026-08-24 09:15 AM',
    createdAt: '2026-01-01 08:00:00'
  },
  {
    id: 2,
    username: 'dr.yasmeen',
    email: 'dryasmeen@yasmeenmedical.com',
    fullName: 'Dr. Yasmeen Akhtar',
    role: 'doctor',
    phone: '+92 300 8491234',
    department: 'Obstetrics & Gynecology',
    isActive: true,
    lastLogin: '2026-08-24 08:30 AM',
    createdAt: '2026-01-01 08:00:00'
  },
  {
    id: 3,
    username: 'dr.tariq',
    email: 'drtariq@yasmeenmedical.com',
    fullName: 'Dr. Tariq Mahmood',
    role: 'doctor',
    phone: '+92 321 4567890',
    department: 'General Medicine & OPD',
    isActive: true,
    lastLogin: '2026-08-24 09:00 AM',
    createdAt: '2026-01-05 09:00:00'
  },
  {
    id: 4,
    username: 'reception',
    email: 'reception@yasmeenmedical.com',
    fullName: 'Farhan Ali (Chief Receptionist)',
    role: 'receptionist',
    phone: '+92 333 1234567',
    department: 'Front Desk & Patient Intake',
    isActive: true,
    lastLogin: '2026-08-24 08:00 AM',
    createdAt: '2026-01-01 08:00:00'
  },
  {
    id: 5,
    username: 'pharmacy',
    email: 'pharmacy@yasmeenmedical.com',
    fullName: 'Sana Javed (Head Pharmacist)',
    role: 'pharmacist',
    phone: '+92 302 9876543',
    department: 'In-house Pharmacy',
    isActive: true,
    lastLogin: '2026-08-24 08:45 AM',
    createdAt: '2026-01-01 08:00:00'
  },
  {
    id: 6,
    username: 'accounts',
    email: 'accounts@yasmeenmedical.com',
    fullName: 'Bilal Khan (Finance & Billing)',
    role: 'accountant',
    phone: '+92 345 6789012',
    department: 'Finance & Accounts',
    isActive: true,
    lastLogin: '2026-08-24 09:10 AM',
    createdAt: '2026-01-01 08:00:00'
  }
];

export const initialDoctors: Doctor[] = [
  {
    id: 1,
    userId: 2,
    fullName: 'Dr. Yasmeen Akhtar',
    specialization: 'Consultant Obstetrician & Gynecologist',
    qualification: 'MBBS, FCPS (Obs & Gynae), Fellowship in Laparoscopy',
    pmdcNumber: '48219-P',
    phone: '+92 300 8491234',
    email: 'dryasmeen@yasmeenmedical.com',
    department: 'Obstetrics & Gynecology',
    consultationFee: 1500,
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    timing: '10:00 AM - 03:00 PM & 06:00 PM - 09:00 PM',
    isActive: true
  },
  {
    id: 2,
    userId: 3,
    fullName: 'Dr. Tariq Mahmood',
    specialization: 'Consultant Physician & Pediatrician',
    qualification: 'MBBS, MCPS (Family Medicine), DCH (Pediatrics)',
    pmdcNumber: '39104-P',
    phone: '+92 321 4567890',
    email: 'drtariq@yasmeenmedical.com',
    department: 'General Medicine & OPD',
    consultationFee: 1000,
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    timing: '09:00 AM - 02:00 PM & 05:00 PM - 08:00 PM',
    isActive: true
  }
];

export const initialPatients: Patient[] = [
  {
    id: 1,
    mrNumber: 'YMMC-000001',
    fullName: 'Zainab Bibi',
    guardianName: 'Muhammad Arshad',
    guardianRelation: 'Husband',
    gender: 'Female',
    dateOfBirth: '1998-04-12',
    age: 28,
    cnic: '35201-8472910-2',
    phone: '0301-4829104',
    alternatePhone: '0322-9182736',
    address: 'House # 14, St 2, Sundar Village, Raiwind Road',
    city: 'Lahore',
    emergencyContactName: 'Muhammad Arshad (Husband)',
    emergencyContactPhone: '0301-4829104',
    bloodGroup: 'B+',
    allergies: 'Penicillin allergy (skin rash)',
    chronicConditions: 'Mild Gestational Hypertension',
    medicalNotes: 'Primigravida, 32 weeks ANC checkups ongoing. Fetal movements good.',
    isMaternityPatient: true,
    registrationDate: '2026-02-10',
    status: 'active'
  },
  {
    id: 2,
    mrNumber: 'YMMC-000002',
    fullName: 'Maryam Fatima',
    guardianName: 'Hamza Rafique',
    guardianRelation: 'Husband',
    gender: 'Female',
    dateOfBirth: '1995-11-20',
    age: 30,
    cnic: '35202-1928374-4',
    phone: '0321-7654321',
    alternatePhone: '',
    address: 'Flat 4B, Eden Park Housing Scheme, Raiwind Road',
    city: 'Lahore',
    emergencyContactName: 'Hamza Rafique (Husband)',
    emergencyContactPhone: '0321-7654321',
    bloodGroup: 'O+',
    allergies: 'None reported',
    chronicConditions: 'History of previous Lower Segment C-Section in 2023',
    medicalNotes: 'G2P1, 24 weeks gestation. Regular antenatal monitoring recommended.',
    isMaternityPatient: true,
    registrationDate: '2026-03-01',
    status: 'active'
  },
  {
    id: 3,
    mrNumber: 'YMMC-000003',
    fullName: 'Muhammad Usman',
    guardianName: 'Bashir Ahmed',
    guardianRelation: 'Father',
    gender: 'Male',
    dateOfBirth: '1982-06-15',
    age: 44,
    cnic: '35201-5629183-1',
    phone: '0300-9871234',
    alternatePhone: '0345-1239876',
    address: 'Near Railway Station, Main Bazaar Raiwind City',
    city: 'Lahore',
    emergencyContactName: 'Bashir Ahmed (Father)',
    emergencyContactPhone: '0345-1239876',
    bloodGroup: 'A+',
    allergies: 'None',
    chronicConditions: 'Type 2 Diabetes Mellitus, Essential Hypertension',
    medicalNotes: 'On Metformin 500mg and Amlodipine 5mg. Regular fasting blood sugar monitoring.',
    isMaternityPatient: false,
    registrationDate: '2026-04-15',
    status: 'active'
  },
  {
    id: 4,
    mrNumber: 'YMMC-000004',
    fullName: 'Ayesha Siddiqua',
    guardianName: 'Usman Ghani',
    guardianRelation: 'Husband',
    gender: 'Female',
    dateOfBirth: '2001-08-09',
    age: 25,
    cnic: '35202-9812734-6',
    phone: '0334-5678901',
    alternatePhone: '',
    address: 'Mohalla Sheikhan, Manga Mandi, Multan Road',
    city: 'Lahore',
    emergencyContactName: 'Usman Ghani (Husband)',
    emergencyContactPhone: '0334-5678901',
    bloodGroup: 'AB+',
    allergies: 'Sulfa drugs',
    chronicConditions: 'Iron deficiency anemia (Hb 9.2 g/dL)',
    medicalNotes: 'G1P0, 18 weeks. Started on oral Iron and Folic acid supplements.',
    isMaternityPatient: true,
    registrationDate: '2026-06-20',
    status: 'active'
  },
  {
    id: 5,
    mrNumber: 'YMMC-000005',
    fullName: 'Baby Ayaan (Infant)',
    guardianName: 'Muhammad Rizwan',
    guardianRelation: 'Father',
    gender: 'Male',
    dateOfBirth: '2026-05-10',
    age: 0,
    cnic: '',
    phone: '0312-3456789',
    alternatePhone: '',
    address: 'Sector C, Bahria Orchard, Raiwind Road',
    city: 'Lahore',
    emergencyContactName: 'Muhammad Rizwan',
    emergencyContactPhone: '0312-3456789',
    bloodGroup: 'O+',
    allergies: 'None',
    chronicConditions: 'None',
    medicalNotes: 'Vaccinated up to 3 months. Came for routine growth check and colic pain.',
    isMaternityPatient: false,
    registrationDate: '2026-07-05',
    status: 'active'
  }
];

export const initialAppointments: Appointment[] = [
  {
    id: 1,
    patientId: 1,
    doctorId: 1,
    appointmentDate: '2026-08-24',
    appointmentTime: '10:30',
    appointmentType: 'Antenatal Checkup (ANC)',
    reason: '32 Weeks routine obstetric ultrasound review & BP evaluation',
    status: 'Confirmed',
    notes: 'Patient advised to bring previous scan report',
    tokenNumber: 1,
    createdAt: '2026-08-23 16:30:00'
  },
  {
    id: 2,
    patientId: 2,
    doctorId: 1,
    appointmentDate: '2026-08-24',
    appointmentTime: '11:15',
    appointmentType: 'Antenatal Checkup (ANC)',
    reason: '2nd Trimester routine follow-up and anomaly scan discussion',
    status: 'Scheduled',
    notes: 'Check blood sugar & Hb',
    tokenNumber: 2,
    createdAt: '2026-08-23 18:00:00'
  },
  {
    id: 3,
    patientId: 3,
    doctorId: 2,
    appointmentDate: '2026-08-24',
    appointmentTime: '11:45',
    appointmentType: 'Routine Consultation',
    reason: 'Blood sugar checkup & recurring headache complaint',
    status: 'Scheduled',
    notes: 'Check fasting glucose logs',
    tokenNumber: 3,
    createdAt: '2026-08-24 08:15:00'
  },
  {
    id: 4,
    patientId: 4,
    doctorId: 1,
    appointmentDate: '2026-08-25',
    appointmentTime: '10:00',
    appointmentType: 'Antenatal Checkup (ANC)',
    reason: 'Anemia follow up & dietary consultation',
    status: 'Scheduled',
    notes: 'Review CBC report',
    tokenNumber: 1,
    createdAt: '2026-08-22 14:00:00'
  },
  {
    id: 5,
    patientId: 5,
    doctorId: 2,
    appointmentDate: '2026-08-25',
    appointmentTime: '12:00',
    appointmentType: 'Routine Consultation',
    reason: 'Infant colic & 3-month immunization milestone review',
    status: 'Scheduled',
    notes: 'Pediatric weigh-in',
    tokenNumber: 2,
    createdAt: '2026-08-24 09:00:00'
  }
];

export const initialConsultations: Consultation[] = [
  {
    id: 1,
    patientId: 1,
    doctorId: 1,
    appointmentId: 1,
    visitDate: '2026-08-24',
    chiefComplaint: 'Mild lower back ache and lower limb swelling in evening',
    symptoms: 'Swelling in feet after standing, mild pelvic pressure, normal fetal kicks > 10 per 12 hours',
    vitals: {
      bpSystolic: 125,
      bpDiastolic: 82,
      pulseRate: 80,
      temperature: 98.4,
      weightKg: 68,
      heightCm: 160,
      bmi: 26.56,
      spO2: 99,
      bloodSugarRandom: 110
    },
    obstetricDetails: {
      isPregnant: true,
      gravida: 1,
      para: 0,
      abortions: 0,
      livingChildren: 0,
      lmp: '2026-01-10',
      edd: '2026-10-17',
      gestationalAgeWeeks: 32,
      fundalHeightCm: 32,
      fetalHeartRateBpm: 142,
      fetalPresentation: 'Cephalic',
      fetalMovement: 'Normal',
      ultrasoundFindings: 'Single live intrauterine fetus in cephalic presentation, adequate liquor (AFI 13cm), placenta fundoposterior Grade II maturity.',
      riskCategory: 'Low Risk',
      riskNotes: 'Normal singleton pregnancy progress.'
    },
    diagnosis: 'Primigravida at 32 Weeks Gestation with Mild Dependent Edema',
    icdCode: 'O26.8 - Pregnancy related conditions',
    clinicalFindings: 'No proteinuria on dipstick. Reflexes normal. Fetal heart sounds regular 142 bpm. No vaginal bleeding or leaking.',
    treatmentPlan: '1. Leg elevation while resting.\n2. Continue daily iron & calcium.\n3. Adequate water intake (2.5L/day).\n4. Repeat ultrasound at 36 weeks.',
    doctorNotes: 'Reassured patient regarding normal physiologic swelling. Return if severe headache or epigastric pain occurs.',
    followUpDate: '2026-09-07',
    prescriptionId: 1,
    createdAt: '2026-08-24 10:45:00'
  },
  {
    id: 2,
    patientId: 3,
    doctorId: 2,
    appointmentId: 3,
    visitDate: '2026-08-10',
    chiefComplaint: 'Occipital headache and increased thirst over past 10 days',
    symptoms: 'Polyuria, morning headache, feeling tired after meals',
    vitals: {
      bpSystolic: 145,
      bpDiastolic: 92,
      pulseRate: 84,
      temperature: 98.6,
      weightKg: 82,
      heightCm: 172,
      bmi: 27.72,
      spO2: 98,
      bloodSugarRandom: 195
    },
    diagnosis: 'Uncontrolled Type 2 Diabetes Mellitus & Stage 1 Essential Hypertension',
    icdCode: 'E11.9 / I10',
    clinicalFindings: 'Bilateral pedal pulses palpable. Heart sounds dual, no murmur. Chest clear.',
    treatmentPlan: 'Adjust Metformin dosage to 1000mg BD. Add Amlodipine 5mg OD. Advise 30 min daily brisk walk and low carbohydrate diet.',
    doctorNotes: 'HbA1c test requested. Maintain daily home blood sugar log.',
    followUpDate: '2026-08-31',
    prescriptionId: 2,
    createdAt: '2026-08-10 12:15:00'
  }
];

export const initialPrescriptions: Prescription[] = [
  {
    id: 1,
    prescriptionNumber: 'RX-2026-000001',
    patientId: 1,
    doctorId: 1,
    consultationId: 1,
    prescriptionDate: '2026-08-24',
    diagnosis: 'Antenatal Care - 32 Weeks Gestation',
    items: [
      {
        id: 'rx-item-1',
        medicineId: 5,
        medicineName: 'Folvite / Folic Acid + Iron 5mg',
        dosage: '1 Tablet',
        frequency: 'Once daily (OD)',
        duration: '30 days',
        route: 'Oral',
        instructions: 'After meals',
        quantityToDispense: 30
      },
      {
        id: 'rx-item-2',
        medicineId: 6,
        medicineName: 'Caltrate-D Plus (Calcium + Vitamin D)',
        dosage: '1 Tablet',
        frequency: 'Twice daily (BD)',
        duration: '30 days',
        route: 'Oral',
        instructions: 'After meals',
        quantityToDispense: 60
      },
      {
        id: 'rx-item-3',
        medicineId: 1,
        medicineName: 'Panadol 500mg (Paracetamol)',
        dosage: '1 Tablet',
        frequency: 'As needed (SOS/PRN)',
        duration: '5 days',
        route: 'Oral',
        instructions: 'After meals',
        quantityToDispense: 10
      }
    ],
    generalAdvice: 'Drink 8-10 glasses of water daily. Walk 20 minutes in the morning and evening. Avoid lifting heavy weights.',
    dietaryRestrictions: 'Increase fresh milk, dates, eggs, and green leafy vegetables. Limit excess table salt.',
    followUpDate: '2026-09-07',
    isDispensed: true,
    createdAt: '2026-08-24 10:50:00'
  },
  {
    id: 2,
    prescriptionNumber: 'RX-2026-000002',
    patientId: 3,
    doctorId: 2,
    consultationId: 2,
    prescriptionDate: '2026-08-10',
    diagnosis: 'Type 2 Diabetes & Hypertension',
    items: [
      {
        id: 'rx-item-4',
        medicineId: 8,
        medicineName: 'Glucophage 500mg (Metformin HCl)',
        dosage: '1 Tablet',
        frequency: 'Twice daily (BD)',
        duration: '30 days',
        route: 'Oral',
        instructions: 'With food',
        quantityToDispense: 60
      },
      {
        id: 'rx-item-5',
        medicineId: 9,
        medicineName: 'Norvasc 5mg (Amlodipine Besylate)',
        dosage: '1 Tablet',
        frequency: 'Once daily (OD)',
        duration: '30 days',
        route: 'Oral',
        instructions: 'Before meals',
        quantityToDispense: 30
      }
    ],
    generalAdvice: 'Maintain strict salt restriction. Daily 30 min brisk walk. Record fasting blood sugar 3 times a week.',
    dietaryRestrictions: 'Strictly avoid sugar, sugary drinks, bakery items, and deep fried foods.',
    followUpDate: '2026-08-31',
    isDispensed: true,
    createdAt: '2026-08-10 12:20:00'
  }
];

export const initialSuppliers: Supplier[] = [
  {
    id: 1,
    name: 'Lahore Pharma Distributors',
    companyName: 'LPD Pharma Pvt Ltd',
    phone: '042-37210984',
    email: 'sales@lpdpharma.com',
    address: 'Medicine Market, Circular Road, Lahore',
    city: 'Lahore',
    ntnNumber: '1982734-9',
    contactPerson: 'Mian Tariq (Distributor Head)',
    notes: 'Authorized distributor for GSK, Getz Pharma, Abbott, Searle',
    isActive: true
  },
  {
    id: 2,
    name: 'Sundar Medical Supplies & Surgicals',
    companyName: 'Sundar Surgico',
    phone: '0300-4123890',
    email: 'info@sundarsurgico.pk',
    address: 'Sundar Industrial Estate Road, Raiwind, Lahore',
    city: 'Lahore',
    ntnNumber: '2819203-1',
    contactPerson: 'Rana Zulfiqar',
    notes: 'Supplier for IV cannulas, syringes, IV drip sets, cotton, obstetric disposables',
    isActive: true
  }
];

export const initialMedicines: Medicine[] = [
  {
    id: 1,
    code: 'MED-001',
    name: 'Panadol 500mg Tablets',
    genericName: 'Paracetamol',
    brandName: 'Panadol',
    category: 'Analgesics & Antipyretics',
    dosageForm: 'Tablet',
    strength: '500mg',
    manufacturer: 'GSK Pakistan',
    storageLocation: 'Rack A-01',
    minStockLevel: 50,
    totalStock: 380,
    unit: 'Tablets',
    description: 'First-line antipyretic and analgesic safe in pregnancy',
    requiresPrescription: false,
    batches: [
      {
        id: 101,
        medicineId: 1,
        batchNumber: 'PND-2025-084',
        expiryDate: '2027-06-30',
        purchasePrice: 2.10,
        salePrice: 3.00,
        quantity: 200,
        receivedQuantity: 300,
        supplierId: 1,
        receivedDate: '2025-11-10',
        status: 'active'
      },
      {
        id: 102,
        medicineId: 1,
        batchNumber: 'PND-2026-019',
        expiryDate: '2028-02-28',
        purchasePrice: 2.20,
        salePrice: 3.00,
        quantity: 180,
        receivedQuantity: 200,
        supplierId: 1,
        receivedDate: '2026-02-15',
        status: 'active'
      }
    ]
  },
  {
    id: 2,
    code: 'MED-002',
    name: 'Augmentin 625mg Tablets',
    genericName: 'Co-Amoxiclav (Amoxicillin + Clavulanic Acid)',
    brandName: 'Augmentin',
    category: 'Antibiotics',
    dosageForm: 'Tablet',
    strength: '625mg',
    manufacturer: 'GSK Pakistan',
    storageLocation: 'Rack A-03',
    minStockLevel: 20,
    totalStock: 85,
    unit: 'Tablets',
    description: 'Broad-spectrum antibiotic for respiratory, ENT, UTI, and postpartum infections',
    requiresPrescription: true,
    batches: [
      {
        id: 103,
        medicineId: 2,
        batchNumber: 'AUG-2025-412',
        expiryDate: '2027-04-15',
        purchasePrice: 28.50,
        salePrice: 35.00,
        quantity: 85,
        receivedQuantity: 120,
        supplierId: 1,
        receivedDate: '2026-01-12',
        status: 'active'
      }
    ]
  },
  {
    id: 3,
    code: 'MED-003',
    name: 'Cefspan 400mg Capsules',
    genericName: 'Cefixime',
    brandName: 'Cefspan',
    category: 'Antibiotics',
    dosageForm: 'Capsule',
    strength: '400mg',
    manufacturer: 'Sami Pharmaceuticals',
    storageLocation: 'Rack A-04',
    minStockLevel: 15,
    totalStock: 45,
    unit: 'Capsules',
    description: 'Third-generation cephalosporin for severe urinary tract & systemic infections',
    requiresPrescription: true,
    batches: [
      {
        id: 104,
        medicineId: 3,
        batchNumber: 'CFS-2025-110',
        expiryDate: '2027-08-30',
        purchasePrice: 52.00,
        salePrice: 65.00,
        quantity: 45,
        receivedQuantity: 60,
        supplierId: 1,
        receivedDate: '2026-02-01',
        status: 'active'
      }
    ]
  },
  {
    id: 4,
    code: 'MED-004',
    name: 'Gravinate Tablets 50mg',
    genericName: 'Dimenhydrinate',
    brandName: 'Gravinate',
    category: 'Gynecology & Obstetrics',
    dosageForm: 'Tablet',
    strength: '50mg',
    manufacturer: 'Searle Company Limited',
    storageLocation: 'Rack B-01',
    minStockLevel: 25,
    totalStock: 110,
    unit: 'Tablets',
    description: 'Anti-emetic for hyperemesis gravidarum and pregnancy morning sickness',
    requiresPrescription: false,
    batches: [
      {
        id: 105,
        medicineId: 4,
        batchNumber: 'GRV-2025-901',
        expiryDate: '2027-11-20',
        purchasePrice: 6.50,
        salePrice: 9.00,
        quantity: 110,
        receivedQuantity: 150,
        supplierId: 1,
        receivedDate: '2026-03-05',
        status: 'active'
      }
    ]
  },
  {
    id: 5,
    code: 'MED-005',
    name: 'Folvite / Folic Acid 5mg Tablets',
    genericName: 'Folic Acid',
    brandName: 'Folvite',
    category: 'Vitamins & Supplements',
    dosageForm: 'Tablet',
    strength: '5mg',
    manufacturer: 'Wyeth / Pfizer',
    storageLocation: 'Rack B-02',
    minStockLevel: 50,
    totalStock: 420,
    unit: 'Tablets',
    description: 'Essential neural tube defect prevention supplement during pregnancy',
    requiresPrescription: false,
    batches: [
      {
        id: 106,
        medicineId: 5,
        batchNumber: 'FOL-2026-004',
        expiryDate: '2028-01-31',
        purchasePrice: 1.20,
        salePrice: 2.00,
        quantity: 420,
        receivedQuantity: 500,
        supplierId: 1,
        receivedDate: '2026-04-10',
        status: 'active'
      }
    ]
  },
  {
    id: 6,
    code: 'MED-006',
    name: 'Caltrate-D Plus Tablets',
    genericName: 'Calcium Carbonate + Vitamin D3 + Minerals',
    brandName: 'Caltrate-D',
    category: 'Vitamins & Supplements',
    dosageForm: 'Tablet',
    strength: '600mg / 400IU',
    manufacturer: 'GSK Consumer Healthcare',
    storageLocation: 'Rack B-03',
    minStockLevel: 30,
    totalStock: 140,
    unit: 'Tablets',
    description: 'Maternal calcium & bone density maintenance during antenatal and lactation',
    requiresPrescription: false,
    batches: [
      {
        id: 107,
        medicineId: 6,
        batchNumber: 'CLT-2025-334',
        expiryDate: '2027-09-15',
        purchasePrice: 12.00,
        salePrice: 16.00,
        quantity: 140,
        receivedQuantity: 200,
        supplierId: 1,
        receivedDate: '2026-01-18',
        status: 'active'
      }
    ]
  },
  {
    id: 7,
    code: 'MED-007',
    name: 'Syntocinon (Oxytocin) 5 IU Injection',
    genericName: 'Oxytocin',
    brandName: 'Syntocinon',
    category: 'Gynecology & Obstetrics',
    dosageForm: 'Injection / Ampoule',
    strength: '5 IU / 1ml',
    manufacturer: 'Novartis / Sandoz',
    storageLocation: 'Refrigerator (2°C - 8°C)',
    minStockLevel: 20,
    totalStock: 35,
    unit: 'Vials',
    description: 'Induction of labor and postpartum hemorrhage (PPH) active management',
    requiresPrescription: true,
    batches: [
      {
        id: 108,
        medicineId: 7,
        batchNumber: 'OXY-2026-077',
        expiryDate: '2027-03-31',
        purchasePrice: 45.00,
        salePrice: 60.00,
        quantity: 35,
        receivedQuantity: 50,
        supplierId: 1,
        receivedDate: '2026-05-01',
        status: 'active'
      }
    ]
  },
  {
    id: 8,
    code: 'MED-008',
    name: 'Glucophage 500mg Tablets',
    genericName: 'Metformin Hydrochloride',
    brandName: 'Glucophage',
    category: 'Gastrointestinal',
    dosageForm: 'Tablet',
    strength: '500mg',
    manufacturer: 'Merck Serono',
    storageLocation: 'Rack C-01',
    minStockLevel: 30,
    totalStock: 190,
    unit: 'Tablets',
    description: 'Type 2 Diabetes Mellitus & Polycystic Ovarian Syndrome (PCOS) management',
    requiresPrescription: true,
    batches: [
      {
        id: 109,
        medicineId: 8,
        batchNumber: 'GLU-2025-612',
        expiryDate: '2027-10-31',
        purchasePrice: 4.80,
        salePrice: 7.00,
        quantity: 190,
        receivedQuantity: 250,
        supplierId: 1,
        receivedDate: '2026-02-20',
        status: 'active'
      }
    ]
  },
  {
    id: 9,
    code: 'MED-009',
    name: 'Norvasc 5mg Tablets',
    genericName: 'Amlodipine Besylate',
    brandName: 'Norvasc',
    category: 'Cardiovascular',
    dosageForm: 'Tablet',
    strength: '5mg',
    manufacturer: 'Pfizer Pakistan',
    storageLocation: 'Rack C-02',
    minStockLevel: 25,
    totalStock: 95,
    unit: 'Tablets',
    description: 'Antihypertensive calcium channel blocker for chronic hypertension',
    requiresPrescription: true,
    batches: [
      {
        id: 110,
        medicineId: 9,
        batchNumber: 'NRV-2025-221',
        expiryDate: '2027-05-30',
        purchasePrice: 11.50,
        salePrice: 15.00,
        quantity: 95,
        receivedQuantity: 120,
        supplierId: 1,
        receivedDate: '2026-01-25',
        status: 'active'
      }
    ]
  },
  {
    id: 10,
    code: 'MED-010',
    name: 'Ponstan Forte 500mg Tablets',
    genericName: 'Mefenamic Acid',
    brandName: 'Ponstan',
    category: 'Analgesics & Antipyretics',
    dosageForm: 'Tablet',
    strength: '500mg',
    manufacturer: 'Pfizer Pakistan',
    storageLocation: 'Rack A-02',
    minStockLevel: 30,
    totalStock: 12, // LOW STOCK ALERT DEMO
    unit: 'Tablets',
    description: 'Postoperative and post-delivery pain relief, dysmenorrhea management',
    requiresPrescription: true,
    batches: [
      {
        id: 111,
        medicineId: 10,
        batchNumber: 'PNS-2025-099',
        expiryDate: '2026-10-31', // EXPIRING SOON DEMO
        purchasePrice: 7.20,
        salePrice: 10.00,
        quantity: 12,
        receivedQuantity: 100,
        supplierId: 1,
        receivedDate: '2025-10-15',
        status: 'expiring_soon'
      }
    ]
  },
  {
    id: 11,
    code: 'MED-011',
    name: 'Normal Saline 0.9% IV Infusion 1000ml',
    genericName: 'Sodium Chloride 0.9% w/v',
    brandName: 'Normal Saline (Otsuka)',
    category: 'IV Fluids & Injections',
    dosageForm: 'IV Infusion',
    strength: '1000ml',
    manufacturer: 'Otsuka Pakistan Ltd',
    storageLocation: 'IV Storage Shelf D',
    minStockLevel: 20,
    totalStock: 65,
    unit: 'Bottles',
    description: 'Isotonic IV fluid for rehydration, intrapartum & surgical maintenance',
    requiresPrescription: true,
    batches: [
      {
        id: 112,
        medicineId: 11,
        batchNumber: 'NS-2025-881',
        expiryDate: '2028-06-30',
        purchasePrice: 85.00,
        salePrice: 110.00,
        quantity: 65,
        receivedQuantity: 100,
        supplierId: 2,
        receivedDate: '2026-03-01',
        status: 'active'
      }
    ]
  },
  {
    id: 12,
    code: 'MED-012',
    name: 'Risek 20mg Capsules',
    genericName: 'Omeprazole',
    brandName: 'Risek',
    category: 'Gastrointestinal',
    dosageForm: 'Capsule',
    strength: '20mg',
    manufacturer: 'Getz Pharma',
    storageLocation: 'Rack B-04',
    minStockLevel: 25,
    totalStock: 160,
    unit: 'Capsules',
    description: 'Proton pump inhibitor for GERD, gastric acidity, and ulcer prophylaxis',
    requiresPrescription: false,
    batches: [
      {
        id: 113,
        medicineId: 12,
        batchNumber: 'RSK-2026-042',
        expiryDate: '2027-12-31',
        purchasePrice: 16.00,
        salePrice: 22.00,
        quantity: 160,
        receivedQuantity: 200,
        supplierId: 1,
        receivedDate: '2026-04-05',
        status: 'active'
      }
    ]
  }
];

export const initialPurchases: Purchase[] = [
  {
    id: 1,
    purchaseInvoiceNumber: 'PUR-2026-000001',
    supplierId: 1,
    supplierInvoiceNumber: 'LPD-99824',
    purchaseDate: '2026-04-10',
    items: [
      {
        id: 'pur-item-1',
        medicineId: 5,
        medicineName: 'Folvite / Folic Acid 5mg',
        batchNumber: 'FOL-2026-004',
        expiryDate: '2028-01-31',
        quantity: 500,
        purchasePrice: 1.20,
        salePrice: 2.00,
        total: 600
      },
      {
        id: 'pur-item-2',
        medicineId: 12,
        medicineName: 'Risek 20mg Capsules',
        batchNumber: 'RSK-2026-042',
        expiryDate: '2027-12-31',
        quantity: 200,
        purchasePrice: 16.00,
        salePrice: 22.00,
        total: 3200
      }
    ],
    subtotal: 3800,
    tax: 0,
    discount: 100,
    totalAmount: 3700,
    paidAmount: 3700,
    paymentStatus: 'Paid',
    paymentMethod: 'Bank Transfer',
    notes: 'Delivered in good condition with cold chain for injection items',
    receivedBy: 'Sana Javed (Pharmacist)',
    createdAt: '2026-04-10 11:30:00'
  }
];

export const initialPharmacySales: PharmacySale[] = [
  {
    id: 1,
    invoiceNumber: 'PH-2026-000001',
    patientId: 1,
    customerName: 'Zainab Bibi',
    customerPhone: '0301-4829104',
    prescriptionId: 1,
    saleDate: '2026-08-24 11:00:00',
    items: [
      {
        id: 'sale-item-1',
        medicineId: 5,
        batchId: 106,
        medicineName: 'Folvite / Folic Acid 5mg',
        batchNumber: 'FOL-2026-004',
        expiryDate: '2028-01-31',
        unitPrice: 2.00,
        quantity: 30,
        total: 60.00
      },
      {
        id: 'sale-item-2',
        medicineId: 6,
        batchId: 107,
        medicineName: 'Caltrate-D Plus Tablets',
        batchNumber: 'CLT-2025-334',
        expiryDate: '2027-09-15',
        unitPrice: 16.00,
        quantity: 60,
        total: 960.00
      },
      {
        id: 'sale-item-3',
        medicineId: 1,
        batchId: 101,
        medicineName: 'Panadol 500mg Tablets',
        batchNumber: 'PND-2025-084',
        expiryDate: '2027-06-30',
        unitPrice: 3.00,
        quantity: 10,
        total: 30.00
      }
    ],
    subtotal: 1050.00,
    discountAmount: 50.00,
    discountPercentage: 4.76,
    taxAmount: 0,
    grandTotal: 1000.00,
    amountPaid: 1000.00,
    changeAmount: 0,
    paymentMethod: 'Cash',
    soldBy: 'Sana Javed (Pharmacist)',
    notes: 'Prescription RX-2026-000001 fully dispensed',
    createdAt: '2026-08-24 11:05:00'
  },
  {
    id: 2,
    invoiceNumber: 'PH-2026-000002',
    customerName: 'Walk-in Customer (Khalid)',
    customerPhone: '0321-9988776',
    saleDate: '2026-08-24 09:30:00',
    items: [
      {
        id: 'sale-item-4',
        medicineId: 1,
        batchId: 101,
        medicineName: 'Panadol 500mg Tablets',
        batchNumber: 'PND-2025-084',
        expiryDate: '2027-06-30',
        unitPrice: 3.00,
        quantity: 20,
        total: 60.00
      },
      {
        id: 'sale-item-5',
        medicineId: 12,
        batchId: 113,
        medicineName: 'Risek 20mg Capsules',
        batchNumber: 'RSK-2026-042',
        expiryDate: '2027-12-31',
        unitPrice: 22.00,
        quantity: 14,
        total: 308.00
      }
    ],
    subtotal: 368.00,
    discountAmount: 18.00,
    discountPercentage: 4.89,
    taxAmount: 0,
    grandTotal: 350.00,
    amountPaid: 500.00,
    changeAmount: 150.00,
    paymentMethod: 'Cash',
    soldBy: 'Sana Javed (Pharmacist)',
    createdAt: '2026-08-24 09:35:00'
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: 1,
    invoiceNumber: 'INV-2026-000001',
    patientId: 1,
    doctorId: 1,
    invoiceDate: '2026-08-24',
    dueDate: '2026-08-24',
    items: [
      {
        id: 'inv-item-1',
        category: 'Consultation Fee',
        description: 'Specialist ANC Consultation - Dr. Yasmeen Akhtar',
        quantity: 1,
        unitPrice: 1500,
        total: 1500
      },
      {
        id: 'inv-item-2',
        category: 'Ultrasound / Radiology',
        description: '3rd Trimester Obstetric Color Doppler & Biophysical Profile Scan',
        quantity: 1,
        unitPrice: 2500,
        total: 2500
      }
    ],
    subtotal: 4000,
    discountAmount: 500,
    taxAmount: 0,
    grandTotal: 3500,
    paidAmount: 3500,
    balanceDue: 0,
    status: 'Paid',
    paymentMethod: 'Cash',
    payments: [
      {
        id: 'pay-1',
        date: '2026-08-24 11:15:00',
        amount: 3500,
        paymentMethod: 'Cash',
        receivedBy: 'Farhan Ali (Receptionist)',
        notes: 'Full payment received at front desk'
      }
    ],
    notes: 'Consultation and Ultrasound service invoice',
    createdBy: 'Farhan Ali (Receptionist)',
    createdAt: '2026-08-24 11:10:00'
  },
  {
    id: 2,
    invoiceNumber: 'INV-2026-000002',
    patientId: 2,
    doctorId: 1,
    invoiceDate: '2026-08-20',
    dueDate: '2026-08-20',
    items: [
      {
        id: 'inv-item-3',
        category: 'Consultation Fee',
        description: 'Obstetrics OPD Consultation - Dr. Yasmeen Akhtar',
        quantity: 1,
        unitPrice: 1500,
        total: 1500
      },
      {
        id: 'inv-item-4',
        category: 'Laboratory Tests',
        description: 'Complete Blood Count (CBC) + Blood Grouping + Viral Screening (HBsAg/HCV)',
        quantity: 1,
        unitPrice: 1800,
        total: 1800
      }
    ],
    subtotal: 3300,
    discountAmount: 300,
    taxAmount: 0,
    grandTotal: 3000,
    paidAmount: 3000,
    balanceDue: 0,
    status: 'Paid',
    paymentMethod: 'JazzCash',
    payments: [
      {
        id: 'pay-2',
        date: '2026-08-20 12:30:00',
        amount: 3000,
        paymentMethod: 'JazzCash',
        transactionRef: 'JC-987123984',
        receivedBy: 'Bilal Khan (Accountant)',
        notes: 'Paid via JazzCash QR'
      }
    ],
    notes: 'Laboratory & Consultation package',
    createdBy: 'Farhan Ali (Receptionist)',
    createdAt: '2026-08-20 12:20:00'
  },
  {
    id: 3,
    invoiceNumber: 'INV-2026-000003',
    patientId: 3,
    doctorId: 2,
    invoiceDate: '2026-08-10',
    dueDate: '2026-08-10',
    items: [
      {
        id: 'inv-item-5',
        category: 'Consultation Fee',
        description: 'General Physician Consultation - Dr. Tariq Mahmood',
        quantity: 1,
        unitPrice: 1000,
        total: 1000
      },
      {
        id: 'inv-item-6',
        category: 'Laboratory Tests',
        description: 'Fasting Blood Sugar (FBS) + Lipid Profile + Serum Creatinine',
        quantity: 1,
        unitPrice: 1400,
        total: 1400
      }
    ],
    subtotal: 2400,
    discountAmount: 200,
    taxAmount: 0,
    grandTotal: 2200,
    paidAmount: 1500,
    balanceDue: 700,
    status: 'Partially Paid',
    paymentMethod: 'Cash',
    payments: [
      {
        id: 'pay-3',
        date: '2026-08-10 12:45:00',
        amount: 1500,
        paymentMethod: 'Cash',
        receivedBy: 'Farhan Ali (Receptionist)',
        notes: 'Partial payment received. Balance ₨ 700 due on next visit.'
      }
    ],
    notes: 'Follow up balance pending',
    createdBy: 'Farhan Ali (Receptionist)',
    createdAt: '2026-08-10 12:40:00'
  }
];

export const initialExpenses: Expense[] = [
  {
    id: 1,
    expenseNumber: 'EXP-2026-000001',
    category: 'Electricity / WAPDA',
    description: 'LESCO Commercial Electricity Bill for Hospital Building (July 2026)',
    amount: 68500,
    expenseDate: '2026-08-05',
    paymentMethod: 'Bank Transfer',
    paidTo: 'LESCO WAPDA',
    addedBy: 'Bilal Khan (Accountant)',
    voucherNumber: 'V-2026-0801',
    notes: 'Paid via Habib Bank Limited corporate portal',
    createdAt: '2026-08-05 10:00:00'
  },
  {
    id: 2,
    expenseNumber: 'EXP-2026-000002',
    category: 'Oxygen Cylinders',
    description: 'Refill of 4x 240 cu.ft Medical Grade Oxygen Cylinders for Labor Room & OT',
    amount: 14000,
    expenseDate: '2026-08-12',
    paymentMethod: 'Cash',
    paidTo: 'Pakistan Oxygen Gas Services, Raiwind',
    addedBy: 'Bilal Khan (Accountant)',
    voucherNumber: 'V-2026-0802',
    notes: 'Delivered to OT storage with test certificates',
    createdAt: '2026-08-12 14:15:00'
  },
  {
    id: 3,
    expenseNumber: 'EXP-2026-000003',
    category: 'Generator Fuel / Diesel',
    description: '150 Liters Diesel for 50kVA Standby Generator backup power',
    amount: 42000,
    expenseDate: '2026-08-18',
    paymentMethod: 'Cash',
    paidTo: 'PSO Petrol Pump, Sundar Bypass',
    addedBy: 'Farhan Ali (Receptionist)',
    voucherNumber: 'V-2026-0803',
    notes: 'Tank topped up for uninterrupted power during deliveries',
    createdAt: '2026-08-18 16:30:00'
  },
  {
    id: 4,
    expenseNumber: 'EXP-2026-000004',
    category: 'Hospital Cleaning & Sanitation',
    description: 'Hospital Grade Disinfectants, Surgical Spirit, Hand Rubs, Autoclave Pouches',
    amount: 18500,
    expenseDate: '2026-08-22',
    paymentMethod: 'Cash',
    paidTo: 'Al-Madina Surgico & Hygiene',
    addedBy: 'Bilal Khan (Accountant)',
    voucherNumber: 'V-2026-0804',
    notes: 'Monthly infection control supply',
    createdAt: '2026-08-22 11:20:00'
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 1,
    timestamp: '2026-08-24 08:00:00',
    userId: 4,
    userName: 'Farhan Ali',
    userRole: 'Receptionist',
    action: 'LOGIN',
    module: 'AUTH',
    description: 'User logged in successfully from front desk workstation',
    ipAddress: '127.0.0.1 (Localhost)'
  },
  {
    id: 2,
    timestamp: '2026-08-24 08:30:00',
    userId: 2,
    userName: 'Dr. Yasmeen Akhtar',
    userRole: 'Doctor',
    action: 'LOGIN',
    module: 'AUTH',
    description: 'Doctor logged in from OPD Consultation Room 1',
    ipAddress: '127.0.0.1 (Localhost)'
  },
  {
    id: 3,
    timestamp: '2026-08-24 10:45:00',
    userId: 2,
    userName: 'Dr. Yasmeen Akhtar',
    userRole: 'Doctor',
    action: 'CREATE',
    module: 'CONSULTATIONS',
    description: 'Created Antenatal Consultation for patient Zainab Bibi (MR: YMMC-000001)',
    ipAddress: '127.0.0.1 (Localhost)'
  },
  {
    id: 4,
    timestamp: '2026-08-24 10:50:00',
    userId: 2,
    userName: 'Dr. Yasmeen Akhtar',
    userRole: 'Doctor',
    action: 'CREATE',
    module: 'PRESCRIPTIONS',
    description: 'Generated Prescription RX-2026-000001 with 3 medicines for Zainab Bibi',
    ipAddress: '127.0.0.1 (Localhost)'
  },
  {
    id: 5,
    timestamp: '2026-08-24 11:05:00',
    userId: 5,
    userName: 'Sana Javed',
    userRole: 'Pharmacist',
    action: 'DISPENSE',
    module: 'PHARMACY',
    description: 'Dispensed Pharmacy Sale PH-2026-000001 (₨ 1,000) for Zainab Bibi. Stock automatically deducted.',
    ipAddress: '127.0.0.1 (Localhost)'
  },
  {
    id: 6,
    timestamp: '2026-08-24 11:15:00',
    userId: 4,
    userName: 'Farhan Ali',
    userRole: 'Receptionist',
    action: 'BILLING',
    module: 'BILLING',
    description: 'Created and received payment for Invoice INV-2026-000001 (₨ 3,500)',
    ipAddress: '127.0.0.1 (Localhost)'
  }
];
