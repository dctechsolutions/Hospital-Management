import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Plus,
  Search,
  Printer,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Clock,
  User,
  Filter,
  FileText
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Invoice, Patient } from '../../types';

interface BillingListViewProps {
  onOpenNewInvoice: () => void;
  onPrintInvoice: (invoiceId: number) => void;
  onViewPatient: (patientId: number) => void;
}

export const BillingListView: React.FC<BillingListViewProps> = ({
  onOpenNewInvoice,
  onPrintInvoice,
  onViewPatient
}) => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Paid' | 'Partial' | 'Unpaid'>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setInvoices(dbStore.getInvoices());
  };

  const getPatient = (id: number): Patient | undefined => {
    return dbStore.getPatientById(id);
  };

  const filtered = invoices.filter(inv => {
    const p = getPatient(inv.patientId);
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p && p.fullName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p && p.mrNumber.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || inv.paymentStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalBilled = filtered.reduce((acc, i) => acc + i.grandTotal, 0);
  const totalReceived = filtered.reduce((acc, i) => acc + i.paidAmount, 0);
  const totalOutstanding = filtered.reduce((acc, i) => acc + i.balanceDue, 0);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <span>Billing, Invoicing & Maternity Packages</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
              {filtered.length} Invoices
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Maternity package billing (Normal Delivery / C-Section), OPD consultations, lab charges, and payment tracking
          </p>
        </div>

        <button
          id="btn-create-invoice"
          onClick={onOpenNewInvoice}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-medium text-xs rounded-lg shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Generate New Hospital Invoice</span>
        </button>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-2xs font-bold text-slate-500 uppercase">Total Amount Billed</div>
            <div className="text-lg font-bold text-slate-900 mt-0.5">₨ {totalBilled.toLocaleString()}</div>
          </div>
          <div className="p-2.5 bg-slate-100 text-slate-700 rounded-lg">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-2xs font-bold text-emerald-700 uppercase">Total Cash Collected</div>
            <div className="text-lg font-bold text-emerald-800 mt-0.5">₨ {totalReceived.toLocaleString()}</div>
          </div>
          <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-lg">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-2xs font-bold text-rose-700 uppercase">Outstanding Receivables</div>
            <div className="text-lg font-bold text-rose-800 mt-0.5">₨ {totalOutstanding.toLocaleString()}</div>
          </div>
          <div className="p-2.5 bg-rose-50 text-rose-700 rounded-lg">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Search & Status Filter Ribbon */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search invoices by Invoice Number (INV-2026-000001), Patient Name, MR Number..."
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
            All ({invoices.length})
          </button>
          <button
            onClick={() => setStatusFilter('Paid')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              statusFilter === 'Paid' ? 'bg-emerald-50 text-emerald-800 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            Paid in Full
          </button>
          <button
            onClick={() => setStatusFilter('Partial')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              statusFilter === 'Partial' ? 'bg-amber-50 text-amber-800 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            Partial Due
          </button>
          <button
            onClick={() => setStatusFilter('Unpaid')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              statusFilter === 'Unpaid' ? 'bg-rose-50 text-rose-800 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            Unpaid
          </button>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-2xs">
              <tr>
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Patient Profile</th>
                <th className="py-3 px-4">Invoice Date</th>
                <th className="py-3 px-4">Services / Line Items</th>
                <th className="py-3 px-4 text-right">Total Bill</th>
                <th className="py-3 px-4 text-right">Paid</th>
                <th className="py-3 px-4 text-right">Balance Due</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-500">
                    <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-700">No invoices matching the criteria.</p>
                  </td>
                </tr>
              ) : (
                filtered.map(inv => {
                  const patient = getPatient(inv.patientId);

                  return (
                    <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-teal-800">
                        {inv.invoiceNumber}
                      </td>

                      <td className="py-3.5 px-4">
                        <button
                          onClick={() => onViewPatient(inv.patientId)}
                          className="font-bold text-slate-900 hover:text-teal-600 transition-colors text-left"
                        >
                          {patient?.fullName || `Patient #${inv.patientId}`}
                        </button>
                        <div className="text-2xs text-slate-500 font-mono">
                          MR: {patient?.mrNumber}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-700 font-medium">
                        {inv.invoiceDate}
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="truncate font-medium text-slate-800">
                          {inv.items.map(i => i.itemDescription).join(', ')}
                        </div>
                        <div className="text-3xs text-slate-400">
                          {inv.items.length} itemized charge(s)
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                        ₨ {inv.grandTotal.toLocaleString()}
                      </td>

                      <td className="py-3.5 px-4 text-right font-semibold text-emerald-700">
                        ₨ {inv.paidAmount.toLocaleString()}
                      </td>

                      <td className="py-3.5 px-4 text-right font-bold text-rose-700">
                        {inv.balanceDue > 0 ? `₨ ${inv.balanceDue.toLocaleString()}` : '—'}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-2xs font-bold ${
                            inv.paymentStatus === 'Paid'
                              ? 'bg-emerald-100 text-emerald-800'
                              : inv.paymentStatus === 'Partial'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {inv.paymentStatus}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onPrintInvoice(inv.id)}
                          className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-lg text-2xs font-semibold transition-colors flex items-center space-x-1 ml-auto cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Receipt</span>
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
