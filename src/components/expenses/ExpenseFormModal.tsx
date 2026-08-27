import React, { useState } from 'react';
import { X, DollarSign, Calendar, FileText, User, CheckCircle2 } from 'lucide-react';
import { Expense } from '../../types';
import { dbStore } from '../../services/dbStore';
import { i18n } from '../../services/i18n';

interface ExpenseFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (expense: Expense) => void;
  expenseToEdit?: Expense | null;
}

const CATEGORIES = [
  'Electricity / WAPDA',
  'Building Rent',
  'Staff Salaries & Wages',
  'Medical Supplies & Disposables',
  'Hospital Maintenance & Repairs',
  'Pharmacy Stock Purchase',
  'Transport / Generator Fuel',
  'Tea & Refreshments',
  'Stationery & Printing',
  'Other General Expenses'
];

export const ExpenseFormModal: React.FC<ExpenseFormModalProps> = ({
  isOpen,
  onClose,
  onSaved,
  expenseToEdit
}) => {
  const [category, setCategory] = useState(expenseToEdit?.category || 'Medical Supplies & Disposables');
  const [description, setDescription] = useState(expenseToEdit?.description || '');
  const [amount, setAmount] = useState<number>(expenseToEdit?.amount || 0);
  const [expenseDate, setExpenseDate] = useState(expenseToEdit?.expenseDate || new Date().toISOString().substring(0, 10));
  const [paymentMethod, setPaymentMethod] = useState(expenseToEdit?.paymentMethod || 'Cash');
  const [paidTo, setPaidTo] = useState(expenseToEdit?.paidTo || '');
  const [voucherNumber, setVoucherNumber] = useState(expenseToEdit?.voucherNumber || `V-${Date.now().toString().slice(-4)}`);
  const [notes, setNotes] = useState(expenseToEdit?.notes || '');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category) {
      setError('Please select an expense category.');
      return;
    }
    if (!amount || amount <= 0) {
      setError('Please enter a valid expense amount in PKR.');
      return;
    }
    if (!description.trim()) {
      setError('Please provide a brief description/purpose for this expense.');
      return;
    }

    const saved = dbStore.saveExpense({
      id: expenseToEdit?.id,
      category,
      description,
      amount,
      expenseDate,
      paymentMethod,
      paidTo: paidTo || 'Vendor / Staff',
      voucherNumber,
      notes,
      addedBy: dbStore.getCurrentUser().fullName
    });

    onSaved(saved);
    onClose();
  };

  const isRTL = i18n.isRTL();

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-emerald-400" />
            <h2 className="font-bold text-base">
              {expenseToEdit ? (isRTL ? 'خرچہ میں ترمیم کریں' : 'Edit Expense Voucher') : (isRTL ? 'نیا خرچہ درج کریں' : 'Record Hospital Expense')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg font-medium">
              {error}
            </div>
          )}

          {/* Amount & Voucher No */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isRTL ? 'رقم (پاکستانی روپے ₨)' : 'Amount (PKR ₨)'} *
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-xs font-bold">
                  ₨
                </span>
                <input
                  type="number"
                  step="1"
                  min="1"
                  required
                  value={amount || ''}
                  onChange={e => {
                    setAmount(Number(e.target.value));
                    setError('');
                  }}
                  placeholder="0"
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isRTL ? 'واؤچر نمبر' : 'Voucher No'}
              </label>
              <input
                type="text"
                value={voucherNumber}
                onChange={e => setVoucherNumber(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono text-slate-700 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {isRTL ? 'اخراجات کی مد (کیٹیگری)' : 'Expense Category'} *
            </label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden bg-white"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {isRTL ? 'تفصیل / مقصد' : 'Description / Purpose'} *
            </label>
            <input
              type="text"
              required
              value={description}
              onChange={e => {
                setDescription(e.target.value);
                setError('');
              }}
              placeholder={isRTL ? 'مثال: جنریٹر ڈیزل، دستانے، پٹیاں...' : 'e.g. 50 Liters Generator Diesel for emergency power'}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
            />
          </div>

          {/* Date, Paid To & Method */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isRTL ? 'تاریخ' : 'Date'}
              </label>
              <input
                type="date"
                value={expenseDate}
                onChange={e => setExpenseDate(e.target.value)}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isRTL ? 'وصول کنندہ' : 'Paid To'}
              </label>
              <input
                type="text"
                value={paidTo}
                onChange={e => setPaidTo(e.target.value)}
                placeholder="Person / Shop"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isRTL ? 'طریقہ ادائیگی' : 'Payment Method'}
              </label>
              <select
                value={paymentMethod}
                onChange={e => setPaymentMethod(e.target.value)}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden bg-white"
              >
                <option value="Cash">Cash (نقد)</option>
                <option value="Bank Transfer">Bank Transfer (بینک)</option>
                <option value="JazzCash">JazzCash (جاز کیش)</option>
                <option value="EasyPaisa">EasyPaisa (ایزی پیسہ)</option>
                <option value="Cheque">Cheque (چیک)</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {isRTL ? 'اضافی نوٹس (اختیاری)' : 'Additional Notes (Optional)'}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Any additional remarks..."
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg transition-colors cursor-pointer"
            >
              {i18n.t('cancel', 'Cancel')}
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isRTL ? 'خرچہ محفوظ کریں' : 'Save Expense Voucher'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
