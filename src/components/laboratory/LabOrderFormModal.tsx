import React, { useState, useEffect } from 'react';
import { X, FlaskConical, Plus, Trash2, Save, AlertCircle } from 'lucide-react';
import { LabOrder, LabResult, Patient, Doctor } from '../../types';
import { dbStore } from '../../services/dbStore';

interface LabOrderFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (order: LabOrder) => void;
  initialPatientId?: number;
}

export const LabOrderFormModal: React.FC<LabOrderFormModalProps> = ({
  isOpen,
  onClose,
  onSaved,
  initialPatientId
}) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<number>(initialPatientId || 1);
  const [selectedDoctorId, setSelectedDoctorId] = useState<number>(1);
  const [testName, setTestName] = useState('Obstetric Ultrasound & Fetal Doppler Scan');
  const [testCategory, setTestCategory] = useState('Ultrasound / Imaging');
  const [price, setPrice] = useState<number>(2000);
  const [comments, setComments] = useState(
    'Single live intrauterine gestation corresponding to 32 weeks. Good fetal cardiac and somatic movements.'
  );

  const [results, setResults] = useState<LabResult[]>([
    {
      parameter: 'Gestational Age (BPD/FL)',
      value: '32 Weeks 1 Day',
      unit: 'weeks',
      referenceRange: '31 - 33 wks',
      isNormal: true
    },
    {
      parameter: 'Amniotic Fluid Index (AFI)',
      value: '13.5',
      unit: 'cm',
      referenceRange: '10 - 20 cm',
      isNormal: true
    },
    {
      parameter: 'Fetal Heart Rate (FHR)',
      value: '144',
      unit: 'bpm',
      referenceRange: '120 - 160 bpm',
      isNormal: true
    },
    {
      parameter: 'Estimated Fetal Weight (EFW)',
      value: '1850',
      unit: 'grams',
      referenceRange: '1700 - 2000g',
      isNormal: true
    }
  ]);

  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPatients(dbStore.getPatients());
      setDoctors(dbStore.getDoctors());
      if (initialPatientId) {
        setSelectedPatientId(initialPatientId);
      }
    }
  }, [isOpen, initialPatientId]);

  if (!isOpen) return null;

  const handleApplyPreset = (type: string) => {
    if (type === 'cbc') {
      setTestName('Complete Blood Count (CBC) with ESR');
      setTestCategory('Hematology');
      setPrice(850);
      setComments('Mild microcytic hypochromic anemia consistent with pregnancy iron deficiency.');
      setResults([
        { parameter: 'Hemoglobin (Hb)', value: '10.8', unit: 'g/dL', referenceRange: '12.0 - 15.5', isNormal: false },
        { parameter: 'Total Leukocyte Count (TLC)', value: '8,400', unit: '/uL', referenceRange: '4,000 - 11,000', isNormal: true },
        { parameter: 'Platelet Count', value: '245,000', unit: '/uL', referenceRange: '150,000 - 450,000', isNormal: true },
        { parameter: 'Hematocrit (HCT)', value: '33.2', unit: '%', referenceRange: '36.0 - 46.0', isNormal: false }
      ]);
    } else if (type === 'urine') {
      setTestName('Urine Routine Examination (Urine R/E)');
      setTestCategory('Clinical Pathology');
      setPrice(450);
      setComments('No significant proteinuria or active urinary tract infection.');
      setResults([
        { parameter: 'Color & Clarity', value: 'Pale Yellow, Clear', unit: 'visual', referenceRange: 'Pale Yellow', isNormal: true },
        { parameter: 'Proteins (Albumin)', value: 'Nil / Negative', unit: 'dipstick', referenceRange: 'Negative', isNormal: true },
        { parameter: 'Glucose / Sugar', value: 'Nil', unit: 'dipstick', referenceRange: 'Nil', isNormal: true },
        { parameter: 'Pus Cells / WBCs', value: '2-3', unit: '/HPF', referenceRange: '0 - 5 /HPF', isNormal: true }
      ]);
    } else if (type === 'blood_group') {
      setTestName('Blood Grouping & Rh Factor');
      setTestCategory('Serology');
      setPrice(500);
      setComments('Blood group verified. Rh positive.');
      setResults([
        { parameter: 'ABO Group', value: 'B', unit: 'antigen', referenceRange: 'A / B / AB / O', isNormal: true },
        { parameter: 'Rh Factor', value: 'Positive (+)', unit: 'D-antigen', referenceRange: 'Positive / Negative', isNormal: true }
      ]);
    }
  };

  const handleAddResultRow = () => {
    setResults([
      ...results,
      {
        parameter: 'New Parameter',
        value: 'Normal',
        unit: 'mg/dL',
        referenceRange: '70 - 110',
        isNormal: true
      }
    ]);
  };

  const handleResultChange = (index: number, field: keyof LabResult, value: any) => {
    const updated = [...results];
    updated[index] = { ...updated[index], [field]: value };
    setResults(updated);
  };

  const handleRemoveRow = (index: number) => {
    setResults(results.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || !testName) {
      setError('Patient and Test Name are mandatory.');
      return;
    }

    try {
      const newOrder = dbStore.addLabOrder({
        patientId: Number(selectedPatientId),
        doctorId: Number(selectedDoctorId),
        testName,
        testCategory,
        orderDate: new Date().toISOString().substring(0, 10),
        status: 'Completed',
        price,
        results,
        comments,
        reportedBy: 'Dr. Tariq Mahmood (Consultant Radiologist / Pathologist)'
      });
      onSaved(newOrder);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to record lab test order.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FlaskConical className="w-5 h-5 text-teal-400" />
            <div>
              <h2 className="font-bold text-sm">Order & Record Diagnostic Test Report</h2>
              <p className="text-2xs text-slate-400">
                Yasmeen Maternity & Medical Center • Pathology & Ultrasound Wing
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
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto text-xs">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Quick Presets */}
          <div className="p-3 bg-teal-50/70 border border-teal-200 rounded-xl flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-teal-900 text-2xs uppercase">Quick Lab Templates:</span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleApplyPreset('cbc')}
                className="px-2.5 py-1 bg-white hover:bg-teal-100 text-teal-900 border border-teal-300 rounded font-semibold text-2xs cursor-pointer shadow-2xs"
              >
                CBC Profile (₨ 850)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset('urine')}
                className="px-2.5 py-1 bg-white hover:bg-teal-100 text-teal-900 border border-teal-300 rounded font-semibold text-2xs cursor-pointer shadow-2xs"
              >
                Urine R/E (₨ 450)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset('blood_group')}
                className="px-2.5 py-1 bg-white hover:bg-teal-100 text-teal-900 border border-teal-300 rounded font-semibold text-2xs cursor-pointer shadow-2xs"
              >
                Blood Group (₨ 500)
              </button>
            </div>
          </div>

          {/* Patient & Doctor */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Select Patient *
              </label>
              <select
                value={selectedPatientId}
                onChange={e => setSelectedPatientId(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600 font-semibold"
              >
                {patients.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.mrNumber} — {p.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Referring Doctor
              </label>
              <select
                value={selectedDoctorId}
                onChange={e => setSelectedDoctorId(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600 font-semibold"
              >
                {doctors.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Investigation Price (₨)
              </label>
              <input
                type="number"
                value={price}
                onChange={e => setPrice(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold"
              />
            </div>
          </div>

          {/* Test Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Test Name *
              </label>
              <input
                type="text"
                required
                value={testName}
                onChange={e => setTestName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Laboratory Department / Category
              </label>
              <input
                type="text"
                value={testCategory}
                onChange={e => setTestCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          {/* Result Parameters Table */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                Investigation Analyte Parameters & Results
              </span>
              <button
                type="button"
                onClick={handleAddResultRow}
                className="flex items-center space-x-1 px-3 py-1 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Row</span>
              </button>
            </div>

            <div className="space-y-2">
              {results.map((r, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs"
                >
                  <div className="sm:col-span-3">
                    <input
                      type="text"
                      placeholder="Parameter Name"
                      value={r.parameter}
                      onChange={e => handleResultChange(idx, 'parameter', e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg font-semibold"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <input
                      type="text"
                      placeholder="Observed Value"
                      value={r.value}
                      onChange={e => handleResultChange(idx, 'value', e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg font-bold text-slate-900"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Units"
                      value={r.unit}
                      onChange={e => handleResultChange(idx, 'unit', e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg font-mono text-2xs"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Reference Range"
                      value={r.referenceRange}
                      onChange={e => handleResultChange(idx, 'referenceRange', e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-2xs"
                    />
                  </div>

                  <div className="sm:col-span-2 flex items-center space-x-1 justify-end">
                    <label className="flex items-center space-x-1 text-2xs font-semibold">
                      <input
                        type="checkbox"
                        checked={r.isNormal}
                        onChange={e => handleResultChange(idx, 'isNormal', e.target.checked)}
                        className="rounded"
                      />
                      <span>Normal</span>
                    </label>

                    {results.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(idx)}
                        className="p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Impression / Comments */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Pathologist / Sonologist Impression & Clinical Remarks
            </label>
            <textarea
              rows={2}
              value={comments}
              onChange={e => setComments(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
            />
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
              <span>Save & Verify Report</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
