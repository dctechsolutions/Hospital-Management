import React, { useState, useEffect } from 'react';
import { X, CreditCard, Plus, Trash2, Save, AlertCircle, Package } from 'lucide-react';
import { Invoice, InvoiceItem, Patient } from '../../types';
import { dbStore } from '../../services/dbStore';

interface InvoiceFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (invoice: Invoice) => void;
  initialPatientId?: number;
}

export const InvoiceFormModal: React.FC<InvoiceFormModalProps> = ({
  isOpen,
  onClose,
  onSaved,
  initialPatientId
}) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<number>(initialPatientId || 1);
  const [invoiceDate, setInvoiceDate] = useState<string>(
    new Date().toISOString().substring(0, 10)
  );
  const [dueDate, setDueDate] = useState<string>(
    new Date().toISOString().substring(0, 10)
  );

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      itemType: 'package',
      itemDescription: 'Spontaneous Vaginal Delivery (SVD) Maternity Package (Includes Labor Room & 24h Ward)',
      unitPrice: 28000,
      quantity: 1,
      total: 28000
    },
    {
      itemType: 'service',
      itemDescription: 'Newborn Neonatal Pediatric Assessment & BCG/Polio Triage',
      unitPrice: 3000,
      quantity: 1,
      total: 3000
    }
  ]);

  const [discountAmount, setDiscountAmount] = useState<number>(1000);
  const [taxAmount, setTaxAmount] = useState<number>(0);
  const [paidAmount, setPaidAmount] = useState<number>(30000);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'JazzCash' | 'EasyPaisa' | 'Card'>('Cash');
  const [notes, setNotes] = useState<string>('Delivery package fully settled upon patient discharge.');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      const allPatients = dbStore.getPatients();
      setPatients(allPatients);
      if (initialPatientId) {
        setSelectedPatientId(initialPatientId);
      } else if (allPatients.length > 0) {
        setSelectedPatientId(allPatients[0].id);
      }
    }
  }, [isOpen, initialPatientId]);

  if (!isOpen) return null;

  const handleAddItem = () => {
    setItems([
      ...items,
      {
        itemType: 'service',
        itemDescription: 'Consultant Clinical Visit / Procedure Fee',
        unitPrice: 1500,
        quantity: 1,
        total: 1500
      }
    ]);
  };

  const handleApplyPreset = (presetType: string) => {
    if (presetType === 'normal_delivery') {
      setItems([
        {
          itemType: 'package',
          itemDescription: 'Normal Delivery (SVD) Package (Labor room, nursing, 24h bed, delivery fee)',
          unitPrice: 28000,
          quantity: 1,
          total: 28000
        },
        {
          itemType: 'service',
          itemDescription: 'Baby Care & Initial Neonatal Triage',
          unitPrice: 2500,
          quantity: 1,
          total: 2500
        }
      ]);
    } else if (presetType === 'c_section') {
      setItems([
        {
          itemType: 'package',
          itemDescription: 'Elective/Emergency Lower Segment Cesarean Section (LSCS) Package (OT, Anesthesia, Surgeon fee, 48h Private Room)',
          unitPrice: 65000,
          quantity: 1,
          total: 65000
        },
        {
          itemType: 'service',
          itemDescription: 'Post-op Dressing & Neonatologist Evaluation',
          unitPrice: 4000,
          quantity: 1,
          total: 4000
        }
      ]);
    } else if (presetType === 'antenatal_visit') {
      setItems([
        {
          itemType: 'consultation',
          itemDescription: 'Obstetric & Antenatal (ANC) Specialist Consultation',
          unitPrice: 1500,
          quantity: 1,
          total: 1500
        },
        {
          itemType: 'procedure',
          itemDescription: 'Obstetric 2D Ultrasound & Doppler Scan',
          unitPrice: 2000,
          quantity: 1,
          total: 2000
        }
      ]);
    }
  };

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: any) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'quantity' || field === 'unitPrice') {
      const q = field === 'quantity' ? Number(value) : updated[index].quantity;
      const u = field === 'unitPrice' ? Number(value) : updated[index].unitPrice;
      updated[index].total = q * u;
    }
    setItems(updated);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, idx) => idx !== index));
  };

  const subtotal = items.reduce((acc, i) => acc + i.total, 0);
  const grandTotal = Math.max(0, subtotal - discountAmount + taxAmount);
  const balanceDue = Math.max(0, grandTotal - paidAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || items.length === 0) {
      setError('Please select a patient and add at least one line item.');
      return;
    }

    try {
      const newInvoice = dbStore.addInvoice({
        patientId: Number(selectedPatientId),
        invoiceDate,
        dueDate,
        subtotal,
        discountAmount,
        taxAmount,
        grandTotal,
        paidAmount,
        balanceDue,
        paymentStatus: balanceDue === 0 ? 'Paid' : paidAmount > 0 ? 'Partial' : 'Unpaid',
        paymentMethod,
        notes,
        items
      });
      onSaved(newInvoice);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save invoice.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CreditCard className="w-5 h-5 text-teal-400" />
            <div>
              <h2 className="font-bold text-sm">Generate Hospital Invoice / Bill</h2>
              <p className="text-2xs text-slate-400">
                Yasmeen Maternity & Medical Center • Billing & Accounts
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto text-xs">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Preset Buttons */}
          <div className="p-3 bg-teal-50/70 border border-teal-200 rounded-xl flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-teal-900 text-2xs uppercase">Quick Package Presets:</span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleApplyPreset('normal_delivery')}
                className="px-2.5 py-1 bg-white hover:bg-teal-100 text-teal-900 border border-teal-300 rounded font-semibold text-2xs cursor-pointer shadow-2xs"
              >
                Normal Delivery (₨ 30,500)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset('c_section')}
                className="px-2.5 py-1 bg-white hover:bg-teal-100 text-teal-900 border border-teal-300 rounded font-semibold text-2xs cursor-pointer shadow-2xs"
              >
                C-Section LSCS (₨ 69,000)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset('antenatal_visit')}
                className="px-2.5 py-1 bg-white hover:bg-teal-100 text-teal-900 border border-teal-300 rounded font-semibold text-2xs cursor-pointer shadow-2xs"
              >
                ANC Check + Ultrasound (₨ 3,500)
              </button>
            </div>
          </div>

          {/* Patient & Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Select Patient *
              </label>
              <select
                value={selectedPatientId}
                onChange={e => setSelectedPatientId(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600 font-semibold"
              >
                {patients.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.mrNumber} — {p.fullName} ({p.phone})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Invoice Date *
              </label>
              <input
                type="date"
                required
                value={invoiceDate}
                onChange={e => setInvoiceDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              />
            </div>
          </div>

          {/* Line Items */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                Itemized Hospital Charges
              </span>
              <button
                type="button"
                onClick={handleAddItem}
                className="flex items-center space-x-1 px-3 py-1 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Item Row</span>
              </button>
            </div>

            <div className="space-y-2">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs"
                >
                  <div className="sm:col-span-6">
                    <input
                      type="text"
                      placeholder="Service / Package / Procedure Description"
                      value={item.itemDescription}
                      onChange={e => handleItemChange(idx, 'itemDescription', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-medium"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <input
                      type="number"
                      placeholder="Unit Price (₨)"
                      value={item.unitPrice}
                      onChange={e => handleItemChange(idx, 'unitPrice', parseFloat(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-bold"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <input
                      type="number"
                      min="1"
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={e => handleItemChange(idx, 'quantity', parseInt(e.target.value) || 1)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-center"
                    />
                  </div>

                  <div className="sm:col-span-2 text-right font-bold text-slate-900">
                    ₨ {item.total.toLocaleString()}
                  </div>

                  <div className="sm:col-span-1 text-center">
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        className="p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Calculation Panel */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={e => setPaymentMethod(e.target.value as any)}
                  className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                >
                  <option value="Cash">Cash (Counter)</option>
                  <option value="JazzCash">JazzCash</option>
                  <option value="EasyPaisa">EasyPaisa</option>
                  <option value="Card">Bank POS Card</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Invoice Remarks / Settlement Notes
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="e.g. Cleared at time of discharge"
                  className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal:</span>
                <span className="font-bold text-slate-900">₨ {subtotal.toLocaleString()}</span>
              </div>

              <div className="flex items-center justify-between text-slate-600">
                <span>Special Discount (₨):</span>
                <input
                  type="number"
                  min="0"
                  value={discountAmount}
                  onChange={e => setDiscountAmount(parseFloat(e.target.value) || 0)}
                  className="w-24 px-2 py-0.5 bg-white border border-slate-200 rounded text-right font-bold text-rose-700"
                />
              </div>

              <div className="flex justify-between text-sm font-bold text-slate-900 border-t border-slate-200 pt-1">
                <span>Grand Total:</span>
                <span className="text-teal-800 text-base">₨ {grandTotal.toLocaleString()}</span>
              </div>

              <div className="flex items-center justify-between text-slate-600 pt-1">
                <span>Amount Paid Now (₨):</span>
                <input
                  type="number"
                  min="0"
                  value={paidAmount}
                  onChange={e => setPaidAmount(parseFloat(e.target.value) || 0)}
                  className="w-28 px-2 py-1 bg-emerald-50 border border-emerald-300 rounded font-bold text-right text-emerald-900"
                />
              </div>

              <div className="flex justify-between font-bold text-xs pt-1 border-t border-slate-200">
                <span>Remaining Balance Due:</span>
                <span className={balanceDue > 0 ? 'text-rose-700' : 'text-emerald-700'}>
                  ₨ {balanceDue.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg shadow-sm transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save & Issue Bill</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
