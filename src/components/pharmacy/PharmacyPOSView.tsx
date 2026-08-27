import React, { useState, useEffect } from 'react';
import {
  ShoppingCart,
  Search,
  Plus,
  Trash2,
  Printer,
  CheckCircle2,
  AlertCircle,
  User,
  Phone,
  DollarSign,
  ArrowRight,
  Receipt,
  RotateCcw
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Medicine, MedicineBatch, Patient, PharmacySale, PharmacySaleItem } from '../../types';

interface PharmacyPOSViewProps {
  onSaleCompleted?: (sale: PharmacySale) => void;
}

export const PharmacyPOSView: React.FC<PharmacyPOSViewProps> = ({ onSaleCompleted }) => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Cart
  const [cartItems, setCartItems] = useState<{
    medicine: Medicine;
    batch: MedicineBatch;
    quantity: number;
    unitPrice: number;
    total: number;
  }[]>([]);

  // Customer info
  const [selectedPatientId, setSelectedPatientId] = useState<number | null>(null);
  const [customerName, setCustomerName] = useState('Walk-in Customer');
  const [customerPhone, setCustomerPhone] = useState('');

  // Financials
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [amountPaid, setAmountPaid] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'JazzCash' | 'EasyPaisa' | 'Card'>('Cash');
  const [notes, setNotes] = useState('');

  // Completed sale receipt state
  const [lastCompletedSale, setLastCompletedSale] = useState<PharmacySale | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setMedicines(dbStore.getMedicines());
    setPatients(dbStore.getPatients());
  };

  const filteredMedicines = medicines.filter(m => {
    if (!searchTerm) return true;
    return (
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.code.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleAddToCart = (medicine: Medicine, batch: MedicineBatch) => {
    if (batch.quantity <= 0) {
      setError(`Batch ${batch.batchNumber} is out of stock.`);
      return;
    }
    if (batch.status === 'expired') {
      setError(`Batch ${batch.batchNumber} is expired and cannot be dispensed.`);
      return;
    }

    setError('');
    const existingIndex = cartItems.findIndex(
      item => item.medicine.id === medicine.id && item.batch.id === batch.id
    );

    if (existingIndex > -1) {
      const existing = cartItems[existingIndex];
      if (existing.quantity + 1 > batch.quantity) {
        setError(`Cannot exceed available batch stock of ${batch.quantity} units.`);
        return;
      }
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      updated[existingIndex].total = updated[existingIndex].quantity * updated[existingIndex].unitPrice;
      setCartItems(updated);
    } else {
      setCartItems([
        ...cartItems,
        {
          medicine,
          batch,
          quantity: 1,
          unitPrice: batch.salePrice,
          total: batch.salePrice
        }
      ]);
    }
  };

  const handleUpdateQuantity = (index: number, qty: number) => {
    const item = cartItems[index];
    if (qty <= 0) {
      setCartItems(cartItems.filter((_, idx) => idx !== index));
      return;
    }
    if (qty > item.batch.quantity) {
      setError(`Maximum available stock in this batch is ${item.batch.quantity}.`);
      return;
    }

    const updated = [...cartItems];
    updated[index].quantity = qty;
    updated[index].total = qty * updated[index].unitPrice;
    setCartItems(updated);
    setError('');
  };

  const handleRemoveFromCart = (index: number) => {
    setCartItems(cartItems.filter((_, idx) => idx !== index));
  };

  const handlePatientSelect = (pid: number | null) => {
    setSelectedPatientId(pid);
    if (pid) {
      const p = patients.find(pat => pat.id === pid);
      if (p) {
        setCustomerName(p.fullName);
        setCustomerPhone(p.phone);
      }
    } else {
      setCustomerName('Walk-in Customer');
      setCustomerPhone('');
    }
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.total, 0);
  const grandTotal = Math.max(0, subtotal - discountAmount);
  const changeAmount = Math.max(0, amountPaid - grandTotal);

  // Auto set amount paid to grand total initially
  useEffect(() => {
    setAmountPaid(grandTotal);
  }, [grandTotal]);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      setError('Cart is empty. Select medicines to proceed.');
      return;
    }

    try {
      const saleItems: PharmacySaleItem[] = cartItems.map(i => ({
        medicineId: i.medicine.id,
        medicineName: i.medicine.name,
        batchId: i.batch.id,
        batchNumber: i.batch.batchNumber,
        unitPrice: i.unitPrice,
        quantity: i.quantity,
        total: i.total
      }));

      const newSale = dbStore.addPharmacySale({
        patientId: selectedPatientId || undefined,
        customerName: customerName || 'Walk-in Customer',
        customerPhone,
        subtotal,
        discountAmount,
        taxAmount: 0,
        grandTotal,
        amountPaid,
        changeAmount,
        paymentMethod,
        soldBy: 'Sana Javed (Pharmacist)',
        notes,
        items: saleItems
      });

      setLastCompletedSale(newSale);
      setCartItems([]);
      setDiscountAmount(0);
      loadData(); // reload updated stock

      if (onSaleCompleted) {
        onSaleCompleted(newSale);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to complete pharmacy sale.');
    }
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <span>Pharmacy Point of Sale (POS Register)</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
              Live Counter
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time batch stock deduction, walk-in & registered patient billing, and instant thermal receipts
          </p>
        </div>

        {lastCompletedSale && (
          <button
            onClick={() => setLastCompletedSale(null)}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Sale Register</span>
          </button>
        )}
      </div>

      {error && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* If last sale completed, show receipt preview */}
      {lastCompletedSale ? (
        <div className="bg-white rounded-2xl border border-emerald-200 shadow-sm p-6 space-y-6 max-w-xl mx-auto">
          <div className="text-center space-y-1 pb-4 border-b border-slate-200">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="font-bold text-slate-900 text-base">Sale Completed Successfully!</h2>
            <p className="text-xs text-slate-500 font-mono">Invoice #{lastCompletedSale.invoiceNumber}</p>
          </div>

          <div id="thermal-receipt-printable" className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-3 font-mono">
            <div className="text-center border-b border-dashed border-slate-300 pb-2">
              <div className="font-bold text-slate-900 text-sm">YASMEEN MATERNITY & MEDICAL CENTER</div>
              <div className="text-3xs text-slate-500">Raiwind Road, Lahore • 042-35912345</div>
              <div className="text-3xs text-slate-500">PHARMACY CASH RECEIPT</div>
            </div>

            <div className="text-2xs space-y-0.5">
              <div>Invoice: {lastCompletedSale.invoiceNumber}</div>
              <div>Customer: {lastCompletedSale.customerName}</div>
              <div>Date: {lastCompletedSale.saleDate}</div>
              <div>Payment: {lastCompletedSale.paymentMethod}</div>
            </div>

            <table className="w-full text-2xs text-left border-t border-b border-dashed border-slate-300 py-1">
              <thead>
                <tr>
                  <th className="py-1">Item</th>
                  <th className="py-1 text-center">Qty</th>
                  <th className="py-1 text-right">Price</th>
                  <th className="py-1 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {lastCompletedSale.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-1">{item.medicineName} ({item.batchNumber})</td>
                    <td className="py-1 text-center">{item.quantity}</td>
                    <td className="py-1 text-right">₨ {item.unitPrice}</td>
                    <td className="py-1 text-right">₨ {item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="space-y-1 text-2xs font-bold pt-1">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₨ {lastCompletedSale.subtotal.toFixed(2)}</span>
              </div>
              {lastCompletedSale.discountAmount > 0 && (
                <div className="flex justify-between text-rose-600">
                  <span>Discount:</span>
                  <span>-₨ {lastCompletedSale.discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-slate-900 border-t border-dashed border-slate-300 pt-1">
                <span>Net Total:</span>
                <span>₨ {lastCompletedSale.grandTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Paid:</span>
                <span>₨ {lastCompletedSale.amountPaid.toFixed(2)}</span>
              </div>
              {lastCompletedSale.changeAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Change Return:</span>
                  <span>₨ {lastCompletedSale.changeAmount.toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="text-center text-3xs text-slate-400 pt-2 border-t border-dashed border-slate-300">
              Thank you! Medicines once sold are returnable within 3 days in original packaging with receipt.
            </div>
          </div>

          <div className="flex items-center justify-center space-x-3">
            <button
              onClick={handlePrintReceipt}
              className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Thermal Receipt</span>
            </button>
            <button
              onClick={() => setLastCompletedSale(null)}
              className="px-5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Start Next Customer Sale
            </button>
          </div>
        </div>
      ) : (
        /* POS Layout: Left Side Medicine Search, Right Side Checkout Cart */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (Catalog & Fast Picker) */}
          <div className="lg:col-span-7 space-y-4 min-w-0">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="Quick lookup by Medicine Name, Brand, Generic (e.g. Panadol, Folvite)..."
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:bg-white focus:outline-teal-600"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden max-h-[600px] overflow-y-auto">
              <div className="p-3 bg-slate-50 border-b border-slate-200 text-2xs font-bold text-slate-600 uppercase tracking-wider">
                Select Medicine Batch to Dispense
              </div>

              <div className="divide-y divide-slate-100">
                {filteredMedicines.map(med => (
                  <div key={med.id} className="p-3.5 hover:bg-slate-50/80 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-bold text-slate-900 text-xs">{med.name}</div>
                        <div className="text-2xs text-slate-500 font-medium">
                          {med.genericName} • {med.dosageForm} ({med.strength})
                        </div>
                      </div>
                      <span className="font-mono text-2xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded">
                        Total: {med.totalStock} {med.unit}
                      </span>
                    </div>

                    {/* Batch Fast Click Buttons */}
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {med.batches.map(b => (
                        <button
                          key={b.id}
                          disabled={b.quantity <= 0 || b.status === 'expired'}
                          onClick={() => handleAddToCart(med, b)}
                          className={`px-3 py-1.5 rounded-lg text-2xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                            b.quantity <= 0 || b.status === 'expired'
                              ? 'bg-slate-100 text-slate-400 cursor-not-allowed line-through'
                              : b.status === 'expiring_soon'
                              ? 'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300'
                              : 'bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 hover:scale-[1.02]'
                          }`}
                        >
                          <span className="font-mono">{b.batchNumber}</span>
                          <span className="text-slate-400">|</span>
                          <span className="font-bold">₨ {b.salePrice.toFixed(0)}</span>
                          <span className="text-slate-400">|</span>
                          <span className="text-3xs text-slate-600">{b.quantity} left</span>
                          <Plus className="w-3 h-3 text-teal-700" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Active Cart & Checkout Form */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4 min-w-0">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <ShoppingCart className="w-4 h-4 text-emerald-600" />
                <h2 className="font-bold text-slate-900 text-sm">Customer Dispense Cart</h2>
              </div>
              <span className="text-2xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">
                {cartItems.length} Items
              </span>
            </div>

            {/* Link to Patient */}
            <div className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
              <div className="font-semibold text-slate-700 flex items-center justify-between">
                <span>Customer / Patient Link</span>
                <select
                  value={selectedPatientId || ''}
                  onChange={e => handlePatientSelect(e.target.value ? Number(e.target.value) : null)}
                  className="px-2 py-1 bg-white border border-slate-200 rounded-md text-2xs font-medium"
                >
                  <option value="">Walk-in Customer</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.mrNumber} — {p.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2 text-2xs">
                <input
                  type="text"
                  placeholder="Customer Name"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  className="px-2.5 py-1 bg-white border border-slate-200 rounded-md"
                />
                <input
                  type="text"
                  placeholder="Phone (Optional)"
                  value={customerPhone}
                  onChange={e => setCustomerPhone(e.target.value)}
                  className="px-2.5 py-1 bg-white border border-slate-200 rounded-md"
                />
              </div>
            </div>

            {/* Cart Items Table */}
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {cartItems.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  <ShoppingCart className="w-8 h-8 text-slate-200 mx-auto mb-1" />
                  Cart is empty. Click any batch on the left to add items.
                </div>
              ) : (
                cartItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-xs"
                  >
                    <div className="flex-1 pr-2">
                      <div className="font-bold text-slate-900 truncate">{item.medicine.name}</div>
                      <div className="text-3xs text-slate-500 font-mono">
                        Batch: {item.batch.batchNumber} • ₨ {item.unitPrice}/unit
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        min="1"
                        max={item.batch.quantity}
                        value={item.quantity}
                        onChange={e => handleUpdateQuantity(idx, parseInt(e.target.value) || 1)}
                        className="w-12 px-1.5 py-1 bg-white border border-slate-200 rounded text-center font-bold text-xs"
                      />
                      <span className="font-bold text-slate-900 w-16 text-right">
                        ₨ {item.total.toFixed(0)}
                      </span>
                      <button
                        onClick={() => handleRemoveFromCart(idx)}
                        className="p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Summary & Checkout Calculation */}
            <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal:</span>
                <span className="font-semibold text-slate-900">₨ {subtotal.toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between text-slate-600">
                <span>Discount (₨):</span>
                <input
                  type="number"
                  min="0"
                  value={discountAmount}
                  onChange={e => setDiscountAmount(parseFloat(e.target.value) || 0)}
                  className="w-20 px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-right font-bold"
                />
              </div>

              <div className="flex justify-between text-sm font-bold text-slate-900 border-t border-slate-100 pt-2">
                <span>Grand Total:</span>
                <span className="text-emerald-700 text-base">₨ {grandTotal.toFixed(2)}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <div>
                  <label className="block text-3xs font-bold text-slate-500 uppercase mb-1">
                    Cash Tendered (₨)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={amountPaid}
                    onChange={e => setAmountPaid(parseFloat(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-emerald-50 border border-emerald-300 rounded-lg font-bold text-emerald-900"
                  />
                </div>

                <div>
                  <label className="block text-3xs font-bold text-slate-500 uppercase mb-1">
                    Payment Method
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={e => setPaymentMethod(e.target.value as any)}
                    className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="Cash">Cash</option>
                    <option value="JazzCash">JazzCash</option>
                    <option value="EasyPaisa">EasyPaisa</option>
                    <option value="Card">Bank Card</option>
                  </select>
                </div>
              </div>

              {changeAmount > 0 && (
                <div className="p-2 bg-emerald-50 rounded-lg text-xs font-bold text-emerald-800 flex justify-between">
                  <span>Change Return:</span>
                  <span>₨ {changeAmount.toFixed(2)}</span>
                </div>
              )}

              <button
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
                className="w-full mt-3 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Receipt className="w-4 h-4" />
                <span>Complete Sale & Print Cash Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
