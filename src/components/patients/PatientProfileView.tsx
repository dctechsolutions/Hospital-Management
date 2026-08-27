import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  FileText,
  Receipt,
  Heart,
  Baby,
  Phone,
  MapPin,
  Clock,
  Printer,
  Plus,
  AlertCircle,
  Stethoscope,
  Pill,
  DollarSign
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Patient, Consultation, Prescription, Invoice } from '../../types';

interface PatientProfileViewProps {
  patientId: number;
  onBack: () => void;
  onOpenNewConsultation: (patientId: number) => void;
  onOpenNewAppointment: (patientId: number) => void;
  onOpenNewInvoice: (patientId: number) => void;
  onPrintPrescription: (prescriptionId: number) => void;
  onPrintInvoice: (invoiceId: number) => void;
}

export const PatientProfileView: React.FC<PatientProfileViewProps> = ({
  patientId,
  onBack,
  onOpenNewConsultation,
  onOpenNewAppointment,
  onOpenNewInvoice,
  onPrintPrescription,
  onPrintInvoice
}) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'consultations' | 'prescriptions' | 'billing'>('timeline');

  const patient = dbStore.getPatientById(patientId);
  const consultations = dbStore.getConsultationsByPatientId(patientId);
  const prescriptions = dbStore.getPrescriptionsByPatientId(patientId);
  const invoices = dbStore.getInvoicesByPatientId(patientId);
  const appointments = dbStore.getAppointments().filter(a => a.patientId === patientId);

  if (!patient) {
    return (
      <div className="p-8 text-center bg-white rounded-xl border border-slate-200">
        <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
        <h2 className="text-sm font-bold text-slate-800">Patient not found</h2>
        <button
          onClick={onBack}
          className="mt-3 px-4 py-1.5 bg-teal-600 text-white text-xs font-semibold rounded-lg"
        >
          Return to Patient List
        </button>
      </div>
    );
  }

  const getDoctorName = (docId: number) => {
    const d = dbStore.getDoctorById(docId);
    return d ? d.fullName : `Doctor #${docId}`;
  };

  const handlePrintSummary = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Patients</span>
        </button>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onOpenNewAppointment(patient.id)}
            className="flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer border border-slate-200"
          >
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <span>Book Appointment</span>
          </button>
          <button
            onClick={() => onOpenNewConsultation(patient.id)}
            className="flex items-center space-x-1.5 px-3 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-xs"
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>+ OPD / ANC Consultation</span>
          </button>
          <button
            onClick={() => onOpenNewInvoice(patient.id)}
            className="flex items-center space-x-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-xs"
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>+ Create Bill</span>
          </button>
          <button
            onClick={handlePrintSummary}
            className="flex items-center space-x-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer border border-slate-300"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600" />
            <span>Print EHR Summary</span>
          </button>
        </div>
      </div>

      {/* Patient Header Bio Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-teal-50 border-2 border-teal-200 text-teal-700 flex items-center justify-center font-bold text-2xl shrink-0">
              {patient.fullName.charAt(0)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  {patient.fullName}
                </h1>
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800">
                  {patient.mrNumber}
                </span>
                {patient.isMaternityPatient && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800">
                    <Baby className="w-3 h-3 mr-1" /> Maternity / Obstetric Patient
                  </span>
                )}
              </div>

              <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span><strong>Age/Gender:</strong> {patient.age} yrs, {patient.gender}</span>
                <span><strong>Guardian:</strong> {patient.guardianName} ({patient.guardianRelation})</span>
                <span><strong>Blood Group:</strong> <span className="text-rose-600 font-bold">{patient.bloodGroup || 'N/A'}</span></span>
                <span><strong>Registered:</strong> {patient.registrationDate}</span>
              </div>
            </div>
          </div>

          {/* Contact Fast Pill */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-1 shrink-0">
            <div className="flex items-center space-x-2 text-slate-700 font-medium">
              <Phone className="w-3.5 h-3.5 text-teal-600" />
              <span>{patient.phone}</span>
            </div>
            <div className="text-slate-500 font-mono text-2xs">
              CNIC: {patient.cnic || 'Not provided'}
            </div>
            <div className="flex items-center space-x-1.5 text-slate-500 text-2xs">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span className="truncate max-w-[200px]">{patient.address}, {patient.city}</span>
            </div>
          </div>
        </div>

        {/* Clinical Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-xs">
          <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg">
            <span className="font-bold text-amber-900 block mb-1">⚠️ Drug / Food Allergies</span>
            <p className="text-amber-800 text-2xs">
              {patient.allergies || 'No known drug or food allergies recorded.'}
            </p>
          </div>
          <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-lg">
            <span className="font-bold text-blue-900 block mb-1">🩺 Chronic Medical History</span>
            <p className="text-blue-800 text-2xs">
              {patient.chronicConditions || 'No chronic conditions recorded.'}
            </p>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="font-bold text-slate-900 block mb-1">📝 Clinical Intake Notes</span>
            <p className="text-slate-600 text-2xs">
              {patient.medicalNotes || 'Initial baseline health check intake recorded.'}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-slate-200 flex space-x-6 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('timeline')}
          className={`pb-3 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'timeline'
              ? 'border-teal-600 text-teal-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Overview & Appointments ({appointments.length})
        </button>
        <button
          onClick={() => setActiveTab('consultations')}
          className={`pb-3 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'consultations'
              ? 'border-teal-600 text-teal-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Consultations & Maternity EHR ({consultations.length})
        </button>
        <button
          onClick={() => setActiveTab('prescriptions')}
          className={`pb-3 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'prescriptions'
              ? 'border-teal-600 text-teal-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Prescriptions / Rx ({prescriptions.length})
        </button>
        <button
          onClick={() => setActiveTab('billing')}
          className={`pb-3 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'billing'
              ? 'border-teal-600 text-teal-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Invoices & Financials ({invoices.length})
        </button>
      </div>

      {/* Tab Content 1: Timeline / Overview */}
      {activeTab === 'timeline' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">
              Appointment History & Queue
            </h3>
            {appointments.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">No past appointments recorded.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {appointments.map(a => (
                  <div key={a.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-slate-900">
                        {a.appointmentType} with {getDoctorName(a.doctorId)}
                      </div>
                      <div className="text-2xs text-slate-500 mt-0.5">
                        Date: {a.appointmentDate} at {a.appointmentTime} • Token #{a.tokenNumber} • Reason: {a.reason}
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-2xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab Content 2: Consultations & Maternity */}
      {activeTab === 'consultations' && (
        <div className="space-y-4">
          {consultations.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
              <Stethoscope className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-xs text-slate-600 font-semibold">No consultation records yet.</p>
              <button
                onClick={() => onOpenNewConsultation(patient.id)}
                className="mt-3 px-3.5 py-1.5 bg-teal-600 text-white text-xs font-semibold rounded-lg"
              >
                Conduct First Consultation
              </button>
            </div>
          ) : (
            consultations.map(c => (
              <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      OPD Visit: {c.visitDate}
                    </div>
                    <div className="text-2xs text-teal-700 font-medium">
                      Consultant: {getDoctorName(c.doctorId)}
                    </div>
                  </div>
                  {c.followUpDate && (
                    <span className="text-2xs px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-md font-medium">
                      Next Follow-up: {c.followUpDate}
                    </span>
                  )}
                </div>

                {/* Vitals Ribbon */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-2xs">
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">BP</span>
                    <span className="font-bold text-slate-800">{c.bpSystolic}/{c.bpDiastolic} mmHg</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">Pulse</span>
                    <span className="font-bold text-slate-800">{c.pulseRate} bpm</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">Temp</span>
                    <span className="font-bold text-slate-800">{c.temperature} °F</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">Weight</span>
                    <span className="font-bold text-slate-800">{c.vitals?.weightKg || c.weightKg || 'N/A'} kg</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">BMI</span>
                    <span className="font-bold text-slate-800">{c.vitals?.bmi || c.bmi || 'N/A'}</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">SpO2</span>
                    <span className="font-bold text-slate-800">{c.vitals?.spO2 || c.spO2 || 'N/A'}%</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">Blood Sugar</span>
                    <span className="font-bold text-slate-800">{c.vitals?.bloodSugarRandom || c.bloodSugarRandom || 'N/A'} mg/dL</span>
                  </div>
                </div>

                {/* Maternity Special Details */}
                {(c.obstetricDetails?.isPregnant || c.isPregnant) && (
                  <div className="p-4 bg-rose-50/60 border border-rose-200 rounded-xl space-y-2 text-xs">
                    <div className="font-bold text-rose-900 flex items-center space-x-1.5">
                      <Baby className="w-4 h-4 text-rose-600" />
                      <span>Obstetric / Antenatal Care (ANC) Details</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-2xs">
                      <div><strong className="text-slate-600">LMP:</strong> {c.obstetricDetails?.lmp || c.lmp}</div>
                      <div><strong className="text-slate-600">EDD:</strong> <span className="font-bold text-rose-700">{c.obstetricDetails?.edd || c.edd}</span></div>
                      <div><strong className="text-slate-600">Gestational Age:</strong> {c.obstetricDetails?.gestationalAgeWeeks || c.gestationalAgeWeeks} Weeks</div>
                      <div><strong className="text-slate-600">Obstetric Code:</strong> G{c.obstetricDetails?.gravida || c.gravida || 0} P{c.obstetricDetails?.para || c.para || 0} A{c.obstetricDetails?.abortions || c.abortions || 0} L{c.obstetricDetails?.livingChildren || c.livingChildren || 0}</div>
                      <div><strong className="text-slate-600">Fundal Height:</strong> {c.obstetricDetails?.fundalHeightCm || c.fundalHeightCm} cm</div>
                      <div><strong className="text-slate-600">Fetal Heart Rate:</strong> {c.obstetricDetails?.fetalHeartRateBpm || c.fetalHeartRate} bpm</div>
                      <div><strong className="text-slate-600">Presentation:</strong> {c.obstetricDetails?.fetalPresentation || c.fetalPresentation}</div>
                    </div>
                    {(c.obstetricDetails?.ultrasoundFindings || c.ultrasoundFindings) && (
                      <div className="pt-2 border-t border-rose-200 text-2xs text-rose-950">
                        <strong>Ultrasound Findings:</strong> {c.obstetricDetails?.ultrasoundFindings || c.ultrasoundFindings}
                      </div>
                    )}
                  </div>
                )}

                {/* Diagnosis & Treatment */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="font-bold text-slate-700 block mb-1">Chief Complaints & Symptoms:</span>
                    <p className="text-slate-600 text-2xs bg-slate-50 p-2.5 rounded-lg">
                      {c.chiefComplaint} — {c.symptoms}
                    </p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block mb-1">Clinical Diagnosis & Plan:</span>
                    <p className="text-slate-900 font-semibold text-2xs bg-teal-50/70 border border-teal-200 p-2.5 rounded-lg">
                      {c.diagnosis}
                      <span className="block font-normal text-slate-700 mt-1 whitespace-pre-line">
                        {c.treatmentPlan}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab Content 3: Prescriptions */}
      {activeTab === 'prescriptions' && (
        <div className="space-y-4">
          {prescriptions.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-xs text-slate-500">
              No prescriptions issued yet for this patient.
            </div>
          ) : (
            prescriptions.map(rx => (
              <div key={rx.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <div className="font-bold font-mono text-teal-700 text-xs">
                      {rx.prescriptionNumber}
                    </div>
                    <div className="text-2xs text-slate-500">
                      Date: {rx.prescriptionDate} • Diagnosis: {rx.diagnosis}
                    </div>
                  </div>
                  <button
                    onClick={() => onPrintPrescription(rx.id)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-teal-700" />
                    <span>Print Rx Slip</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 font-semibold text-2xs">
                      <tr>
                        <th className="py-2 px-3">#</th>
                        <th className="py-2 px-3">Medicine & Strength</th>
                        <th className="py-2 px-3">Dosage</th>
                        <th className="py-2 px-3">Frequency</th>
                        <th className="py-2 px-3">Duration</th>
                        <th className="py-2 px-3">Instructions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {rx.items.map((item, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-3 text-slate-400 font-mono">{idx + 1}</td>
                          <td className="py-2 px-3 font-semibold text-slate-900">{item.medicineName}</td>
                          <td className="py-2 px-3 text-slate-700">{item.dosage}</td>
                          <td className="py-2 px-3 text-teal-700 font-medium">{item.frequency}</td>
                          <td className="py-2 px-3 text-slate-700">{item.duration}</td>
                          <td className="py-2 px-3 text-slate-600">{item.instructions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {rx.generalAdvice && (
                  <div className="p-3 bg-slate-50 rounded-lg text-2xs text-slate-600">
                    <strong>Doctor's Advice:</strong> {rx.generalAdvice}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab Content 4: Invoices & Payments */}
      {activeTab === 'billing' && (
        <div className="space-y-4">
          {invoices.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-xs text-slate-500">
              No bills generated for this patient yet.
            </div>
          ) : (
            invoices.map(inv => (
              <div key={inv.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <div className="font-bold font-mono text-slate-900 text-xs">
                      {inv.invoiceNumber}
                    </div>
                    <div className="text-2xs text-slate-500">
                      Date: {inv.invoiceDate} • Method: {inv.paymentMethod}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-0.5 rounded text-2xs font-semibold ${
                      inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {inv.status}
                    </span>
                    <button
                      onClick={() => onPrintInvoice(inv.id)}
                      className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors"
                      title="Print Invoice"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  {inv.items.map((item, idx) => (
                    <div key={idx} className="py-1.5 flex justify-between">
                      <span className="text-slate-700">{item.description} (x{item.quantity})</span>
                      <span className="font-semibold text-slate-900">₨ {item.total.toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-600">Grand Total: ₨ {inv.grandTotal.toLocaleString()}</span>
                  <span className="text-emerald-700">Paid: ₨ {inv.paidAmount.toLocaleString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
