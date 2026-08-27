import React, { useState, useEffect } from 'react';
import {
  Users,
  Calendar,
  Stethoscope,
  DollarSign,
  AlertTriangle,
  Receipt,
  Pill,
  ArrowRight,
  CheckCircle2,
  Clock,
  Plus,
  TrendingUp,
  FileText,
  Activity,
  ShoppingBag
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Patient, Appointment, Prescription, PharmacySale } from '../../types';

interface DashboardViewProps {
  onNavigate: (view: string, data?: any) => void;
  onOpenNewPatient: () => void;
  onOpenNewAppointment: () => void;
  onOpenNewConsultation: () => void;
  onOpenPOS: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  onOpenNewPatient,
  onOpenNewAppointment,
  onOpenNewConsultation,
  onOpenPOS
}) => {
  const [stats, setStats] = useState(dbStore.getDashboardStats());
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [sales, setSales] = useState<PharmacySale[]>([]);
  const [lowStockMeds, setLowStockMeds] = useState<any[]>([]);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setStats(dbStore.getDashboardStats());
    const allPatients = dbStore.getPatients();
    setPatients(allPatients.slice(0, 5));

    const todayStr = new Date().toISOString().substring(0, 10);
    const allAppointments = dbStore.getAppointments();
    setAppointments(allAppointments.slice(0, 5));

    const allPrescriptions = dbStore.getPrescriptions();
    setPrescriptions(allPrescriptions.slice(0, 5));

    const allSales = dbStore.getPharmacySales();
    setSales(allSales.slice(0, 5));

    const meds = dbStore.getMedicines().filter(m => m.totalStock <= m.minStockLevel);
    setLowStockMeds(meds.slice(0, 4));
  };

  const getPatientName = (patientId: number): string => {
    const p = dbStore.getPatientById(patientId);
    return p ? p.fullName : `Patient #${patientId}`;
  };

  const getDoctorName = (doctorId: number): string => {
    const d = dbStore.getDoctorById(doctorId);
    return d ? d.fullName : `Doctor #${doctorId}`;
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-800 to-slate-900 rounded-2xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-teal-700/60 text-teal-100 text-xs font-semibold mb-2">
            <Activity className="w-3.5 h-3.5" />
            <span>Hospital Operational Control Center</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            Yasmeen Maternity & Medical Center
          </h1>
          <p className="text-teal-100/80 text-sm mt-1">
            Near Raiwind / Sundar Road, Lahore • Real-time clinical queue & local register
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            id="dash-quick-patient-btn"
            onClick={onOpenNewPatient}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-xs rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Patient Intake</span>
          </button>
          <button
            id="dash-quick-appt-btn"
            onClick={onOpenNewAppointment}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white font-medium text-xs rounded-lg transition-colors border border-white/20 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </button>
          <button
            id="dash-quick-consult-btn"
            onClick={onOpenNewConsultation}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white font-medium text-xs rounded-lg transition-colors border border-white/20 cursor-pointer"
          >
            <Stethoscope className="w-4 h-4" />
            <span>OPD Visit</span>
          </button>
          <button
            id="dash-quick-pos-btn"
            onClick={onOpenPOS}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Pharmacy POS</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: Today's Patients & Total */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-teal-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Patients
            </span>
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">
              {stats.totalPatients}
            </span>
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              +{stats.todayPatients} Today
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2 flex items-center justify-between">
            <span>Active Digital Records</span>
            <button
              onClick={() => onNavigate('patients')}
              className="text-teal-600 hover:text-teal-700 font-medium flex items-center"
            >
              View all <ArrowRight className="w-3 h-3 ml-0.5" />
            </button>
          </p>
        </div>

        {/* Card 2: Today's Appointments & Queue */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-teal-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Today's Appointments
            </span>
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">
              {stats.todayAppointments}
            </span>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              {stats.todayConsultations} Consulted
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2 flex items-center justify-between">
            <span>OPD & Maternity Schedule</span>
            <button
              onClick={() => onNavigate('appointments')}
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
            >
              Queue <ArrowRight className="w-3 h-3 ml-0.5" />
            </button>
          </p>
        </div>

        {/* Card 3: Today's Revenue */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-teal-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Today's Collections
            </span>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">
              ₨ {stats.todayRevenue.toLocaleString()}
            </span>
            <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              Total: ₨ {stats.totalRevenue.toLocaleString()}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2 flex items-center justify-between">
            <span>OPD + Pharmacy Intake</span>
            <button
              onClick={() => onNavigate('billing')}
              className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center"
            >
              Invoices <ArrowRight className="w-3 h-3 ml-0.5" />
            </button>
          </p>
        </div>

        {/* Card 4: Low Stock & Expiry Warning */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Stock Warnings
            </span>
            <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-amber-600">
              {stats.lowStockCount}
            </span>
            <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
              {stats.expiringSoonCount} Expiring Soon
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2 flex items-center justify-between">
            <span>Pending dues: ₨ {stats.pendingPayments.toLocaleString()}</span>
            <button
              onClick={() => onNavigate('pharmacy')}
              className="text-amber-600 hover:text-amber-700 font-medium flex items-center"
            >
              Restock <ArrowRight className="w-3 h-3 ml-0.5" />
            </button>
          </p>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Recent Patients & Today's Appointments Queue */}
        <div className="lg:col-span-2 space-y-6 min-w-0">
          {/* Recent Patients Table Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900 text-sm">
                  Recently Registered Patients
                </h2>
                <p className="text-xs text-slate-500">
                  Latest clinical intakes and antenatal registrations
                </p>
              </div>
              <button
                onClick={() => onNavigate('patients')}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center space-x-1"
              >
                <span>View Full Registry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                  <tr>
                    <th className="py-2.5 px-4">MR Number</th>
                    <th className="py-2.5 px-4">Patient Name</th>
                    <th className="py-2.5 px-4">Guardian</th>
                    <th className="py-2.5 px-4">Phone / City</th>
                    <th className="py-2.5 px-4">Type</th>
                    <th className="py-2.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {patients.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-teal-700">
                        {p.mrNumber}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">{p.fullName}</div>
                        <div className="text-slate-500 text-2xs">
                          {p.age} yrs • {p.gender} • Blood: {p.bloodGroup || 'N/A'}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {p.guardianName} ({p.guardianRelation})
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        <div>{p.phone}</div>
                        <div className="text-2xs text-slate-400">{p.city}</div>
                      </td>
                      <td className="py-3 px-4">
                        {p.isMaternityPatient ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                            Maternity / ANC
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                            General OPD
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => onNavigate('patients', { patientId: p.id })}
                          className="px-2.5 py-1 text-2xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded border border-teal-200 transition-colors cursor-pointer"
                        >
                          View File
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Today's Appointments & Consultations */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900 text-sm">
                  Today's OPD & ANC Appointment Queue
                </h2>
                <p className="text-xs text-slate-500">
                  Scheduled consultations for Dr. Yasmeen & Dr. Tariq
                </p>
              </div>
              <button
                onClick={() => onNavigate('appointments')}
                className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center space-x-1"
              >
                <span>Full Schedule</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {appointments.length === 0 ? (
                <div className="p-6 text-center text-slate-500 text-xs">
                  No appointments booked for today yet.
                </div>
              ) : (
                appointments.map(a => (
                  <div
                    key={a.id}
                    className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-200 text-teal-700 flex flex-col items-center justify-center font-bold">
                        <span className="text-2xs uppercase">Token</span>
                        <span className="text-sm leading-none">#{a.tokenNumber}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 text-xs">
                          {getPatientName(a.patientId)}
                        </div>
                        <div className="text-slate-500 text-2xs flex items-center space-x-2 mt-0.5">
                          <span className="font-medium text-slate-700">{getDoctorName(a.doctorId)}</span>
                          <span>•</span>
                          <span>{a.appointmentType}</span>
                          <span>•</span>
                          <span className="flex items-center text-slate-600">
                            <Clock className="w-3 h-3 mr-0.5" /> {a.appointmentTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-2xs font-semibold ${
                          a.status === 'Confirmed'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : a.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {a.status}
                      </span>
                      <button
                        onClick={() => onNavigate('consultations', { appointmentId: a.id, patientId: a.patientId })}
                        className="px-2.5 py-1 text-2xs font-medium text-white bg-teal-600 hover:bg-teal-500 rounded shadow-2xs transition-colors cursor-pointer"
                      >
                        Consult Now
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Low-Stock Alerts, Recent Rx & POS Activity */}
        <div className="space-y-6 min-w-0">
          {/* Low Stock Medicine Alert Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2 text-amber-800">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span className="font-bold text-xs">Pharmacy Stock Warnings</span>
              </div>
              <button
                onClick={() => onNavigate('pharmacy')}
                className="text-2xs font-semibold text-teal-600 hover:text-teal-700"
              >
                Manage Stock
              </button>
            </div>

            <div className="mt-3 space-y-2.5">
              {lowStockMeds.length === 0 ? (
                <div className="text-xs text-slate-500 text-center py-4 flex items-center justify-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>All medicine stock levels are healthy.</span>
                </div>
              ) : (
                lowStockMeds.map(m => (
                  <div
                    key={m.id}
                    className="p-2.5 bg-amber-50/70 rounded-lg border border-amber-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900">{m.name}</div>
                      <div className="text-2xs text-amber-800">
                        Min required: {m.minStockLevel} {m.unit}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-2 py-0.5 bg-amber-200 text-amber-900 font-bold rounded text-xs">
                        {m.totalStock} {m.unit} left
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Prescriptions */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2 text-slate-900">
                <FileText className="w-4 h-4 text-teal-600" />
                <span className="font-bold text-xs">Recent Prescriptions</span>
              </div>
              <button
                onClick={() => onNavigate('prescriptions')}
                className="text-2xs font-semibold text-teal-600 hover:text-teal-700"
              >
                View all
              </button>
            </div>

            <div className="mt-3 divide-y divide-slate-100">
              {prescriptions.map(rx => (
                <div key={rx.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-slate-900">
                      {getPatientName(rx.patientId)}
                    </div>
                    <div className="text-2xs text-slate-500">
                      {rx.prescriptionNumber} • {rx.items.length} Medicines
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigate('prescriptions', { printRxId: rx.id })}
                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-2xs font-semibold transition-colors cursor-pointer"
                  >
                    Print Rx
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Pharmacy POS Transactions */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2 text-slate-900">
                <ShoppingBag className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-xs">Recent Pharmacy Sales</span>
              </div>
              <button
                onClick={() => onNavigate('pharmacy_pos')}
                className="text-2xs font-semibold text-emerald-600 hover:text-emerald-700"
              >
                Open POS
              </button>
            </div>

            <div className="mt-3 divide-y divide-slate-100">
              {sales.map(s => (
                <div key={s.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-slate-900">
                      {s.customerName}
                    </div>
                    <div className="text-2xs text-slate-500">
                      {s.invoiceNumber} • {s.items.length} Items
                    </div>
                  </div>
                  <div className="text-right font-bold text-emerald-700">
                    ₨ {s.grandTotal.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
