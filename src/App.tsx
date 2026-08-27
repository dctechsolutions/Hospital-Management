import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { DashboardView } from './components/dashboard/DashboardView';
import { PatientListView } from './components/patients/PatientListView';
import { PatientProfileView } from './components/patients/PatientProfileView';
import { PatientFormModal } from './components/patients/PatientFormModal';
import { AppointmentsView } from './components/appointments/AppointmentsView';
import { AppointmentFormModal } from './components/appointments/AppointmentFormModal';
import { ConsultationListView } from './components/consultations/ConsultationListView';
import { ConsultationFormModal } from './components/consultations/ConsultationFormModal';
import { PrescriptionListView } from './components/prescriptions/PrescriptionListView';
import { PrescriptionFormModal } from './components/prescriptions/PrescriptionFormModal';
import { PrescriptionPrintModal } from './components/prescriptions/PrescriptionPrintModal';
import { MedicineListView } from './components/pharmacy/MedicineListView';
import { PharmacyPOSView } from './components/pharmacy/PharmacyPOSView';
import { MedicineFormModal } from './components/pharmacy/MedicineFormModal';
import { BatchFormModal } from './components/pharmacy/BatchFormModal';
import { StockAdjustmentModal } from './components/pharmacy/StockAdjustmentModal';
import { BillingListView } from './components/billing/BillingListView';
import { InvoiceFormModal } from './components/billing/InvoiceFormModal';
import { InvoicePrintModal } from './components/billing/InvoicePrintModal';
import { LabOrdersView } from './components/laboratory/LabOrdersView';
import { LabOrderFormModal } from './components/laboratory/LabOrderFormModal';
import { LabReportPrintModal } from './components/laboratory/LabReportPrintModal';
import { StaffRosterView } from './components/staff/StaffRosterView';
import { HospitalSettingsView } from './components/settings/HospitalSettingsView';
import { ExpensesView } from './components/expenses/ExpensesView';
import { ReportsView } from './components/reports/ReportsView';
import { BackupRestoreView } from './components/backup/BackupRestoreView';
import { i18n } from './services/i18n';

