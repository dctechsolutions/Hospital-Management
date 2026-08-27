import React, { useState } from 'react';
import {
  BarChart3,
  Printer,
  Calendar,
  DollarSign,
  Users,
  Pill,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  FileText,
  CheckCircle,
  Clock,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { i18n } from '../../services/i18n';

type ReportType =
  | 'financial'
  | 'patients'
  | 'appointments'
  | 'pharmacy_sales'
  | 'stock_expiry'
  | 'expenses';

export const ReportsView: React.FC = () => {
  const [activeReport, setActiveReport] = useState<ReportType>('financial');
  const [dateRange, setDateRange] = useState<'today' | 'this_week' | 'this_month' | 'all'>('this_month');
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  const isRTL = i18n.isRTL();
  const settings = dbStore.getSettings();

  const patients = dbStore.getPatients();
  const doctors = dbStore.getDoctors();
  const appointments = dbStore.getAppointments();
  const consultations = dbStore.getConsultations();
  const invoices = dbStore.getInvoices();
  const sales = dbStore.getPharmacySales();
  const expenses = dbStore.getExpenses();
  const medicines = dbStore.getMedicines();
  const batches = dbStore.getBatches();

  const todayStr = new Date().toISOString().substring(0, 10);
  const currentMonthStr = new Date().toISOString().substring(0, 7);

  // Helper date filter
  const isWithinRange = (dateStr?: string) => {
    if (!dateStr) return false;
    const itemDate = dateStr.substring(0, 10);
    if (dateRange === 'today') {
      return itemDate === todayStr;
    }
    if (dateRange === 'this_month') {
      return itemDate.startsWith(currentMonthStr);
    }
    if (dateRange === 'this_week') {
      const now = new Date();
      const itemD = new Date(itemDate);
      const diffTime = Math.abs(now.getTime() - itemD.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    }
    return true; // 'all'
  };

  // Filtered collections
  const filteredPatients = patients.filter(p => isWithinRange(p.registrationDate));
  const filteredAppointments = appointments.filter(a => isWithinRange(a.appointmentDate));
  const filteredConsultations = consultations.filter(c => isWithinRange(c.visitDate));
  const filteredInvoices = invoices.filter(i => isWithinRange(i.invoiceDate));
  const filteredSales = sales.filter(s => isWithinRange(s.saleDate));
  const filteredExpenses = expenses.filter(e => isWithinRange(e.expenseDate));

  // Financial aggregates
  const totalHospitalBillingRev = filteredInvoices.reduce((sum, i) => sum + i.paidAmount, 0);
  const totalPharmacyRev = filteredSales.reduce((sum, s) => sum + s.grandTotal, 0);
  const totalGrossRevenue = totalHospitalBillingRev + totalPharmacyRev;
  const totalPeriodExpenses = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  const netIncome = totalGrossRevenue - totalPeriodExpenses;

  // Stock audit data
  const lowStockMeds = medicines.filter(m => m.totalStock <= m.minStockLevel && m.totalStock > 0);
  const outOfStockMeds = medicines.filter(m => m.totalStock === 0);
  const expiringBatches = batches.filter(b => b.status === 'expiring_soon');
  const expiredBatches = batches.filter(b => b.status === 'expired');

  const handlePrint = () => {
    window.print();
  };

  const reportTabs: { id: ReportType; title: string; titleUrdu: string; icon: any }[] = [
    { id: 'financial', title: 'Financial Summary', titleUrdu: 'مالیاتی گوشوارہ (آمدن و خرچ)', icon: DollarSign },
    { id: 'patients', title: 'Patient Registration', titleUrdu: 'مریضوں کی رجسٹریشن رپورٹ', icon: Users },
    { id: 'appointments', title: 'Appointments Report', titleUrdu: 'اپوائنٹمنٹس رپورٹ', icon: Calendar },
    { id: 'pharmacy_sales', title: 'Pharmacy Sales', titleUrdu: 'ادویات فروخت رپورٹ', icon: Pill },
    { id: 'stock_expiry', title: 'Stock & Expiry Audit', titleUrdu: 'اسٹاک و ایکسپائری رپورٹ', icon: AlertTriangle },
    { id: 'expenses', title: 'Expense Statement', titleUrdu: 'اخراجات کی تفصیل', icon: TrendingDown },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {isRTL ? 'ہسپتال رپورٹس و مالیاتی گوشوارے' : 'Hospital Reports & Financial Statements'}
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {isRTL
              ? 'مریضوں کی تعداد، او پی ڈی معائنے، ادویات سیلز اور آمدن و اخراجات کا جامع ریکارڈ'
              : 'Real-time financial audits, patient attendance metrics, pharmacy POS sales, and clinical stats.'}
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={dateRange}
            onChange={e => setDateRange(e.target.value as any)}
            className="px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 font-medium focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
          >
            <option value="today">{isRTL ? 'صرف آج' : "Today's"}</option>
            <option value="this_week">{isRTL ? 'اس ہفتے' : 'This Week'}</option>
            <option value="this_month">{isRTL ? 'رواں مہینہ' : 'This Month'}</option>
            <option value="all">{isRTL ? 'مکمل تاریخ' : 'All Time'}</option>
          </select>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{isRTL ? 'رپورٹ پرنٹ کریں' : 'Print A4 Report'}</span>
          </button>
        </div>
      </div>

      {/* Report Selection Tabs */}
      <div className="flex overflow-x-auto space-x-2 pb-1 border-b border-slate-200">
        {reportTabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeReport === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveReport(tab.id)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{isRTL ? tab.titleUrdu : tab.title}</span>
            </button>
          );
        })}
      </div>

      {/* REPORT CONTENT: FINANCIAL SUMMARY */}
      {activeReport === 'financial' && (
        <div className="space-y-6">
          {/* Key Metrics Bento */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              <div className="text-slate-500 text-xs font-medium mb-1">
                {isRTL ? 'ہسپتال بلنگ فیس' : 'Hospital OPD & Billing'}
              </div>
              <div className="text-xl font-bold text-slate-900">
                ₨ {totalHospitalBillingRev.toLocaleString()}
              </div>
              <p className="text-3xs text-slate-400 mt-1">{filteredInvoices.length} Invoices Paid</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              <div className="text-slate-500 text-xs font-medium mb-1">
                {isRTL ? 'فارمیسی ادویات سیلز' : 'Pharmacy Medicine Sales'}
              </div>
              <div className="text-xl font-bold text-teal-700">
                ₨ {totalPharmacyRev.toLocaleString()}
              </div>
              <p className="text-3xs text-slate-400 mt-1">{filteredSales.length} POS Sales</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              <div className="text-slate-500 text-xs font-medium mb-1">
                {isRTL ? 'ہسپتال کے کل اخراجات' : 'Hospital Expenses'}
              </div>
              <div className="text-xl font-bold text-rose-700">
                ₨ {totalPeriodExpenses.toLocaleString()}
              </div>
              <p className="text-3xs text-slate-400 mt-1">{filteredExpenses.length} Vouchers Recorded</p>
            </div>

            <div className={`p-4 rounded-xl border shadow-2xs ${netIncome >= 0 ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              <div className="text-xs font-bold mb-1">
                {isRTL ? 'خالص بچت / منافع' : 'Net Surplus / Income'}
              </div>
              <div className="text-2xl font-bold">
                ₨ {netIncome.toLocaleString()}
              </div>
              <p className="text-3xs mt-1 font-medium">
                {netIncome >= 0 ? 'Surplus Positive (+)' : 'Operating Deficit (-)'}
              </p>
            </div>
          </div>

          {/* Revenue Breakdown Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">
                {isRTL ? 'مالیاتی خلاصہ برائے منتخب مدت' : 'Financial Statement Details'}
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                Period: {dateRange.toUpperCase().replace('_', ' ')}
              </span>
            </div>
            <div className="p-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-slate-100 text-xs">
                  <span className="font-medium text-slate-700">1. OPD Consultations & Medical Procedures</span>
                  <span className="font-bold text-slate-900">₨ {totalHospitalBillingRev.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 text-xs">
                  <span className="font-medium text-slate-700">2. Pharmacy Counter Medicine Sales</span>
                  <span className="font-bold text-slate-900">₨ {totalPharmacyRev.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-200 text-xs font-bold bg-slate-50 px-2 rounded">
                  <span>TOTAL GROSS REVENUE (آمدن)</span>
                  <span className="text-teal-700">₨ {totalGrossRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100 text-xs text-rose-700">
                  <span className="font-medium">3. Less: Hospital Operating Expenses (اخراجات)</span>
                  <span className="font-bold">- ₨ {totalPeriodExpenses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-3 border-t-2 border-slate-900 text-sm font-bold bg-teal-50 px-2 rounded">
                  <span>NET HOSPITAL INCOME (خالص منافع / بچت)</span>
                  <span className={netIncome >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                    ₨ {netIncome.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REPORT: PATIENT REGISTRATIONS */}
      {activeReport === 'patients' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">
              {isRTL ? 'مریضوں کی فہرست' : 'Registered Patients in Period'} ({filteredPatients.length})
            </h3>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">MR Number</th>
                <th className="py-2.5 px-4">Patient Name</th>
                <th className="py-2.5 px-4">Father/Husband</th>
                <th className="py-2.5 px-4">Gender & Age</th>
                <th className="py-2.5 px-4">Phone</th>
                <th className="py-2.5 px-4">Reg Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map(p => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-mono font-bold text-teal-700">{p.mrNumber}</td>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">{p.fullName}</td>
                  <td className="py-2.5 px-4 text-slate-600">{p.guardianName || '—'}</td>
                  <td className="py-2.5 px-4">{p.gender}, {p.age} yrs</td>
                  <td className="py-2.5 px-4">{p.phone}</td>
                  <td className="py-2.5 px-4 text-slate-500">{p.registrationDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* REPORT: PHARMACY SALES */}
      {activeReport === 'pharmacy_sales' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">
              {isRTL ? 'فارمیسی سیلز کا ریکارڈ' : 'Pharmacy Counter Sales Statement'} ({filteredSales.length} Transactions)
            </h3>
            <span className="font-bold text-teal-700 text-sm">
              Total: ₨ {totalPharmacyRev.toLocaleString()}
            </span>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Invoice #</th>
                <th className="py-2.5 px-4">Date & Time</th>
                <th className="py-2.5 px-4">Customer</th>
                <th className="py-2.5 px-4">Items Count</th>
                <th className="py-2.5 px-4">Payment</th>
                <th className="py-2.5 px-4 text-right">Grand Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSales.map(s => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-mono font-bold text-blue-700">{s.invoiceNumber}</td>
                  <td className="py-2.5 px-4 text-slate-500">{s.saleDate}</td>
                  <td className="py-2.5 px-4 font-medium text-slate-900">{s.customerName || 'Walk-in'}</td>
                  <td className="py-2.5 px-4">{s.items.length} medicines</td>
                  <td className="py-2.5 px-4">{s.paymentMethod}</td>
                  <td className="py-2.5 px-4 text-right font-bold text-slate-900">₨ {s.grandTotal.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* REPORT: STOCK & EXPIRY AUDIT */}
      {activeReport === 'stock_expiry' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-rose-50 p-4 rounded-xl border border-rose-200">
              <div className="text-rose-700 font-bold text-xs">Expired Batches (Blocked)</div>
              <div className="text-2xl font-bold text-rose-900 mt-1">{expiredBatches.length}</div>
            </div>
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
              <div className="text-amber-700 font-bold text-xs">Expiring Soon (&lt;90 Days)</div>
              <div className="text-2xl font-bold text-amber-900 mt-1">{expiringBatches.length}</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="text-slate-700 font-bold text-xs">Low Stock Alert Items</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">{lowStockMeds.length}</div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 font-bold text-sm text-slate-900">
              {isRTL ? 'زائد المیعاد اور کم اسٹاک ادویات' : 'Critical Stock Items (Low Stock & Near Expiry)'}
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4">Medicine Name</th>
                  <th className="py-2.5 px-4">Batch Number</th>
                  <th className="py-2.5 px-4">Expiry Date</th>
                  <th className="py-2.5 px-4">Stock Qty</th>
                  <th className="py-2.5 px-4">Unit Price</th>
                  <th className="py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {batches
                  .filter(b => b.status === 'expired' || b.status === 'expiring_soon' || b.quantity <= 15)
                  .map(b => {
                    const med = medicines.find(m => m.id === b.medicineId);
                    return (
                      <tr key={b.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 font-semibold text-slate-900">{med?.name || 'Medicine'}</td>
                        <td className="py-2.5 px-4 font-mono">{b.batchNumber}</td>
                        <td className="py-2.5 px-4 font-semibold text-slate-700">{b.expiryDate}</td>
                        <td className="py-2.5 px-4 font-bold text-slate-900">{b.quantity}</td>
                        <td className="py-2.5 px-4">₨ {b.salePrice}</td>
                        <td className="py-2.5 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-3xs font-bold ${
                              b.status === 'expired'
                                ? 'bg-rose-100 text-rose-800'
                                : b.status === 'expiring_soon'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {b.status.toUpperCase().replace('_', ' ')}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* REPORT: EXPENSE STATEMENT */}
      {activeReport === 'expenses' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">
              {isRTL ? 'اخراجات کی تفصیل' : 'Hospital Expenses Statement'} ({filteredExpenses.length} Vouchers)
            </h3>
            <span className="font-bold text-rose-700 text-sm">
              Total: ₨ {totalPeriodExpenses.toLocaleString()}
            </span>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Voucher #</th>
                <th className="py-2.5 px-4">Date</th>
                <th className="py-2.5 px-4">Category</th>
                <th className="py-2.5 px-4">Description</th>
                <th className="py-2.5 px-4">Paid To</th>
                <th className="py-2.5 px-4 text-right">Amount (PKR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredExpenses.map(e => (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-mono font-bold text-rose-700">{e.voucherNumber || e.expenseNumber}</td>
                  <td className="py-2.5 px-4 text-slate-500">{e.expenseDate}</td>
                  <td className="py-2.5 px-4 font-medium text-slate-800">{e.category}</td>
                  <td className="py-2.5 px-4 text-slate-700">{e.description}</td>
                  <td className="py-2.5 px-4">{e.paidTo}</td>
                  <td className="py-2.5 px-4 text-right font-bold text-slate-900">₨ {e.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* REPORT: APPOINTMENTS */}
      {activeReport === 'appointments' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">
              {isRTL ? 'اپوائنٹمنٹس کا ریکارڈ' : 'Doctor Appointments Statement'} ({filteredAppointments.length})
            </h3>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Date & Time</th>
                <th className="py-2.5 px-4">Patient Name</th>
                <th className="py-2.5 px-4">Doctor</th>
                <th className="py-2.5 px-4">Department / Reason</th>
                <th className="py-2.5 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAppointments.map(a => {
                const pat = patients.find(p => p.id === a.patientId);
                const doc = doctors.find(d => d.id === a.doctorId);
                return (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-medium">{a.appointmentDate} at {a.appointmentTime}</td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{pat?.fullName || `Patient #${a.patientId}`}</td>
                    <td className="py-2.5 px-4 text-slate-700">{doc?.fullName || 'Assigned Doctor'}</td>
                    <td className="py-2.5 px-4 text-slate-600">{a.reason || doc?.specialization || 'Consultation'}</td>
                    <td className="py-2.5 px-4">
                      <span className="px-2 py-0.5 rounded text-3xs font-bold bg-slate-100 text-slate-800">
                        {a.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* PRINT-ONLY OFFICIAL A4 REPORT SHEET */}
      <div className="hidden print:block p-8 bg-white text-black font-sans">
        <div className="text-center border-b-2 border-black pb-4 mb-6">
          <h1 className="text-2xl font-bold uppercase tracking-wider">{settings.hospitalName}</h1>
          <p className="text-xs">{settings.locationDetails}</p>
          <p className="text-xs font-semibold mt-1">Phone: {settings.phone} | Emergency: {settings.emergencyPhone}</p>
          <div className="mt-3 inline-block px-4 py-1 border border-black font-bold uppercase text-sm">
            OFFICIAL AUDIT REPORT — {activeReport.toUpperCase().replace('_', ' ')}
          </div>
          <p className="text-2xs text-gray-600 mt-1">
            Generated on: {new Date().toLocaleString()} | Period: {dateRange.toUpperCase()}
          </p>
        </div>

        <div className="mb-6">
          <table className="w-full border border-black text-xs">
            <tbody>
              <tr className="border-b border-black">
                <td className="p-2 font-bold bg-gray-100 w-1/2">Total Hospital Billing Revenue:</td>
                <td className="p-2 text-right font-bold">PKR ₨ {totalHospitalBillingRev.toLocaleString()}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 font-bold bg-gray-100">Total Pharmacy Counter Sales:</td>
                <td className="p-2 text-right font-bold">PKR ₨ {totalPharmacyRev.toLocaleString()}</td>
              </tr>
              <tr className="border-b-2 border-black bg-gray-200">
                <td className="p-2 font-bold">TOTAL GROSS REVENUE:</td>
                <td className="p-2 text-right font-bold text-sm">PKR ₨ {totalGrossRevenue.toLocaleString()}</td>
              </tr>
              <tr className="border-b border-black text-red-900">
                <td className="p-2 font-bold bg-gray-100">Less Total Hospital Expenses:</td>
                <td className="p-2 text-right font-bold">- PKR ₨ {totalPeriodExpenses.toLocaleString()}</td>
              </tr>
              <tr className="border-b-2 border-black bg-gray-300 font-bold text-sm">
                <td className="p-2">NET SURPLUS / PROFIT:</td>
                <td className="p-2 text-right">PKR ₨ {netIncome.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-3 gap-8 text-center text-xs mt-20 pt-8 border-t border-black">
          <div>
            <p className="font-bold">Accounts Officer</p>
            <p className="text-2xs text-gray-500 mt-6">Verified Signature</p>
          </div>
          <div>
            <p className="font-bold">Hospital Administrator</p>
            <p className="text-2xs text-gray-500 mt-6">Checked & Approved</p>
          </div>
          <div>
            <p className="font-bold">Medical Director</p>
            <p className="text-2xs text-gray-500 mt-6">Dr. Yasmeen Akhtar (PMDC)</p>
          </div>
        </div>
      </div>
    </div>
  );
};
