import React, { useState } from 'react';
import {
  DollarSign,
  PlusCircle,
  Search,
  Filter,
  Calendar,
  Download,
  Printer,
  FileText,
  Tag,
  ArrowUpRight,
  TrendingDown,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Expense } from '../../types';
import { dbStore } from '../../services/dbStore';
import { ExpenseFormModal } from './ExpenseFormModal';
import { i18n } from '../../services/i18n';

export const ExpensesView: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>(() => dbStore.getExpenses());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDateFilter, setSelectedDateFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expenseToEdit, setExpenseToEdit] = useState<Expense | null>(null);
  const [printableExpense, setPrintableExpense] = useState<Expense | null>(null);

  const refreshExpenses = () => {
    setExpenses(dbStore.getExpenses());
  };

  const handleOpenAdd = () => {
    setExpenseToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (expense: Expense) => {
    setExpenseToEdit(expense);
    setIsModalOpen(true);
  };

  const handlePrintVoucher = (expense: Expense) => {
    setPrintableExpense(expense);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  // Date helpers
  const todayStr = new Date().toISOString().substring(0, 10);
  const currentMonthStr = new Date().toISOString().substring(0, 7);

  // Filter logic
  const filteredExpenses = expenses.filter(exp => {
    const matchesSearch =
      exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.expenseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (exp.paidTo && exp.paidTo.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (exp.voucherNumber && exp.voucherNumber.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'all' || exp.category === selectedCategory;

    let matchesDate = true;
    if (selectedDateFilter === 'today') {
      matchesDate = exp.expenseDate === todayStr;
    } else if (selectedDateFilter === 'this_month') {
      matchesDate = exp.expenseDate.startsWith(currentMonthStr);
    }

    return matchesSearch && matchesCategory && matchesDate;
  });

  // Calculate statistics
  const totalAllTime = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalThisMonth = expenses
    .filter(e => e.expenseDate.startsWith(currentMonthStr))
    .reduce((sum, e) => sum + e.amount, 0);
  const totalToday = expenses
    .filter(e => e.expenseDate === todayStr)
    .reduce((sum, e) => sum + e.amount, 0);

  const categories = Array.from(new Set(expenses.map(e => e.category)));
  const isRTL = i18n.isRTL();
  const settings = dbStore.getSettings();

  return (
    <div className="space-y-6">
      {/* Header & Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
              <DollarSign className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {isRTL ? 'ہسپتال کے اخراجات (واؤچرز)' : 'Hospital Expense Management'}
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {isRTL
              ? 'بجلی بل، تنخواہیں، ادویات خریداری، جنریٹر ڈیزل اور دیگر روزمرہ اخراجات کا مکمل حساب'
              : 'Log and track operating expenses, utilities, salaries, medicines stock purchases, and maintenance.'}
          </p>
        </div>

        <button
          id="btn-add-expense"
          onClick={handleOpenAdd}
          className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{isRTL ? '+ نیا خرچہ واؤچر' : '+ Record Expense'}</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>{isRTL ? 'آج کے کل اخراجات' : "Today's Expenses"}</span>
            <Clock className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-xl font-bold text-slate-900">
            ₨ {totalToday.toLocaleString()}
          </div>
          <p className="text-3xs text-slate-400 mt-1">Date: {todayStr}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>{isRTL ? 'رواں مہینے کے اخراجات' : 'This Month Expenses'}</span>
            <Calendar className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl font-bold text-slate-900">
            ₨ {totalThisMonth.toLocaleString()}
          </div>
          <p className="text-3xs text-slate-400 mt-1">Month: {currentMonthStr}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span>{isRTL ? 'کل ریکارڈ شدہ اخراجات' : 'Total All-Time Expenses'}</span>
            <TrendingDown className="w-4 h-4 text-slate-600" />
          </div>
          <div className="text-xl font-bold text-slate-900">
            ₨ {totalAllTime.toLocaleString()}
          </div>
          <p className="text-3xs text-slate-400 mt-1">{expenses.length} Vouchers Logged</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center gap-3">
        <div className="flex-1 relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder={isRTL ? 'خرچہ تلاش کریں (تفصیل، واؤچر نمبر، رقم، وصول کنندہ)...' : 'Search expenses by description, voucher #, category, paid to...'}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
          >
            <option value="all">{isRTL ? 'تمام کیٹیگریز' : 'All Categories'}</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={selectedDateFilter}
            onChange={e => setSelectedDateFilter(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
          >
            <option value="all">{isRTL ? 'تمام تاریخیں' : 'All Dates'}</option>
            <option value="today">{isRTL ? 'صرف آج' : "Today's Only"}</option>
            <option value="this_month">{isRTL ? 'رواں مہینہ' : 'This Month'}</option>
          </select>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
              <tr>
                <th className="py-3 px-4">{isRTL ? 'واؤچر نمبر' : 'Voucher #'}</th>
                <th className="py-3 px-4">{isRTL ? 'تاریخ' : 'Date'}</th>
                <th className="py-3 px-4">{isRTL ? 'کیٹیگری' : 'Category'}</th>
                <th className="py-3 px-4">{isRTL ? 'تفصیل و مقصد' : 'Description'}</th>
                <th className="py-3 px-4">{isRTL ? 'وصول کنندہ' : 'Paid To'}</th>
                <th className="py-3 px-4">{isRTL ? 'طریقہ ادائیگی' : 'Payment'}</th>
                <th className="py-3 px-4 text-right">{isRTL ? 'رقم (روپے)' : 'Amount (PKR)'}</th>
                <th className="py-3 px-4 text-center">{isRTL ? 'ایکشن' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    {isRTL ? 'کوئی خرچہ ریکارڈ نہیں ملا۔' : 'No expense records found.'}
                  </td>
                </tr>
              ) : (
                filteredExpenses.map(exp => (
                  <tr key={exp.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-rose-700">
                      {exp.voucherNumber || exp.expenseNumber}
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                      {exp.expenseDate}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-3xs font-semibold bg-slate-100 text-slate-700">
                        {exp.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900 max-w-xs truncate">
                      {exp.description}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {exp.paidTo || '—'}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-3xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {exp.paymentMethod || 'Cash'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">
                      ₨ {exp.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center space-x-1.5">
                        <button
                          onClick={() => handlePrintVoucher(exp)}
                          title="Print Expense Voucher"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(exp)}
                          title="Edit Voucher"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <FileText className="w-4 h-4" />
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

      {/* Expense Form Modal */}
      {isModalOpen && (
        <ExpenseFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSaved={() => refreshExpenses()}
          expenseToEdit={expenseToEdit}
        />
      )}

      {/* Hidden Printable Voucher for Native Browser Print */}
      {printableExpense && (
        <div className="hidden print:block p-8 bg-white text-black font-sans">
          <div className="text-center border-b-2 border-black pb-4 mb-6">
            <h1 className="text-2xl font-bold uppercase tracking-wider">
              {settings.hospitalName}
            </h1>
            <p className="text-xs">{settings.locationDetails}</p>
            <p className="text-xs font-semibold mt-1">Phone: {settings.phone} | Emergency: {settings.emergencyPhone}</p>
            <div className="mt-3 inline-block px-4 py-1 border border-black font-bold uppercase text-sm">
              EXPENSE PAYMENT VOUCHER
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs mb-6">
            <div>
              <p><strong>Voucher No:</strong> {printableExpense.voucherNumber || printableExpense.expenseNumber}</p>
              <p><strong>Date:</strong> {printableExpense.expenseDate}</p>
              <p><strong>Paid To:</strong> {printableExpense.paidTo}</p>
            </div>
            <div className="text-right">
              <p><strong>Category:</strong> {printableExpense.category}</p>
              <p><strong>Payment Method:</strong> {printableExpense.paymentMethod}</p>
              <p><strong>Recorded By:</strong> {printableExpense.addedBy}</p>
            </div>
          </div>

          <div className="border border-black p-4 mb-6 text-sm">
            <p className="font-bold mb-1">Description / Purpose of Expense:</p>
            <p className="text-gray-800">{printableExpense.description}</p>
            {printableExpense.notes && (
              <p className="text-xs text-gray-600 mt-2"><strong>Notes:</strong> {printableExpense.notes}</p>
            )}
          </div>

          <div className="border border-black p-4 mb-8 bg-gray-50 flex justify-between items-center text-base font-bold">
            <span>TOTAL AMOUNT PAID:</span>
            <span className="text-lg">PKR ₨ {printableExpense.amount.toLocaleString()}</span>
          </div>

          <div className="grid grid-cols-3 gap-8 text-center text-xs mt-16 pt-8 border-t border-black">
            <div>
              <p className="font-bold">Prepared By</p>
              <p className="text-2xs text-gray-500 mt-6">{printableExpense.addedBy}</p>
            </div>
            <div>
              <p className="font-bold">Receiver Signature</p>
              <p className="text-2xs text-gray-500 mt-6">{printableExpense.paidTo}</p>
            </div>
            <div>
              <p className="font-bold">Medical Director / Admin</p>
              <p className="text-2xs text-gray-500 mt-6">Authorized Sign & Stamp</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
