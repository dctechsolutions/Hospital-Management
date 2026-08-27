import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Stethoscope,
  User,
  Phone
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Appointment, Doctor, Patient } from '../../types';

interface AppointmentsViewProps {
  onOpenNewAppointment: () => void;
  onStartConsultation: (appointmentId: number, patientId: number) => void;
}

export const AppointmentsView: React.FC<AppointmentsViewProps> = ({
  onOpenNewAppointment,
  onStartConsultation
}) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().substring(0, 10));

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setAppointments(dbStore.getAppointments());
    setDoctors(dbStore.getDoctors());
  };

  const getPatient = (id: number): Patient | undefined => {
    return dbStore.getPatientById(id);
  };

  const getDoctor = (id: number): Doctor | undefined => {
    return dbStore.getDoctorById(id);
  };

  const handleUpdateStatus = (id: number, newStatus: any) => {
    dbStore.updateAppointmentStatus(id, newStatus);
    loadData();
  };

  const filteredAppointments = appointments.filter(a => {
    const matchesDoc = selectedDoctorId === 'all' || a.doctorId === parseInt(selectedDoctorId);
    const matchesStatus = selectedStatus === 'all' || a.status === selectedStatus;
    const matchesDate = !selectedDate || a.appointmentDate === selectedDate;
    return matchesDoc && matchesStatus && matchesDate;
  });

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <span>OPD & Antenatal Appointment Scheduling</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-semibold">
              {filteredAppointments.length} Tokens
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage daily outpatient tokens, consultant clinic rosters, and live consultation queue
          </p>
        </div>

        <button
          id="btn-book-new-appointment"
          onClick={onOpenNewAppointment}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-medium text-xs rounded-lg shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Book New Appointment</span>
        </button>
      </div>

      {/* Filter Ribbon */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          {/* Date Picker */}
          <div>
            <label className="block text-2xs font-bold text-slate-500 uppercase mb-1">
              Appointment Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
            />
          </div>

          {/* Doctor Filter */}
          <div>
            <label className="block text-2xs font-bold text-slate-500 uppercase mb-1">
              Attending Consultant
            </label>
            <select
              value={selectedDoctorId}
              onChange={e => setSelectedDoctorId(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700"
            >
              <option value="all">All Doctors</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>
                  {d.fullName} ({d.department})
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-2xs font-bold text-slate-500 uppercase mb-1">
              Queue Status
            </label>
            <select
              value={selectedStatus}
              onChange={e => setSelectedStatus(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700"
            >
              <option value="all">All Statuses</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Confirmed">Confirmed</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="No Show">No Show</option>
            </select>
          </div>
        </div>

        {/* Quick Date Shortcuts */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => setSelectedDate(new Date().toISOString().substring(0, 10))}
            className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold rounded-lg border border-teal-200 transition-colors"
          >
            Today's Queue
          </button>
          <button
            onClick={() => setSelectedDate('')}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors"
          >
            Show All Dates
          </button>
        </div>
      </div>

      {/* Appointment Cards / Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-2xs">
              <tr>
                <th className="py-3 px-4">Token #</th>
                <th className="py-3 px-4">Time & Date</th>
                <th className="py-3 px-4">Patient Profile</th>
                <th className="py-3 px-4">Consultant</th>
                <th className="py-3 px-4">Visit Type & Reason</th>
                <th className="py-3 px-4">Queue Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-700">No appointments found for selected filters.</p>
                  </td>
                </tr>
              ) : (
                filteredAppointments.map(appt => {
                  const patient = getPatient(appt.patientId);
                  const doctor = getDoctor(appt.doctorId);

                  return (
                    <tr key={appt.id} className="hover:bg-slate-50/80 transition-colors">
                      {/* Token Number */}
                      <td className="py-3 px-4">
                        <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex flex-col items-center justify-center font-bold">
                          <span className="text-3xs uppercase text-teal-600">Token</span>
                          <span className="text-base leading-none">#{appt.tokenNumber}</span>
                        </div>
                      </td>

                      {/* Time & Date */}
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900 flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-teal-600" />
                          <span>{appt.appointmentTime}</span>
                        </div>
                        <div className="text-2xs text-slate-500 mt-0.5">
                          {appt.appointmentDate}
                        </div>
                      </td>

                      {/* Patient */}
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">
                          {patient?.fullName || `Patient #${appt.patientId}`}
                        </div>
                        <div className="text-2xs text-slate-500">
                          MR: <span className="font-mono text-teal-700 font-semibold">{patient?.mrNumber}</span> • Ph: {patient?.phone}
                        </div>
                      </td>

                      {/* Doctor */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-800">
                          {doctor?.fullName || `Doctor #${appt.doctorId}`}
                        </div>
                        <div className="text-2xs text-slate-500">
                          {doctor?.specialization}
                        </div>
                      </td>

                      {/* Visit Type */}
                      <td className="py-3 px-4 max-w-xs">
                        <span className="font-medium text-slate-900 block">
                          {appt.appointmentType}
                        </span>
                        <span className="text-2xs text-slate-500 truncate block">
                          {appt.reason || 'General checkup'}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <select
                          value={appt.status}
                          onChange={e => handleUpdateStatus(appt.id, e.target.value)}
                          className={`px-2.5 py-1 rounded-md text-2xs font-semibold border ${
                            appt.status === 'Completed'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : appt.status === 'Confirmed'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : appt.status === 'Cancelled'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          <option value="Scheduled">Scheduled</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                          <option value="No Show">No Show</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => onStartConsultation(appt.id, appt.patientId)}
                          className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-2xs font-semibold shadow-2xs transition-colors flex items-center space-x-1 ml-auto cursor-pointer"
                        >
                          <Stethoscope className="w-3.5 h-3.5" />
                          <span>Start Visit</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
