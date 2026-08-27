import React, { useState, useEffect } from 'react';
import {
  FlaskConical,
  Plus,
  Search,
  Printer,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  User,
  Eye
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { LabOrder, Patient, Doctor } from '../../types';

interface LabOrdersViewProps {
  onOpenNewLabOrder: () => void;
  onPrintLabReport: (orderId: number) => void;
  onViewPatient: (patientId: number) => void;
}

export const LabOrdersView: React.FC<LabOrdersViewProps> = ({
  onOpenNewLabOrder,
  onPrintLabReport,
  onViewPatient
}) => {
  const [orders, setOrders] = useState<LabOrder[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Completed' | 'Pending'>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setOrders(dbStore.getLabOrders());
  };

  const getPatient = (id: number): Patient | undefined => {
    return dbStore.getPatientById(id);
  };

  const getDoctor = (id?: number): Doctor | undefined => {
    return id ? dbStore.getDoctorById(id) : undefined;
  };

  const filtered = orders.filter(o => {
    const p = getPatient(o.patientId);
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p && p.fullName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p && p.mrNumber.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <span>Diagnostic Laboratory & Ultrasound Reports</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
              {filtered.length} Investigations
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete Blood Count (CBC), Obstetric Doppler Ultrasound, Urine RE, Blood Group & Antenatal Profiles
          </p>
        </div>

        <button
          id="btn-new-lab-order"
          onClick={onOpenNewLabOrder}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-medium text-xs rounded-lg shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Order Diagnostic Test / Ultrasound</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search test orders by Order # (LAB-2026-000001), Test Name (e.g. CBC, Ultrasound), Patient Name..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-teal-600"
          />
        </div>

        <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              statusFilter === 'all' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            All Reports ({orders.length})
          </button>
          <button
            onClick={() => setStatusFilter('Completed')}
            className={`px-3 py-1 rounded-md font-medium transition-colors flex items-center space-x-1 ${
              statusFilter === 'Completed' ? 'bg-emerald-50 text-emerald-800 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Ready / Verified</span>
          </button>
          <button
            onClick={() => setStatusFilter('Pending')}
            className={`px-3 py-1 rounded-md font-medium transition-colors flex items-center space-x-1 ${
              statusFilter === 'Pending' ? 'bg-amber-50 text-amber-800 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Processing</span>
          </button>
        </div>
      </div>

      {/* Lab Orders List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500 text-xs">
            <FlaskConical className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="font-semibold text-slate-700">No laboratory test orders match your filter.</p>
          </div>
        ) : (
          filtered.map(order => {
            const patient = getPatient(order.patientId);
            const doctor = getDoctor(order.doctorId);

            return (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 hover:border-teal-300 transition-colors space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center font-bold text-xs shrink-0">
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-xs text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                          {order.orderNumber}
                        </span>
                        <button
                          onClick={() => onViewPatient(order.patientId)}
                          className="font-bold text-slate-900 hover:text-teal-600 text-sm transition-colors text-left"
                        >
                          {patient?.fullName}
                        </button>
                        <span className="text-2xs text-slate-400 font-mono">({patient?.mrNumber})</span>
                      </div>
                      <div className="text-2xs text-slate-500 mt-0.5">
                        Category: <strong>{order.testCategory}</strong> • Ordered by:{' '}
                        <strong>{doctor?.fullName || 'OPD Attending'}</strong> • Date: {order.orderDate}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-2xs font-bold ${
                        order.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {order.status}
                    </span>

                    <button
                      onClick={() => onPrintLabReport(order.id)}
                      className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-2xs font-semibold shadow-2xs transition-colors flex items-center space-x-1 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Lab Report</span>
                    </button>
                  </div>
                </div>

                {/* Test Name & Summary */}
                <div className="text-xs">
                  <span className="font-bold text-slate-800 text-sm">{order.testName}</span>
                </div>

                {/* Parameters & Values Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs bg-slate-50/50 rounded-lg overflow-hidden border border-slate-100">
                    <thead className="bg-slate-100 text-slate-600 font-semibold text-2xs uppercase">
                      <tr>
                        <th className="py-2 px-3">Test Parameter / Analyte</th>
                        <th className="py-2 px-3">Measured Result</th>
                        <th className="py-2 px-3">Units</th>
                        <th className="py-2 px-3">Standard Reference Range</th>
                        <th className="py-2 px-3 text-center">Status Flag</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {order.results.map((r, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="py-2 px-3 font-semibold text-slate-800">{r.parameter}</td>
                          <td className="py-2 px-3 font-bold text-slate-900">{r.value}</td>
                          <td className="py-2 px-3 text-slate-600 font-mono text-2xs">{r.unit}</td>
                          <td className="py-2 px-3 text-slate-600 text-2xs">{r.referenceRange}</td>
                          <td className="py-2 px-3 text-center">
                            <span
                              className={`px-2 py-0.5 rounded text-3xs font-bold ${
                                r.isNormal
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {r.isNormal ? 'NORMAL' : 'ABNORMAL'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {order.comments && (
                  <p className="text-2xs text-slate-600 bg-slate-50 p-2.5 rounded-lg">
                    <strong>Pathologist / Sonologist Impression:</strong> {order.comments}
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
