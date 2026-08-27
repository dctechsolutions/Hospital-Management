import React, { useState, useEffect } from 'react';
import {
  FileText,
  Plus,
  Search,
  Printer,
  Calendar,
  User,
  Pill,
  CheckCircle2
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Prescription, Patient, Doctor } from '../../types';

interface PrescriptionListViewProps {
  onOpenNewPrescription: () => void;
  onPrintPrescription: (prescriptionId: number) => void;
  onViewPatient: (patientId: number) => void;
}

export const PrescriptionListView: React.FC<PrescriptionListViewProps> = ({
  onOpenNewPrescription,
  onPrintPrescription,
  onViewPatient
}) => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setPrescriptions(dbStore.getPrescriptions());
  };

  const getPatient = (id: number): Patient | undefined => {
    return dbStore.getPatientById(id);
  };

  const getDoctor = (id: number): Doctor | undefined => {
    return dbStore.getDoctorById(id);
  };

  const filtered = prescriptions.filter(rx => {
    const p = getPatient(rx.patientId);
    const matches =
      rx.prescriptionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rx.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p && p.fullName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p && p.mrNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    return matches;
  });

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <span>Prescription Registry (Rx)</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
              {filtered.length} Slips
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Doctor prescriptions with dosage instructions, frequencies (OD, BD, TDS), and print-ready slips
          </p>
        </div>

        <button
          id="btn-new-prescription"
          onClick={onOpenNewPrescription}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-medium text-xs rounded-lg shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Create New Prescription</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search prescriptions by Rx Number (RX-2026-000001), Diagnosis, Patient Name..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-teal-600"
          />
        </div>
      </div>

      {/* Prescription Grid */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500 text-xs">
            <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="font-semibold text-slate-700">No prescriptions found.</p>
          </div>
        ) : (
          filtered.map(rx => {
            const patient = getPatient(rx.patientId);
            const doctor = getDoctor(rx.doctorId);

            return (
              <div
                key={rx.id}
                className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 hover:border-teal-300 transition-colors space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center font-bold text-xs font-mono shrink-0">
                      Rx
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-xs text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                          {rx.prescriptionNumber}
                        </span>
                        <button
                          onClick={() => onViewPatient(rx.patientId)}
                          className="font-bold text-slate-900 hover:text-teal-600 text-sm transition-colors text-left"
                        >
                          {patient?.fullName}
                        </button>
                        <span className="text-2xs text-slate-400 font-mono">({patient?.mrNumber})</span>
                      </div>
                      <div className="text-2xs text-slate-500 mt-0.5">
                        Consultant: <strong>{doctor?.fullName}</strong> • Date: {rx.prescriptionDate}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {rx.isDispensed ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Dispensed
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                        Pending Pharmacy
                      </span>
                    )}

                    <button
                      onClick={() => onPrintPrescription(rx.id)}
                      className="flex items-center space-x-1.5 px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-2xs font-semibold shadow-2xs transition-colors cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Prescription</span>
                    </button>
                  </div>
                </div>

                {/* Diagnosis */}
                <div className="text-xs">
                  <span className="font-semibold text-slate-700">Diagnosis: </span>
                  <span className="font-bold text-slate-900">{rx.diagnosis}</span>
                </div>

                {/* Medicines Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs bg-slate-50/50 rounded-lg overflow-hidden border border-slate-100">
                    <thead className="bg-slate-100 text-slate-600 font-semibold text-2xs uppercase">
                      <tr>
                        <th className="py-2 px-3">#</th>
                        <th className="py-2 px-3">Medicine Name & Formulation</th>
                        <th className="py-2 px-3">Dosage</th>
                        <th className="py-2 px-3">Frequency</th>
                        <th className="py-2 px-3">Duration</th>
                        <th className="py-2 px-3">Instructions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {rx.items.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="py-2 px-3 font-mono text-slate-400">{idx + 1}</td>
                          <td className="py-2 px-3 font-bold text-slate-900">{item.medicineName}</td>
                          <td className="py-2 px-3 text-slate-700">{item.dosage}</td>
                          <td className="py-2 px-3 font-semibold text-teal-700">{item.frequency}</td>
                          <td className="py-2 px-3 text-slate-700">{item.duration}</td>
                          <td className="py-2 px-3 text-slate-600">{item.instructions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {rx.generalAdvice && (
                  <p className="text-2xs text-slate-600 bg-slate-50 p-2.5 rounded-lg">
                    <strong>Doctor's Advice:</strong> {rx.generalAdvice}
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
