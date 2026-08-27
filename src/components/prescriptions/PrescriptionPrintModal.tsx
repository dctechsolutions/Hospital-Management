import React from 'react';
import { X, Printer, Stethoscope, Phone, MapPin, Calendar, Heart, QrCode } from 'lucide-react';
import { Prescription, Patient, Doctor, HospitalSettings } from '../../types';
import { dbStore } from '../../services/dbStore';

interface PrescriptionPrintModalProps {
  prescriptionId: number;
  isOpen: boolean;
  onClose: () => void;
}

export const PrescriptionPrintModal: React.FC<PrescriptionPrintModalProps> = ({
  prescriptionId,
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const rx = dbStore.getPrescriptionById(prescriptionId);
  if (!rx) return null;

  const patient = dbStore.getPatientById(rx.patientId);
  const doctor = dbStore.getDoctorById(rx.doctorId);
  const settings = dbStore.getSettings();
  const consultation = rx.consultationId ? dbStore.getConsultationById(rx.consultationId) : null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Top Control Bar (Hidden on print) */}
        <div className="px-6 py-3 bg-slate-900 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-2">
            <Printer className="w-4 h-4 text-teal-400" />
            <span className="font-semibold text-xs">Official Prescription Print Preview</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-lg shadow-sm transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Prescription (Ctrl + P)</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Prescription Body */}
        <div id="printable-prescription-document" className="p-8 space-y-6 overflow-y-auto bg-white text-slate-900">
          {/* Hospital Official Header */}
          <div className="border-b-2 border-teal-800 pb-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-xl bg-teal-800 text-white flex items-center justify-center font-bold text-xl">
                    +
                  </div>
                  <div>
                    <h1 className="text-xl font-black tracking-tight text-teal-900 uppercase">
                      {settings.hospitalName}
                    </h1>
                    <p className="text-2xs font-semibold text-teal-700 tracking-wider uppercase">
                      Maternity, Gynecology & General Healthcare Center
                    </p>
                  </div>
                </div>
                <div className="text-2xs text-slate-600 space-y-0.5 pt-1">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-teal-700" />
                    <span>{settings.locationDetails}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span><strong>Phone:</strong> {settings.phone || settings.contactPhone}</span>
                    <span>•</span>
                    <span><strong>Emergency:</strong> {settings.emergencyPhone || settings.emergencyHelpline}</span>
                  </div>
                </div>
              </div>

              {/* Consultant Doctor Stamp Info */}
              <div className="text-right border-l-2 border-slate-100 pl-4">
                <h2 className="text-sm font-bold text-slate-900">
                  {doctor?.fullName}
                </h2>
                <p className="text-2xs text-teal-800 font-semibold">
                  {doctor?.qualification}
                </p>
                <p className="text-3xs text-slate-500">
                  {doctor?.specialization}
                </p>
                <p className="text-3xs font-mono font-bold text-slate-700 mt-1">
                  PMDC Reg #: {doctor?.pmdcNumber}
                </p>
              </div>
            </div>
          </div>

          {/* Patient Details Ribbon */}
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">Patient Name</span>
              <span className="font-bold text-slate-900">{patient?.fullName}</span>
            </div>
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">MR Number</span>
              <span className="font-mono font-bold text-teal-800">{patient?.mrNumber}</span>
            </div>
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">Age / Gender</span>
              <span className="font-medium text-slate-800">{patient?.age} Yrs / {patient?.gender}</span>
            </div>
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">Prescription Date</span>
              <span className="font-bold text-slate-800">{rx.prescriptionDate}</span>
            </div>

            {/* Vitals summary if linked to consultation */}
            {consultation && (
              <div className="col-span-2 sm:col-span-4 pt-2 border-t border-slate-200 text-2xs flex flex-wrap gap-x-4 gap-y-1 text-slate-600">
                {consultation.vitals?.bpSystolic && (
                  <span><strong>BP:</strong> {consultation.vitals.bpSystolic}/{consultation.vitals.bpDiastolic} mmHg</span>
                )}
                {consultation.vitals?.pulseRate && (
                  <span><strong>Pulse:</strong> {consultation.vitals.pulseRate} bpm</span>
                )}
                {consultation.vitals?.weightKg && (
                  <span><strong>Weight:</strong> {consultation.vitals.weightKg} kg</span>
                )}
                {consultation.vitals?.temperature && (
                  <span><strong>Temp:</strong> {consultation.vitals.temperature} °F</span>
                )}
                {consultation.obstetricDetails?.isPregnant && (
                  <span className="text-rose-700 font-bold">
                    ANC: {consultation.obstetricDetails.gestationalAgeWeeks} Weeks (EDD: {consultation.obstetricDetails.edd})
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Diagnosis Block */}
          <div className="flex items-center justify-between text-xs pb-1 border-b border-slate-200">
            <div>
              <span className="font-bold text-slate-700">Diagnosis: </span>
              <span className="font-semibold text-teal-900">{rx.diagnosis}</span>
            </div>
            <div className="font-mono text-3xs text-slate-400">
              Slip #{rx.prescriptionNumber}
            </div>
          </div>

          {/* Rx Symbol & Medication Table */}
          <div className="space-y-2">
            <div className="font-serif italic font-black text-2xl text-teal-800">
              ℞
            </div>

            <table className="w-full text-left text-xs border border-slate-200">
              <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-2xs border-b border-slate-200">
                <tr>
                  <th className="py-2 px-3 w-8">#</th>
                  <th className="py-2 px-3">Medicine & Strength</th>
                  <th className="py-2 px-3">Dosage</th>
                  <th className="py-2 px-3">Frequency</th>
                  <th className="py-2 px-3">Duration</th>
                  <th className="py-2 px-3">Directions / Instructions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rx.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-mono text-slate-400 text-2xs">{idx + 1}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-900">{item.medicineName}</div>
                      <div className="text-3xs text-slate-500">Route: {item.route || 'Oral'}</div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-800 font-medium">{item.dosage}</td>
                    <td className="py-2.5 px-3 font-bold text-teal-800">{item.frequency}</td>
                    <td className="py-2.5 px-3 text-slate-800">{item.duration}</td>
                    <td className="py-2.5 px-3 text-slate-700">{item.instructions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Advice & Dietary Instructions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
            {rx.generalAdvice && (
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800 block mb-1">Special Advice:</span>
                <p className="text-2xs text-slate-600 leading-relaxed">{rx.generalAdvice}</p>
              </div>
            )}
            {rx.dietaryRestrictions && (
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800 block mb-1">Diet & Nutrition:</span>
                <p className="text-2xs text-slate-600 leading-relaxed">{rx.dietaryRestrictions}</p>
              </div>
            )}
          </div>

          {/* Follow-up & Footer Signatures */}
          <div className="pt-6 border-t-2 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              {rx.followUpDate && (
                <div className="text-xs text-slate-800">
                  <span className="font-bold text-teal-900">Next Follow-Up Visit: </span>
                  <span className="font-bold underline">{rx.followUpDate}</span>
                </div>
              )}
              <div className="text-3xs text-slate-400 mt-2">
                * Please bring this prescription slip on your next follow-up visit.
                <br />* Available at in-house pharmacy with authentic temperature-controlled storage.
              </div>
            </div>

            {/* Doctor Signature Box */}
            <div className="text-center w-48 pt-6 border-t border-slate-400">
              <span className="text-2xs font-bold text-slate-800 block">
                {doctor?.fullName}
              </span>
              <span className="text-3xs text-slate-500 block">
                Consultant Signature & Stamp
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
