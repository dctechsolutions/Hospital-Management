import React, { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Filter,
  UserCheck,
  Phone,
  FileText,
  Calendar,
  AlertCircle,
  Eye,
  Edit2,
  Trash2,
  Heart,
  Baby
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Patient } from '../../types';

interface PatientListViewProps {
  onOpenNewPatient: () => void;
  onViewPatient: (patientId: number) => void;
  onEditPatient: (patient: Patient) => void;
  onOpenAppointmentForPatient: (patientId: number) => void;
  onOpenConsultationForPatient: (patientId: number) => void;
}

export const PatientListView: React.FC<PatientListViewProps> = ({
  onOpenNewPatient,
  onViewPatient,
  onEditPatient,
  onOpenAppointmentForPatient,
  onOpenConsultationForPatient
}) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'maternity' | 'general'>('all');
  const [filterGender, setFilterGender] = useState<'all' | 'Female' | 'Male'>('all');

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = () => {
    setPatients(dbStore.getPatients());
  };

  const filteredPatients = patients.filter(p => {
    const matchesSearch =
      p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.mrNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm) ||
      p.cnic.includes(searchTerm) ||
      p.guardianName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType =
      filterType === 'all'
        ? true
        : filterType === 'maternity'
        ? p.isMaternityPatient
        : !p.isMaternityPatient;

    const matchesGender = filterGender === 'all' || p.gender === filterGender;

    return matchesSearch && matchesType && matchesGender;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <span>Patient Registry & Electronic Health Records</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
              {filteredPatients.length} Records
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete demographic intake, maternity logs, medical history, and clinical file index
          </p>
        </div>

        <button
          id="btn-register-new-patient"
          onClick={onOpenNewPatient}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-medium text-xs rounded-lg shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Register New Patient</span>
        </button>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="patient-search-input"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search by MR number (YMMC-000001), Name, CNIC, Mobile phone, Guardian..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-teal-600 transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Maternity Filter */}
          <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                filterType === 'all' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-600'
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setFilterType('maternity')}
              className={`px-3 py-1 rounded-md font-medium transition-colors flex items-center space-x-1 ${
                filterType === 'maternity' ? 'bg-rose-50 text-rose-700 shadow-2xs font-semibold' : 'text-slate-600'
              }`}
            >
              <Baby className="w-3.5 h-3.5" />
              <span>Maternity / ANC</span>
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

          {/* Gender Filter */}
          <select
            value={filterGender}
            onChange={e => setFilterGender(e.target.value as any)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700"
          >
            <option value="all">All Genders</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
          </select>
        </div>
      </div>

      {/* Patient Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-2xs">
              <tr>
                <th className="py-3 px-4">MR Number</th>
                <th className="py-3 px-4">Patient Profile</th>
                <th className="py-3 px-4">Guardian Details</th>
                <th className="py-3 px-4">CNIC & Contacts</th>
                <th className="py-3 px-4">Clinical Highlights</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    <div className="max-w-xs mx-auto space-y-2">
                      <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
                      <div className="font-semibold text-slate-700 text-sm">No patients found</div>
                      <p className="text-2xs text-slate-500">
                        Try modifying your search criteria or register a new patient.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredPatients.map(patient => (
                  <tr key={patient.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="py-3 px-4 font-mono font-bold text-teal-700">
                      {patient.mrNumber}
                    </td>

                    <td className="py-3 px-4">
                      <button
                        onClick={() => onViewPatient(patient.id)}
                        className="font-bold text-slate-900 hover:text-teal-600 text-left transition-colors"
                      >
                        {patient.fullName}
                      </button>
                      <div className="text-slate-500 text-2xs mt-0.5">
                        {patient.age} yrs • {patient.gender} • Blood: <span className="font-semibold text-rose-600">{patient.bloodGroup || 'Not set'}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-slate-700">
                      <div>{patient.guardianName}</div>
                      <div className="text-2xs text-slate-400">({patient.guardianRelation})</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-slate-900 font-medium">{patient.phone}</div>
                      <div className="text-2xs text-slate-500 font-mono">
                        {patient.cnic || 'CNIC not provided'}
                      </div>
                    </td>

                    <td className="py-3 px-4 max-w-xs">
                      {patient.allergies && (
                        <div className="text-2xs text-rose-700 font-medium truncate">
                          ⚠️ Allergy: {patient.allergies}
                        </div>
                      )}
                      {patient.chronicConditions && (
                        <div className="text-2xs text-slate-600 truncate">
                          🩺 {patient.chronicConditions}
                        </div>
                      )}
                      {!patient.allergies && !patient.chronicConditions && (
                        <span className="text-2xs text-slate-400">No known allergies</span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      {patient.isMaternityPatient ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                          <Baby className="w-3 h-3 mr-1" /> Maternity (ANC)
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                          General OPD
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <button
                          onClick={() => onViewPatient(patient.id)}
                          className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md transition-colors"
                          title="View Full Medical Record"
                        >
                          <Eye className="w-4 h-4 text-teal-600" />
                        </button>
                        <button
                          onClick={() => onOpenAppointmentForPatient(patient.id)}
                          className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md transition-colors"
                          title="Book Appointment"
                        >
                          <Calendar className="w-4 h-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => onOpenConsultationForPatient(patient.id)}
                          className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md transition-colors"
                          title="Start OPD Consultation"
                        >
                          <FileText className="w-4 h-4 text-emerald-600" />
                        </button>
                        <button
                          onClick={() => onEditPatient(patient)}
                          className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md transition-colors"
                          title="Edit Information"
                        >
                          <Edit2 className="w-4 h-4 text-slate-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
