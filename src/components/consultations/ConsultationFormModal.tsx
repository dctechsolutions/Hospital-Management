import React, { useState, useEffect } from 'react';
import {
  X,
  Stethoscope,
  Activity,
  Heart,
  Baby,
  Calculator,
  Save,
  AlertCircle,
  FileText
} from 'lucide-react';
import { Consultation, Patient, Doctor } from '../../types';
import { dbStore } from '../../services/dbStore';

interface ConsultationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (consultation: Consultation) => void;
  initialPatientId?: number;
  initialAppointmentId?: number;
}

export const ConsultationFormModal: React.FC<ConsultationFormModalProps> = ({
  isOpen,
  onClose,
  onSaved,
  initialPatientId,
  initialAppointmentId
}) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<number>(initialPatientId || 1);
  const [selectedDoctorId, setSelectedDoctorId] = useState<number>(1);
  const [visitDate, setVisitDate] = useState<string>(new Date().toISOString().substring(0, 10));

  // Vitals
  const [chiefComplaint, setChiefComplaint] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [bpSystolic, setBpSystolic] = useState<number>(120);
  const [bpDiastolic, setBpDiastolic] = useState<number>(80);
  const [pulseRate, setPulseRate] = useState<number>(76);
  const [temperature, setTemperature] = useState<number>(98.6);
  const [weightKg, setWeightKg] = useState<number>(65);
  const [heightCm, setHeightCm] = useState<number>(160);
  const [bmi, setBmi] = useState<number>(25.39);
  const [spO2, setSpO2] = useState<number>(99);
  const [bloodSugarRandom, setBloodSugarRandom] = useState<number | undefined>(110);

  // Maternity Specific
  const [isPregnant, setIsPregnant] = useState<boolean>(true);
  const [gravida, setGravida] = useState<number>(1);
  const [para, setPara] = useState<number>(0);
  const [abortions, setAbortions] = useState<number>(0);
  const [livingChildren, setLivingChildren] = useState<number>(0);
  const [lmp, setLmp] = useState<string>('2026-01-15');
  const [edd, setEdd] = useState<string>('2026-10-22');
  const [gestationalAgeWeeks, setGestationalAgeWeeks] = useState<number>(31.5);
  const [fundalHeightCm, setFundalHeightCm] = useState<number>(32);
  const [fetalHeartRate, setFetalHeartRate] = useState<number>(144);
  const [fetalPresentation, setFetalPresentation] = useState<string>('Cephalic');
  const [ultrasoundFindings, setUltrasoundFindings] = useState<string>(
    'Single live intrauterine gestation, normal liquor (AFI 13cm), Grade II placenta fundoposterior.'
  );

  // Clinical Diagnosis & Plan
  const [diagnosis, setDiagnosis] = useState<string>('Antenatal Checkup - 3rd Trimester Gestation');
  const [icdCode, setIcdCode] = useState<string>('O26.8');
  const [clinicalFindings, setClinicalFindings] = useState<string>('General physical exam satisfactory. No ankle edema. FHR normal.');
  const [treatmentPlan, setTreatmentPlan] = useState<string>('1. Continue Iron & Folic Acid supplements.\n2. Adequate hydration and left lateral resting.\n3. Return for review in 2 weeks.');
  const [doctorNotes, setDoctorNotes] = useState<string>('Reassured patient regarding normal fetal movements.');
  const [followUpDate, setFollowUpDate] = useState<string>('2026-09-07');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      const allPatients = dbStore.getPatients();
      setPatients(allPatients);
      const allDoctors = dbStore.getDoctors();
      setDoctors(allDoctors);

      if (initialPatientId) {
        setSelectedPatientId(initialPatientId);
        const p = dbStore.getPatientById(initialPatientId);
        if (p) {
          setIsPregnant(p.isMaternityPatient);
        }
      } else if (allPatients.length > 0) {
        setSelectedPatientId(allPatients[0].id);
        setIsPregnant(allPatients[0].isMaternityPatient);
      }
      if (allDoctors.length > 0) {
        setSelectedDoctorId(allDoctors[0].id);
      }
    }
  }, [isOpen, initialPatientId]);

  // Recalculate BMI whenever weight or height changes
  useEffect(() => {
    if (weightKg > 0 && heightCm > 0) {
      const hMeters = heightCm / 100;
      const computedBmi = parseFloat((weightKg / (hMeters * hMeters)).toFixed(2));
      setBmi(computedBmi);
    }
  }, [weightKg, heightCm]);

  // Recalculate EDD & Gestational age whenever LMP changes (Naegele's rule)
  const handleLmpChange = (newDate: string) => {
    setLmp(newDate);
    if (newDate) {
      const lmpD = new Date(newDate);
      // EDD = LMP + 280 days
      const eddD = new Date(lmpD.getTime() + 280 * 24 * 60 * 60 * 1000);
      setEdd(eddD.toISOString().substring(0, 10));

      // Gestational Age in weeks
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - lmpD.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setGestationalAgeWeeks(parseFloat((diffDays / 7).toFixed(1)));
    }
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || !selectedDoctorId || !diagnosis) {
      setError('Please provide Patient, Doctor, and Clinical Diagnosis.');
      return;
    }

    try {
      const newConsultation = dbStore.addConsultation({
        patientId: Number(selectedPatientId),
        doctorId: Number(selectedDoctorId),
        appointmentId: initialAppointmentId,
        visitDate,
        chiefComplaint: chiefComplaint || 'Routine Medical Evaluation',
        symptoms,
        bpSystolic,
        bpDiastolic,
        pulseRate,
        temperature,
        weightKg,
        heightCm,
        bmi,
        spO2,
        bloodSugarRandom,
        isPregnant,
        gravida,
        para,
        abortions,
        livingChildren,
        lmp,
        edd,
        gestationalAgeWeeks,
        fundalHeightCm,
        fetalHeartRate,
        fetalPresentation,
        ultrasoundFindings,
        diagnosis,
        icdCode,
        clinicalFindings,
        treatmentPlan,
        doctorNotes,
        followUpDate
      });

      // If tied to an appointment, mark appointment completed
      if (initialAppointmentId) {
        dbStore.updateAppointmentStatus(initialAppointmentId, 'Completed');
      }

      onSaved(newConsultation);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save consultation record.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Stethoscope className="w-5 h-5 text-teal-400" />
            <div>
              <h2 className="font-bold text-sm">Record OPD / Maternity Consultation</h2>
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
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[82vh] overflow-y-auto text-xs">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Section 1: Patient & Doctor Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Select Patient *
              </label>
              <select
                value={selectedPatientId}
                onChange={e => {
                  const pid = Number(e.target.value);
                  setSelectedPatientId(pid);
                  const p = dbStore.getPatientById(pid);
                  if (p) setIsPregnant(p.isMaternityPatient);
                }}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-teal-600 font-semibold"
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
                Consulting Doctor *
              </label>
              <select
                value={selectedDoctorId}
                onChange={e => setSelectedDoctorId(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-teal-600 font-semibold"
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
                Consultation Date *
              </label>
              <input
                type="date"
                required
                value={visitDate}
                onChange={e => setVisitDate(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-teal-600"
              />
            </div>
          </div>

          {/* Section 2: Clinical Vitals */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center space-x-1.5">
              <Activity className="w-4 h-4 text-teal-600" />
              <span>1. Patient Physiological Vitals</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">
                  BP (Systolic)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={bpSystolic}
                    onChange={e => setBpSystolic(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  />
                  <span className="absolute right-2 top-2 text-3xs text-slate-400">mmHg</span>
                </div>
              </div>

              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">
                  BP (Diastolic)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={bpDiastolic}
                    onChange={e => setBpDiastolic(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  />
                  <span className="absolute right-2 top-2 text-3xs text-slate-400">mmHg</span>
                </div>
              </div>

              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">
                  Pulse Rate
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={pulseRate}
                    onChange={e => setPulseRate(parseInt(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  />
                  <span className="absolute right-2 top-2 text-3xs text-slate-400">bpm</span>
                </div>
              </div>

              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">
                  Temperature
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    value={temperature}
                    onChange={e => setTemperature(parseFloat(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  />
                  <span className="absolute right-2 top-2 text-3xs text-slate-400">°F</span>
                </div>
              </div>

              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={weightKg}
                  onChange={e => setWeightKg(parseFloat(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                />
              </div>

              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">
                  Height (cm)
                </label>
                <input
                  type="number"
                  value={heightCm}
                  onChange={e => setHeightCm(parseFloat(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                />
              </div>

              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">
                  Auto BMI
                </label>
                <div className="px-2.5 py-1.5 bg-teal-50 border border-teal-200 rounded-lg font-bold text-teal-800">
                  {bmi}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">
                  Oxygen Saturation (SpO2 %)
                </label>
                <input
                  type="number"
                  value={spO2}
                  onChange={e => setSpO2(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-2xs font-semibold text-slate-600 mb-1">
                  Random Blood Sugar (mg/dL)
                </label>
                <input
                  type="number"
                  value={bloodSugarRandom || ''}
                  onChange={e => setBloodSugarRandom(parseInt(e.target.value) || undefined)}
                  placeholder="e.g. 110"
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Maternity / Obstetric Examination */}
          <div className="p-4 bg-rose-50/70 border border-rose-200 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-rose-900 font-bold text-xs uppercase tracking-wider">
                <Baby className="w-4 h-4 text-rose-600" />
                <span>2. Maternity / Antenatal Care (ANC) Details</span>
              </div>
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <span>Enable Obstetric Protocol</span>
                <input
                  type="checkbox"
                  checked={isPregnant}
                  onChange={e => setIsPregnant(e.target.checked)}
                  className="w-4 h-4 text-rose-600 rounded"
                />
              </label>
            </div>

            {isPregnant && (
              <div className="space-y-3">
                {/* LMP, EDD & Gestational Age Calculator */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-white rounded-lg border border-rose-200">
                  <div>
                    <label className="block text-2xs font-bold text-slate-700 mb-1">
                      LMP (Last Menstrual Period Date)
                    </label>
                    <input
                      type="date"
                      value={lmp}
                      onChange={e => handleLmpChange(e.target.value)}
                      className="w-full px-3 py-1.5 bg-rose-50/50 border border-rose-200 rounded-lg font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-2xs font-bold text-rose-800 mb-1">
                      Estimated Due Date (EDD)
                    </label>
                    <input
                      type="date"
                      value={edd}
                      onChange={e => setEdd(e.target.value)}
                      className="w-full px-3 py-1.5 bg-rose-100 border border-rose-300 rounded-lg font-bold text-rose-900"
                    />
                  </div>

                  <div>
                    <label className="block text-2xs font-bold text-slate-700 mb-1">
                      Gestational Age (Calculated)
                    </label>
                    <div className="px-3 py-1.5 bg-rose-50 border border-rose-200 rounded-lg font-bold text-rose-800">
                      {gestationalAgeWeeks} Weeks
                    </div>
                  </div>
                </div>

                {/* Obstetric History */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-2xs">
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Gravida (G)</label>
                    <input
                      type="number"
                      min="0"
                      value={gravida}
                      onChange={e => setGravida(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Para (P)</label>
                    <input
                      type="number"
                      min="0"
                      value={para}
                      onChange={e => setPara(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Abortions (A)</label>
                    <input
                      type="number"
                      min="0"
                      value={abortions}
                      onChange={e => setAbortions(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Living Children</label>
                    <input
                      type="number"
                      min="0"
                      value={livingChildren}
                      onChange={e => setLivingChildren(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                </div>

                {/* Fetal Status */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-2xs font-semibold text-slate-700 mb-1">
                      Fundal Height (cm)
                    </label>
                    <input
                      type="number"
                      value={fundalHeightCm || ''}
                      onChange={e => setFundalHeightCm(parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-2xs font-semibold text-slate-700 mb-1">
                      Fetal Heart Rate (bpm)
                    </label>
                    <input
                      type="number"
                      value={fetalHeartRate || ''}
                      onChange={e => setFetalHeartRate(parseInt(e.target.value) || 0)}
                      placeholder="e.g. 142"
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg font-bold text-rose-800"
                    />
                  </div>
                  <div>
                    <label className="block text-2xs font-semibold text-slate-700 mb-1">
                      Fetal Presentation
                    </label>
                    <select
                      value={fetalPresentation}
                      onChange={e => setFetalPresentation(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg"
                    >
                      <option value="Cephalic">Cephalic / Vertex</option>
                      <option value="Breech">Breech</option>
                      <option value="Transverse">Transverse Lie</option>
                      <option value="Unstable">Unstable / Variable</option>
                    </select>
                  </div>
                </div>

                {/* Ultrasound Doppler Notes */}
                <div>
                  <label className="block text-2xs font-semibold text-slate-700 mb-1">
                    Obstetric Ultrasound & Doppler Findings
                  </label>
                  <input
                    type="text"
                    value={ultrasoundFindings}
                    onChange={e => setUltrasoundFindings(e.target.value)}
                    placeholder="Single live fetus, liquor AFI 12cm, placenta posterior..."
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Section 4: Complaints, Diagnosis & Plan */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
              <FileText className="w-4 h-4 text-teal-600" />
              <span>3. Clinical Assessment & Management Plan</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Chief Complaint
                </label>
                <input
                  type="text"
                  placeholder="e.g. Routine 32w ANC check, back pain, headache..."
                  value={chiefComplaint}
                  onChange={e => setChiefComplaint(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Clinical Diagnosis *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Primigravida at 32 Weeks with Mild Gestational HTN"
                  value={diagnosis}
                  onChange={e => setDiagnosis(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Treatment Plan & Advice
              </label>
              <textarea
                rows={3}
                value={treatmentPlan}
                onChange={e => setTreatmentPlan(e.target.value)}
                placeholder="1. Continue prenatal multivitamins and iron...\n2. Bed rest in left lateral position..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Next Follow-up Date
                </label>
                <input
                  type="date"
                  value={followUpDate}
                  onChange={e => setFollowUpDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Doctor's Private Notes
                </label>
                <input
                  type="text"
                  value={doctorNotes}
                  onChange={e => setDoctorNotes(e.target.value)}
                  placeholder="Patient reassured, informed about warning signs"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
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
              <span>Save Clinical Visit Record</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
