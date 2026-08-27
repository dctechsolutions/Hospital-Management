import React, { useState, useEffect } from 'react';
import { X, User, Phone, MapPin, AlertCircle, Heart, Save, Baby } from 'lucide-react';
import { Patient } from '../../types';
import { dbStore } from '../../services/dbStore';

interface PatientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (patient: Patient) => void;
  editingPatient?: Patient | null;
}

export const PatientFormModal: React.FC<PatientFormModalProps> = ({
  isOpen,
  onClose,
  onSaved,
  editingPatient
}) => {
  const [formData, setFormData] = useState<Partial<Patient>>({
    fullName: '',
    guardianName: '',
    guardianRelation: 'Husband',
    gender: 'Female',
    dateOfBirth: '',
    age: 25,
    cnic: '',
    phone: '',
    alternatePhone: '',
    address: '',
    city: 'Lahore',
    emergencyContactName: '',
    emergencyContactPhone: '',
    bloodGroup: 'B+',
    allergies: '',
    chronicConditions: '',
    medicalNotes: '',
    isMaternityPatient: true,
    status: 'active'
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (editingPatient) {
      setFormData(editingPatient);
    } else {
      setFormData({
        fullName: '',
        guardianName: '',
        guardianRelation: 'Husband',
        gender: 'Female',
        dateOfBirth: '',
        age: 25,
        cnic: '',
        phone: '',
        alternatePhone: '',
        address: 'Raiwind Road, Lahore',
        city: 'Lahore',
        emergencyContactName: '',
        emergencyContactPhone: '',
        bloodGroup: 'B+',
        allergies: '',
        chronicConditions: '',
        medicalNotes: '',
        isMaternityPatient: true,
        status: 'active'
      });
    }
    setError('');
  }, [editingPatient, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      setError('Patient Full Name and Mobile Phone Number are required.');
      return;
    }

    try {
      if (editingPatient) {
        const updated = dbStore.updatePatient(editingPatient.id, formData);
        if (updated) onSaved(updated);
      } else {
        const newPatient = dbStore.addPatient(formData as any);
        onSaved(newPatient);
      }
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save patient record.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5 text-teal-400" />
            <div>
              <h2 className="font-bold text-sm">
                {editingPatient ? `Edit Patient — ${editingPatient.mrNumber}` : 'Register New Patient (Intake Form)'}
              </h2>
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
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Section 1: Demographics */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-600"></span>
              <span>1. Patient Identification & Demographics</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Zainab Bibi / Maryam Fatima"
                  value={formData.fullName}
                  onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Gender *
                </label>
                <select
                  value={formData.gender}
                  onChange={e => setFormData({ ...formData, gender: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Age (Years) *
                </label>
                <input
                  type="number"
                  min="0"
                  max="120"
                  required
                  value={formData.age}
                  onChange={e => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Guardian Name
                </label>
                <input
                  type="text"
                  placeholder="Father / Husband Name"
                  value={formData.guardianName}
                  onChange={e => setFormData({ ...formData, guardianName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Guardian Relation
                </label>
                <select
                  value={formData.guardianRelation}
                  onChange={e => setFormData({ ...formData, guardianRelation: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
                >
                  <option value="Husband">Husband</option>
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Brother">Brother</option>
                  <option value="Guardian">Guardian</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Contact & Identification */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-600"></span>
              <span>2. CNIC, Mobile & Address Details</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  CNIC Number
                </label>
                <input
                  type="text"
                  placeholder="35201-XXXXXXX-X"
                  value={formData.cnic}
                  onChange={e => setFormData({ ...formData, cnic: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600 font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Mobile Number *
                </label>
                <input
                  type="text"
                  required
                  placeholder="0300-XXXXXXX"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  City / Area
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={e => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Lahore / Raiwind / Manga"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block font-semibold text-slate-700 mb-1">
                  Residential Address
                </label>
                <input
                  type="text"
                  placeholder="House #, Street, Village or Colony, Raiwind Road, Lahore"
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Clinical & Maternity Flags */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-600"></span>
              <span>3. Clinical Profile & Maternity Status</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Blood Group
                </label>
                <select
                  value={formData.bloodGroup}
                  onChange={e => setFormData({ ...formData, bloodGroup: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white font-semibold"
                >
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="Unknown">Unknown</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Drug / Food Allergies
                </label>
                <input
                  type="text"
                  placeholder="e.g. Penicillin allergy, Sulfa drugs, None"
                  value={formData.allergies}
                  onChange={e => setFormData({ ...formData, allergies: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block font-semibold text-slate-700 mb-1">
                  Chronic Medical Conditions
                </label>
                <input
                  type="text"
                  placeholder="e.g. Diabetes, Hypertension, Previous C-Section, Asthma"
                  value={formData.chronicConditions}
                  onChange={e => setFormData({ ...formData, chronicConditions: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
                />
              </div>

              {/* Maternity Patient Checkbox */}
              <div className="sm:col-span-3 p-3 bg-rose-50/70 border border-rose-200 rounded-lg flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <Baby className="w-5 h-5 text-rose-600" />
                  <div>
                    <div className="font-bold text-slate-900">
                      Maternity / Obstetric Patient
                    </div>
                    <div className="text-2xs text-rose-800">
                      Enables antenatal record tracking (LMP, EDD, Gravida, Para, FHR & ultrasounds)
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.isMaternityPatient}
                  onChange={e => setFormData({ ...formData, isMaternityPatient: e.target.checked })}
                  className="w-5 h-5 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow-sm transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{editingPatient ? 'Update Patient' : 'Save & Issue MR Card'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
