import React, { useState, useEffect } from 'react';
import {
  Stethoscope,
  Plus,
  Search,
  Baby,
  Calendar,
  Eye,
  FileText,
  Clock,
  Heart,
  Activity
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Consultation, Patient, Doctor } from '../../types';

interface ConsultationListViewProps {
  onOpenNewConsultation: () => void;
  onViewPatient: (patientId: number) => void;
  onCreatePrescriptionForConsultation: (consultationId: number, patientId: number) => void;
}

export const ConsultationListView: React.FC<ConsultationListViewProps> = ({
  onOpenNewConsultation,
  onViewPatient,
  onCreatePrescriptionForConsultation
}) => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'maternity' | 'general'>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setConsultations(dbStore.getConsultations());
  };

  const getPatient = (id: number): Patient | undefined => {
    return dbStore.getPatientById(id);
  };

  const getDoctor = (id: number): Doctor | undefined => {
    return dbStore.getDoctorById(id);
  };

  const filtered = consultations.filter(c => {
    const p = getPatient(c.patientId);
    const matchesSearch =
      c.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.chiefComplaint.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p && p.fullName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p && p.mrNumber.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType =
      filterType === 'all'
        ? true
        : filterType === 'maternity'
        ? c.isPregnant
        : !c.isPregnant;

    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <span>OPD & Obstetric Clinical Consultations</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
              {filtered.length} Visits
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Clinical vitals, antenatal examination notes, ultrasound doppler logs, and diagnoses
          </p>
        </div>

        <button
          id="btn-new-consultation"
          onClick={onOpenNewConsultation}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-medium text-xs rounded-lg shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Record OPD / Maternity Visit</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search consultations by Diagnosis, Patient Name, MR Number, Symptoms..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-teal-600"
          />
        </div>

        <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              filterType === 'all' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            All Visits
          </button>
          <button
            onClick={() => setFilterType('maternity')}
            className={`px-3 py-1 rounded-md font-medium transition-colors flex items-center space-x-1 ${
              filterType === 'maternity' ? 'bg-rose-50 text-rose-700 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            <Baby className="w-3.5 h-3.5" />
            <span>Maternity (ANC)</span>
          </button>
          <button
            onClick={() => setFilterType('general')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              filterType === 'general' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            General OPD
          </button>
        </div>
      </div>

      {/* Consultations List Cards */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500 text-xs">
            <Stethoscope className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="font-semibold text-slate-700">No consultation records match your query.</p>
          </div>
        ) : (
          filtered.map(c => {
            const patient = getPatient(c.patientId);
            const doctor = getDoctor(c.doctorId);

            return (
              <div
                key={c.id}
                className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 hover:border-teal-300 transition-colors space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center font-bold text-sm shrink-0">
                      {patient?.fullName.charAt(0) || 'P'}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => onViewPatient(c.patientId)}
                          className="font-bold text-slate-900 hover:text-teal-600 text-sm transition-colors text-left"
                        >
                          {patient?.fullName}
                        </button>
                        <span className="font-mono text-2xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                          {patient?.mrNumber}
                        </span>
                        {c.isPregnant && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                            <Baby className="w-3 h-3 mr-1" /> Antenatal (32w)
                          </span>
                        )}
                      </div>
                      <div className="text-2xs text-slate-500 mt-0.5">
                        Consultant: <strong>{doctor?.fullName}</strong> • Date: {c.visitDate}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onCreatePrescriptionForConsultation(c.id, c.patientId)}
                      className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-lg text-2xs font-semibold transition-colors flex items-center space-x-1 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Issue Rx</span>
                    </button>
                    <button
                      onClick={() => onViewPatient(c.patientId)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-2xs font-semibold transition-colors cursor-pointer"
                    >
                      View File
                    </button>
                  </div>
                </div>

                {/* Vitals Summary Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 text-2xs">
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">BP</span>
                    <span className="font-bold text-slate-800">{c.bpSystolic}/{c.bpDiastolic}</span>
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
                    <span className="font-bold text-slate-800">{c.weightKg} kg</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">BMI</span>
                    <span className="font-bold text-slate-800">{c.bmi}</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">SpO2</span>
                    <span className="font-bold text-slate-800">{c.spO2}%</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-slate-400 block">Sugar</span>
                    <span className="font-bold text-slate-800">{c.bloodSugarRandom || 'N/A'}</span>
                  </div>
                </div>

                {/* Maternity Strip if pregnant */}
                {c.isPregnant && (
                  <div className="p-3 bg-rose-50/70 border border-rose-200 rounded-lg text-2xs text-rose-950 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span><strong>LMP:</strong> {c.lmp}</span>
                    <span><strong>EDD:</strong> <span className="font-bold text-rose-700">{c.edd}</span></span>
                    <span><strong>GA:</strong> {c.gestationalAgeWeeks} Wks</span>
                    <span><strong>Obstetric:</strong> G{c.gravida} P{c.para} A{c.abortions} L{c.livingChildren}</span>
                    <span><strong>FHR:</strong> {c.fetalHeartRate} bpm ({c.fetalPresentation})</span>
                  </div>
                )}

                {/* Diagnosis & Notes */}
                <div className="text-xs space-y-1">
                  <div>
                    <span className="font-bold text-slate-700">Diagnosis: </span>
                    <span className="font-semibold text-teal-800">{c.diagnosis}</span>
                  </div>
                  <p className="text-2xs text-slate-600">
                    <strong>Treatment Plan: </strong> {c.treatmentPlan}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
