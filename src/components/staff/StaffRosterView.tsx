import React, { useState, useEffect } from 'react';
import {
  UserCheck,
  Plus,
  Search,
  Phone,
  Mail,
  Clock,
  Award,
  Stethoscope,
  Calendar
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Doctor } from '../../types';

export const StaffRosterView: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setDoctors(dbStore.getDoctors());
  }, []);

  const filtered = doctors.filter(d =>
    d.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <span>Doctors, Clinical Staff & Duty Rosters</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
              {filtered.length} Consultants
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Obstetricians, Pediatricians, General Physicians, PMDC credentials, consultation fees, and weekly duty shifts
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search doctors by Name, Specialty (e.g. Obstetrics, Pediatrics), PMDC Reg..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-teal-600"
          />
        </div>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(doc => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 hover:border-teal-400 transition-all space-y-4"
          >
            <div className="flex items-start space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center font-bold text-base shrink-0">
                {doc.fullName.charAt(4) || 'D'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-sm truncate">{doc.fullName}</h3>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-3xs font-bold bg-emerald-100 text-emerald-800">
                    Active
                  </span>
                </div>
                <p className="text-2xs font-semibold text-teal-700 mt-0.5">{doc.specialization}</p>
                <p className="text-3xs text-slate-500">{doc.qualification}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between text-2xs">
                <span className="text-slate-500">PMDC Registration:</span>
                <span className="font-mono font-bold text-slate-800">{doc.pmdcNumber}</span>
              </div>
              <div className="flex items-center justify-between text-2xs">
                <span className="text-slate-500">Department:</span>
                <span className="font-semibold text-slate-800">{doc.department}</span>
              </div>
              <div className="flex items-center justify-between text-2xs">
                <span className="text-slate-500">OPD Consultation Fee:</span>
                <span className="font-bold text-emerald-700">₨ {doc.consultationFee.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-2xs">
                <span className="text-slate-500">Duty Shift Schedule:</span>
                <span className="font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                  {doc.shiftTiming}
                </span>
              </div>
              <div className="flex items-center justify-between text-2xs">
                <span className="text-slate-500">Available Days:</span>
                <span className="text-slate-700">{doc.availableDays}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-2xs text-slate-600">
              <div className="flex items-center space-x-1">
                <Phone className="w-3 h-3 text-teal-600" />
                <span>{doc.phone}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail className="w-3 h-3 text-slate-400" />
                <span className="truncate max-w-[120px]">{doc.email}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
