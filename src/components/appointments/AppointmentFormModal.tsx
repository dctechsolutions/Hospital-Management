import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, AlertCircle, Save } from 'lucide-react';
import { Appointment, Patient, Doctor } from '../../types';
import { dbStore } from '../../services/dbStore';

interface AppointmentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (appointment: Appointment) => void;
  initialPatientId?: number;
}

export const AppointmentFormModal: React.FC<AppointmentFormModalProps> = ({
  isOpen,
  onClose,
  onSaved,
  initialPatientId
}) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<number>(initialPatientId || 1);
  const [selectedDoctorId, setSelectedDoctorId] = useState<number>(1);
  const [appointmentDate, setAppointmentDate] = useState<string>(
    new Date().toISOString().substring(0, 10)
  );
  const [appointmentTime, setAppointmentTime] = useState<string>('10:00 AM');
  const [appointmentType, setAppointmentType] = useState<string>('Routine Consultation');
  const [reason, setReason] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPatients(dbStore.getPatients());
      const docs = dbStore.getDoctors();
      setDoctors(docs);
      if (initialPatientId) {
        setSelectedPatientId(initialPatientId);
        const p = dbStore.getPatientById(initialPatientId);
        if (p?.isMaternityPatient) {
          setAppointmentType('Antenatal Checkup (ANC)');
          setReason('Routine Antenatal Care & Ultrasound Evaluation');
        }
      } else if (patients.length > 0) {
        setSelectedPatientId(patients[0].id);
      }
      if (docs.length > 0) {
        setSelectedDoctorId(docs[0].id);
      }
    }
  }, [isOpen, initialPatientId]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || !selectedDoctorId || !appointmentDate) {
      setError('Please fill in all mandatory appointment fields.');
      return;
    }

    try {
      const newAppt = dbStore.addAppointment({
        patientId: Number(selectedPatientId),
        doctorId: Number(selectedDoctorId),
        appointmentDate,
        appointmentTime,
        appointmentType,
        reason: reason || 'Outpatient Consultation',
        status: 'Confirmed',
        notes
      });
      onSaved(newAppt);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to book appointment.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-teal-400" />
            <div>
              <h2 className="font-bold text-sm">Book Appointment & Issue Token</h2>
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Select Patient */}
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
                  {p.mrNumber} — {p.fullName} ({p.gender}, {p.age}y, Ph: {p.phone})
                </option>
              ))}
            </select>
          </div>

          {/* Select Doctor */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Consulting Doctor *
            </label>
            <select
              value={selectedDoctorId}
              onChange={e => setSelectedDoctorId(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600 font-semibold"
            >
              {doctors.map(d => (
                <option key={d.id} value={d.id}>
                  {d.fullName} — {d.specialization} (Fee: ₨ {d.consultationFee})
                </option>
              ))}
            </select>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Date *
              </label>
              <input
                type="date"
                required
                value={appointmentDate}
                onChange={e => setAppointmentDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Time Slot *
              </label>
              <select
                value={appointmentTime}
                onChange={e => setAppointmentTime(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              >
                <option value="09:00 AM">09:00 AM</option>
                <option value="09:30 AM">09:30 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="10:30 AM">10:30 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="11:30 AM">11:30 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="05:00 PM">05:00 PM</option>
                <option value="06:00 PM">06:00 PM</option>
                <option value="07:00 PM">07:00 PM</option>
                <option value="08:00 PM">08:00 PM</option>
              </select>
            </div>
          </div>

          {/* Appointment Type */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Visit Type
            </label>
            <select
              value={appointmentType}
              onChange={e => setAppointmentType(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
            >
              <option value="Routine Consultation">Routine General OPD</option>
              <option value="Antenatal Checkup (ANC)">Antenatal Checkup (ANC)</option>
              <option value="Postnatal Checkup (PNC)">Postnatal Checkup (PNC)</option>
              <option value="Ultrasound Scan">Obstetric Ultrasound Scan</option>
              <option value="Follow-up Visit">Follow-up / Report Review</option>
              <option value="Emergency / Labor">Emergency / Labor Triage</option>
            </select>
          </div>

          {/* Chief Reason */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Reason for Visit / Symptoms
            </label>
            <input
              type="text"
              placeholder="e.g. 3rd Trimester routine check, fever, hypertension check..."
              value={reason}
              onChange={e => setReason(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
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
              <span>Confirm & Generate Token</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