import { Patient, Appointment, Consultation, Prescription, Invoice, LabOrder, Medicine, MedicineBatch, User, HospitalSettings, UserRole } from './types';
import { dbStore } from './services/dbStore';

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(() => dbStore.getCurrentUser());
  const [settings, setSettings] = useState<HospitalSettings>(() => dbStore.getSettings());
  const [, setLang] = useState(() => i18n.getLanguage());

  React.useEffect(() => {
    return i18n.subscribe(newLang => setLang(newLang));
  }, []);

  // Selected Patient Profile modal/view
  const [activePatientId, setActivePatientId] = useState<number | null>(null);

  // Modals state
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [patientToEdit, setPatientToEdit] = useState<Patient | undefined>(undefined);

  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [appointmentPatientId, setAppointmentPatientId] = useState<number | undefined>(undefined);

  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationPatientId, setConsultationPatientId] = useState<number | undefined>(undefined);
  const [consultationAppointmentId, setConsultationAppointmentId] = useState<number | undefined>(undefined);

  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
  const [prescriptionPatientId, setPrescriptionPatientId] = useState<number | undefined>(undefined);
  const [prescriptionConsultationId, setPrescriptionConsultationId] = useState<number | undefined>(undefined);
  const [printPrescriptionId, setPrintPrescriptionId] = useState<number | null>(null);

  const [isMedicineModalOpen, setIsMedicineModalOpen] = useState(false);
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [batchMedicineId, setBatchMedicineId] = useState<number | undefined>(undefined);
  const [adjustBatchId, setAdjustBatchId] = useState<number | null>(null);

  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [invoicePatientId, setInvoicePatientId] = useState<number | undefined>(undefined);
  const [printInvoiceId, setPrintInvoiceId] = useState<number | null>(null);

  const [isLabOrderModalOpen, setIsLabOrderModalOpen] = useState(false);
  const [labOrderPatientId, setLabOrderPatientId] = useState<number | undefined>(undefined);
  const [printLabOrderId, setPrintLabOrderId] = useState<number | null>(null);

  // Navigation handlers
  const handleOpenNewPatient = () => {
    setPatientToEdit(undefined);
    setIsPatientModalOpen(true);
  };

  const handleEditPatient = (p: Patient) => {
    setPatientToEdit(p);
    setIsPatientModalOpen(true);
  };

  const handleViewPatient = (patientId: number) => {
    setActivePatientId(patientId);
  };

  const handleOpenNewAppointment = (patientId?: number) => {
    setAppointmentPatientId(patientId);
    setIsAppointmentModalOpen(true);
  };

  const handleStartConsultation = (appointmentId: number, patientId: number) => {
    setConsultationAppointmentId(appointmentId);
    setConsultationPatientId(patientId);
    setIsConsultationModalOpen(true);
  };

  const handleOpenNewConsultation = (patientId?: number) => {
    setConsultationPatientId(patientId);
    setConsultationAppointmentId(undefined);
    setIsConsultationModalOpen(true);
  };

  const handleOpenNewPrescription = (patientId?: number, consultationId?: number) => {
    setPrescriptionPatientId(patientId);
    setPrescriptionConsultationId(consultationId);
    setIsPrescriptionModalOpen(true);
  };

  const handleOpenNewInvoice = (patientId?: number) => {
    setInvoicePatientId(patientId);
    setIsInvoiceModalOpen(true);
  };

  const handleOpenNewLabOrder = (patientId?: number) => {
    setLabOrderPatientId(patientId);
    setIsLabOrderModalOpen(true);
  };

  const handleOpenAddBatch = (medicineId?: number) => {
    setBatchMedicineId(medicineId);
    setIsBatchModalOpen(true);
  };

  const handleOpenStockAdjustment = (batchId: number) => {
    setAdjustBatchId(batchId);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex font-sans antialiased text-slate-900">
      {/* Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={tab => {
          setCurrentTab(tab);
          setActivePatientId(null); // Return to standard view when clicking tab
        }}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        userRole={currentUser.role}
        onOpenNewPatient={handleOpenNewPatient}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
        {/* Top Navbar */}
        <Navbar
          currentUser={currentUser}
          settings={settings}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onSelectRole={(role: UserRole) => {
            const updatedUser = dbStore.setCurrentUserRole(role);
            setCurrentUser(updatedUser);
          }}
          onNavigate={tab => {
            setCurrentTab(tab);
            setActivePatientId(null);
          }}
          onOpenNewPatient={handleOpenNewPatient}
          onOpenNewAppointment={() => handleOpenNewAppointment()}
          onOpenPOS={() => {
            setCurrentTab('pos');
            setActivePatientId(null);
          }}
          onSelectPatient={p => setActivePatientId(p.id)}
        />

        {/* Dynamic Main Body */}
        <main className="flex-1 w-full overflow-y-auto">
          <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            {/* If a patient profile is actively open, show PatientProfileView */}
            {activePatientId ? (
              <PatientProfileView
                patientId={activePatientId}
                onBack={() => setActivePatientId(null)}
                onEditPatient={handleEditPatient}
                onOpenAppointment={handleOpenNewAppointment}
                onOpenConsultation={handleOpenNewConsultation}
                onOpenPrescription={handleOpenNewPrescription}
                onOpenInvoice={handleOpenNewInvoice}
                onOpenLabOrder={handleOpenNewLabOrder}
                onPrintPrescription={rxId => setPrintPrescriptionId(rxId)}
                onPrintInvoice={invId => setPrintInvoiceId(invId)}
                onPrintLabReport={labId => setPrintLabOrderId(labId)}
              />
            ) : (
              <>
                {currentTab === 'dashboard' && (
                  <DashboardView
                    onNavigate={tab => setCurrentTab(tab)}
                    onOpenNewPatient={handleOpenNewPatient}
                    onOpenNewAppointment={() => handleOpenNewAppointment()}
                    onOpenNewConsultation={() => handleOpenNewConsultation()}
                    onOpenNewInvoice={() => handleOpenNewInvoice()}
                    onViewPatient={handleViewPatient}
                  />
                )}

                {currentTab === 'patients' && (
                  <PatientListView
                    onOpenNewPatient={handleOpenNewPatient}
                    onViewPatient={handleViewPatient}
                    onEditPatient={handleEditPatient}
                    onBookAppointment={handleOpenNewAppointment}
                  />
                )}

                {currentTab === 'appointments' && (
                  <AppointmentsView
                    onOpenNewAppointment={() => handleOpenNewAppointment()}
                    onStartConsultation={handleStartConsultation}
                  />
                )}

                {currentTab === 'consultations' && (
                  <ConsultationListView
                    onOpenNewConsultation={() => handleOpenNewConsultation()}
                    onViewPatient={handleViewPatient}
                    onCreatePrescriptionForConsultation={(cId, pId) =>
                      handleOpenNewPrescription(pId, cId)
                    }
                  />
                )}

                {currentTab === 'prescriptions' && (
                  <PrescriptionListView
                    onOpenNewPrescription={() => handleOpenNewPrescription()}
                    onPrintPrescription={rxId => setPrintPrescriptionId(rxId)}
                    onViewPatient={handleViewPatient}
                  />
                )}

                {currentTab === 'pharmacy' && (
                  <MedicineListView
                    onOpenAddMedicine={() => setIsMedicineModalOpen(true)}
                    onOpenAddBatch={handleOpenAddBatch}
                    onOpenStockAdjustment={handleOpenStockAdjustment}
                  />
                )}

                {currentTab === 'pos' && <PharmacyPOSView />}

                {currentTab === 'billing' && (
                  <BillingListView
                    onOpenNewInvoice={() => handleOpenNewInvoice()}
                    onPrintInvoice={invId => setPrintInvoiceId(invId)}
                    onViewPatient={handleViewPatient}
                  />
                )}

                {currentTab === 'expenses' && <ExpensesView />}

                {currentTab === 'reports' && <ReportsView />}

                {currentTab === 'backup' && <BackupRestoreView />}

                {currentTab === 'laboratory' && (
                  <LabOrdersView
                    onOpenNewLabOrder={() => handleOpenNewLabOrder()}
                    onPrintLabReport={labId => setPrintLabOrderId(labId)}
                    onViewPatient={handleViewPatient}
                  />
                )}

                {currentTab === 'staff' && <StaffRosterView />}

                {currentTab === 'settings' && (
                  <HospitalSettingsView onSettingsUpdated={setSettings} />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* ================= MODAL DIALOGS ================= */}

      {/* 1. Patient Modal */}
      <PatientFormModal
        isOpen={isPatientModalOpen}
        onClose={() => setIsPatientModalOpen(false)}
        onSaved={p => {
          setIsPatientModalOpen(false);
          setActivePatientId(p.id);
        }}
        initialPatient={patientToEdit}
      />

      {/* 2. Appointment Modal */}
      <AppointmentFormModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        onSaved={() => {
          setIsAppointmentModalOpen(false);
        }}
        initialPatientId={appointmentPatientId}
      />

      {/* 3. Consultation Modal */}
      <ConsultationFormModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        onSaved={() => {
          setIsConsultationModalOpen(false);
        }}
        initialPatientId={consultationPatientId}
        initialAppointmentId={consultationAppointmentId}
      />

      {/* 4. Prescription Modal */}
      <PrescriptionFormModal
        isOpen={isPrescriptionModalOpen}
        onClose={() => setIsPrescriptionModalOpen(false)}
        onSaved={rx => {
          setIsPrescriptionModalOpen(false);
          setPrintPrescriptionId(rx.id); // Option to print immediately
        }}
        initialPatientId={prescriptionPatientId}
        initialConsultationId={prescriptionConsultationId}
      />

      {/* 5. Printable Prescription Modal */}
      <PrescriptionPrintModal
        isOpen={printPrescriptionId !== null}
        prescriptionId={printPrescriptionId || 0}
        onClose={() => setPrintPrescriptionId(null)}
      />

      {/* 6. Medicine Form Modal */}
      <MedicineFormModal
        isOpen={isMedicineModalOpen}
        onClose={() => setIsMedicineModalOpen(false)}
        onSaved={() => setIsMedicineModalOpen(false)}
      />

      {/* 7. Batch Form Modal */}
      <BatchFormModal
        isOpen={isBatchModalOpen}
        onClose={() => setIsBatchModalOpen(false)}
        onSaved={() => setIsBatchModalOpen(false)}
        initialMedicineId={batchMedicineId}
      />

      {/* 8. Stock Adjustment Modal */}
      <StockAdjustmentModal
        isOpen={adjustBatchId !== null}
        batchId={adjustBatchId || undefined}
        onClose={() => setAdjustBatchId(null)}
        onAdjusted={() => setAdjustBatchId(null)}
      />

      {/* 9. Invoice Modal */}
      <InvoiceFormModal
        isOpen={isInvoiceModalOpen}
        onClose={() => setIsInvoiceModalOpen(false)}
        onSaved={inv => {
          setIsInvoiceModalOpen(false);
          setPrintInvoiceId(inv.id);
        }}
        initialPatientId={invoicePatientId}
      />

      {/* 10. Printable Invoice Modal */}
      <InvoicePrintModal
        isOpen={printInvoiceId !== null}
        invoiceId={printInvoiceId || 0}
        onClose={() => setPrintInvoiceId(null)}
      />

      {/* 11. Lab Order Modal */}
      <LabOrderFormModal
        isOpen={isLabOrderModalOpen}
        onClose={() => setIsLabOrderModalOpen(false)}
        onSaved={order => {
          setIsLabOrderModalOpen(false);
          setPrintLabOrderId(order.id);
        }}
        initialPatientId={labOrderPatientId}
      />

      {/* 12. Printable Lab Report Modal */}
      <LabReportPrintModal
        isOpen={printLabOrderId !== null}
        orderId={printLabOrderId || 0}
        onClose={() => setPrintLabOrderId(null)}
      />
    </div>
  );
};

export default App;
