import React, { useState, useEffect } from 'react';
import { X, FileText, Plus, Trash2, Save, AlertCircle, Pill } from 'lucide-react';
import { Prescription, PrescriptionItem, Patient, Doctor, Medicine } from '../../types';
import { dbStore } from '../../services/dbStore';

interface PrescriptionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (prescription: Prescription) => void;
  initialPatientId?: number;
  initialConsultationId?: number;
}

export const PrescriptionFormModal: React.FC<PrescriptionFormModalProps> = ({
  isOpen,
  onClose,
  onSaved,
  initialPatientId,
  initialConsultationId
}) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [catalogMedicines, setCatalogMedicines] = useState<Medicine[]>([]);

  const [selectedPatientId, setSelectedPatientId] = useState<number>(initialPatientId || 1);
  const [selectedDoctorId, setSelectedDoctorId] = useState<number>(1);
  const [prescriptionDate, setPrescriptionDate] = useState<string>(
    new Date().toISOString().substring(0, 10)
  );
  const [diagnosis, setDiagnosis] = useState<string>('Antenatal Care - 3rd Trimester Gestation');
  const [generalAdvice, setGeneralAdvice] = useState<string>('Drink 8-10 glasses of water daily. Walk 20 minutes daily. Rest in left lateral position.');
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string>('High protein diet (milk, eggs, lean meat, lentils). Limit excessive sugar and salt.');
  const [followUpDate, setFollowUpDate] = useState<string>('2026-09-07');

  const [items, setItems] = useState<PrescriptionItem[]>([
    {
      medicineId: 5,
      medicineName: 'Folvite / Folic Acid + Iron 5mg',
      dosage: '1 Tablet',
      frequency: 'Once daily (OD)',
      duration: '30 days',
      route: 'Oral',
      instructions: 'After meals with water',
      quantity: 30
    },
    {
      medicineId: 6,
      medicineName: 'Caltrate-D Plus (Calcium + Vitamin D)',
      dosage: '1 Tablet',
      frequency: 'Twice daily (BD)',
      duration: '30 days',
      route: 'Oral',
      instructions: 'After meals',
      quantity: 60
    }
  ]);

  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPatients(dbStore.getPatients());
      setDoctors(dbStore.getDoctors());
      setCatalogMedicines(dbStore.getMedicines());

      if (initialPatientId) {
        setSelectedPatientId(initialPatientId);
      }
      if (initialConsultationId) {
        const c = dbStore.getConsultationById(initialConsultationId);
        if (c) {
          setDiagnosis(c.diagnosis);
          if (c.followUpDate) setFollowUpDate(c.followUpDate);
        }
      }
    }
  }, [isOpen, initialPatientId, initialConsultationId]);

  if (!isOpen) return null;

  const handleAddItem = () => {
    const defaultMed = catalogMedicines[0];
    setItems([
      ...items,
      {
        medicineId: defaultMed ? defaultMed.id : undefined,
        medicineName: defaultMed ? defaultMed.name : '',
        dosage: '1 Tablet',
        frequency: 'Once daily (OD)',
        duration: '5 days',
        route: 'Oral',
        instructions: 'After meals',
        quantity: 10
      }
    ]);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, idx) => idx !== index));
  };

  const handleItemChange = (index: number, field: keyof PrescriptionItem, value: any) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };

    // If medicine changed from catalog
    if (field === 'medicineId') {
      const found = catalogMedicines.find(m => m.id === Number(value));
      if (found) {
        updated[index].medicineName = found.name;
      }
    }

    setItems(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || !selectedDoctorId || items.length === 0) {
      setError('Please provide Patient, Doctor, and at least one prescribed medicine.');
      return;
    }

    try {
      const newRx = dbStore.addPrescription({
        patientId: Number(selectedPatientId),
        doctorId: Number(selectedDoctorId),
        consultationId: initialConsultationId,
        prescriptionDate,
        diagnosis,
        generalAdvice,
        dietaryRestrictions,
        followUpDate,
        isDispensed: false,
        items
      });
      onSaved(newRx);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save prescription.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-teal-400" />
            <div>
              <h2 className="font-bold text-sm">Create Prescription (Rx Slip)</h2>
              <p className="text-2xs text-slate-400">
                Yasmeen Maternity & Medical Center • Lahore
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto text-xs">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Section 1: Patient & Doctor */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Select Patient *
              </label>
              <select
                value={selectedPatientId}
                onChange={e => setSelectedPatientId(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg font-semibold focus:outline-teal-600"
              >
                {patients.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.mrNumber} — {p.fullName} ({p.gender}, {p.age}y)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Prescribing Doctor *
              </label>
              <select
                value={selectedDoctorId}
                onChange={e => setSelectedDoctorId(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg font-semibold focus:outline-teal-600"
              >
                {doctors.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.fullName} ({d.specialization})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Prescription Date *
              </label>
              <input
                type="date"
                required
                value={prescriptionDate}
                onChange={e => setPrescriptionDate(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-teal-600"
              />
            </div>
          </div>

          {/* Diagnosis */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Clinical Diagnosis *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Antenatal Care - 32 Weeks Gestation"
              value={diagnosis}
              onChange={e => setDiagnosis(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-900 focus:bg-white"
            />
          </div>

          {/* Medicines Builder */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold uppercase tracking-wider text-slate-700 text-xs flex items-center space-x-1.5">
                <Pill className="w-4 h-4 text-teal-600" />
                <span>Prescribed Medications (Rx Table)</span>
              </span>
              <button
                type="button"
                onClick={handleAddItem}
                className="flex items-center space-x-1 px-3 py-1 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-lg text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Medicine</span>
              </button>
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
                >
                  {/* Select Medicine or Custom */}
                  <div className="sm:col-span-4">
                    <label className="block text-2xs font-semibold text-slate-600 mb-1">
                      Medicine #{idx + 1}
                    </label>
                    <select
                      value={item.medicineId || ''}
                      onChange={e => handleItemChange(idx, 'medicineId', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-semibold text-xs"
                    >
                      <option value="">-- Custom Medicine Name --</option>
                      {catalogMedicines.map(m => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.genericName})
                        </option>
                      ))}
                    </select>
                    {!item.medicineId && (
                      <input
                        type="text"
                        placeholder="Type custom medicine name & strength"
                        value={item.medicineName}
                        onChange={e => handleItemChange(idx, 'medicineName', e.target.value)}
                        className="w-full mt-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs"
                      />
                    )}
                  </div>

                  {/* Dosage */}
                  <div className="sm:col-span-2">
                    <label className="block text-2xs font-semibold text-slate-600 mb-1">
                      Dosage
                    </label>
                    <input
                      type="text"
                      placeholder="1 Tab / 5ml"
                      value={item.dosage}
                      onChange={e => handleItemChange(idx, 'dosage', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                  </div>

                  {/* Frequency */}
                  <div className="sm:col-span-2">
                    <label className="block text-2xs font-semibold text-slate-600 mb-1">
                      Frequency
                    </label>
                    <select
                      value={item.frequency}
                      onChange={e => handleItemChange(idx, 'frequency', e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    >
                      <option value="Once daily (OD)">Once daily (OD / روزانہ ایک بار)</option>
                      <option value="Twice daily (BD)">Twice daily (BD / صبح و شام)</option>
                      <option value="Thrice daily (TDS)">Thrice daily (TDS / صبح، دوپہر، شام)</option>
                      <option value="Four times daily (QID)">Four times (QID / چار بار)</option>
                      <option value="As needed (SOS/PRN)">As needed (SOS / بوقت ضرورت)</option>
                      <option value="At bedtime (HS)">At bedtime (HS / رات سوتے وقت)</option>
                    </select>
                  </div>

                  {/* Duration */}
                  <div className="sm:col-span-2">
                    <label className="block text-2xs font-semibold text-slate-600 mb-1">
                      Duration
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 5 days / 1 month"
                      value={item.duration}
                      onChange={e => handleItemChange(idx, 'duration', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                  </div>

                  {/* Instructions & Remove */}
                  <div className="sm:col-span-2 flex items-center space-x-1">
                    <div className="flex-1">
                      <label className="block text-2xs font-semibold text-slate-600 mb-1">
                        Instructions
                      </label>
                      <input
                        type="text"
                        placeholder="After meals"
                        value={item.instructions}
                        onChange={e => handleItemChange(idx, 'instructions', e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors mt-4"
                        title="Remove Medicine"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Advice & Follow-up */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                General Lifestyle & Care Advice
              </label>
              <textarea
                rows={2}
                value={generalAdvice}
                onChange={e => setGeneralAdvice(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Dietary Guidelines
              </label>
              <textarea
                rows={2}
                value={dietaryRestrictions}
                onChange={e => setDietaryRestrictions(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow-sm transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save & Issue Prescription Slip</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
