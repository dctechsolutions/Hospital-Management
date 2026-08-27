import React, { useState } from 'react';
import {
  ShoppingBag,
  PlusCircle,
  Search,
  Calendar,
  DollarSign,
  Truck,
  Trash2,
  CheckCircle2,
  X,
  Plus
} from 'lucide-react';
import { Purchase, PurchaseItem, Supplier, Medicine } from '../../types';
import { dbStore } from '../../services/dbStore';
import { i18n } from '../../services/i18n';

export const PurchasesView: React.FC = () => {
  const [purchases, setPurchases] = useState<Purchase[]>(() => dbStore.getPurchases());
  const [suppliers] = useState<Supplier[]>(() => dbStore.getSuppliers());
  const [medicines] = useState<Medicine[]>(() => dbStore.getMedicines());
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [supplierId, setSupplierId] = useState<number>(suppliers[0]?.id || 1);
  const [supplierInvoiceNumber, setSupplierInvoiceNumber] = useState(`INV-${Date.now().toString().slice(-4)}`);
  const [purchaseDate, setPurchaseDate] = useState(new Date().toISOString().substring(0, 10));
  const [paymentStatus, setPaymentStatus] = useState<'Paid' | 'Partial' | 'Pending'>('Paid');
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Bank Transfer' | 'Cheque'>('Cash');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<PurchaseItem[]>([
    {
      id: '1',
      medicineId: medicines[0]?.id || 1,
      medicineName: medicines[0]?.name || '',
      batchNumber: `B-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10),
      quantity: 50,
      purchasePrice: 20,
      salePrice: 30,
      total: 1000
    }
  ]);
  const [error, setError] = useState('');

  const isRTL = i18n.isRTL();

  const handleAddItem = () => {
    const med = medicines[0];
    setItems([
      ...items,
      {
        id: Date.now().toString(),
        medicineId: med?.id || 1,
        medicineName: med?.name || '',
        batchNumber: `B-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10),
        quantity: 20,
        purchasePrice: 50,
        salePrice: 70,
        total: 1000
      }
    ]);
  };

  const handleRemoveItem = (id: string) => {
    if (items.length <= 1) return;
    setItems(items.filter(i => i.id !== id));
  };

  const handleItemChange = (index: number, field: keyof PurchaseItem, value: any) => {
    const updated = [...items];
    const item = { ...updated[index] };

    if (field === 'medicineId') {
      const med = medicines.find(m => m.id === Number(value));
      if (med) {
        item.medicineId = med.id;
        item.medicineName = med.name;
      }
    } else {
      (item as any)[field] = value;
    }

    if (field === 'quantity' || field === 'purchasePrice') {
      item.total = Number(item.quantity || 0) * Number(item.purchasePrice || 0);
    }

    updated[index] = item;
    setItems(updated);
  };

  const grandTotal = items.reduce((sum, i) => sum + i.total, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setError('Please add at least one medicine item to purchase.');
      return;
    }

    dbStore.savePurchase({
      supplierId,
      supplierInvoiceNumber,
      purchaseDate,
      items,
      subtotal: grandTotal,
      tax: 0,
      discount: 0,
      totalAmount: grandTotal,
      paidAmount: paymentStatus === 'Paid' ? grandTotal : 0,
      paymentStatus,
      paymentMethod,
      notes,
      receivedBy: dbStore.getCurrentUser().fullName
    });

    setPurchases(dbStore.getPurchases());
    setIsModalOpen(false);
  };

  const filteredPurchases = purchases.filter(p => {
    const sup = suppliers.find(s => s.id === p.supplierId);
    return (
      p.purchaseInvoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.supplierInvoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (sup && sup.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <div className="space-y-4">
      {/* Search & Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex-1 relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder={isRTL ? 'خریداری انوائس یا وینڈر تلاش کریں...' : 'Search purchase invoices by PO #, vendor invoice, supplier...'}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
          />
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{isRTL ? '+ نئی خریداری (اسٹاک ان)' : '+ Record Stock Purchase'}</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
            <tr>
              <th className="py-3 px-4">{isRTL ? 'خریداری نمبر' : 'Purchase #'}</th>
              <th className="py-3 px-4">{isRTL ? 'وینڈر انوائس' : 'Vendor Invoice'}</th>
              <th className="py-3 px-4">{isRTL ? 'سپلائر' : 'Supplier'}</th>
              <th className="py-3 px-4">{isRTL ? 'تاریخ' : 'Date'}</th>
              <th className="py-3 px-4">{isRTL ? 'آئٹمز' : 'Items'}</th>
              <th className="py-3 px-4 text-right">{isRTL ? 'کل رقم (روپے)' : 'Total (PKR)'}</th>
              <th className="py-3 px-4 text-center">{isRTL ? 'ادائیگی' : 'Status'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-800">
            {filteredPurchases.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-400">
                  {isRTL ? 'کوئی خریداری ریکارڈ نہیں ملا۔' : 'No purchase records found.'}
                </td>
              </tr>
            ) : (
              filteredPurchases.map(p => {
                const sup = suppliers.find(s => s.id === p.supplierId);
                return (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono font-bold text-teal-700">{p.purchaseInvoiceNumber}</td>
                    <td className="py-3 px-4 font-mono text-slate-600">{p.supplierInvoiceNumber}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">{sup?.name || 'Distributor'}</td>
                    <td className="py-3 px-4 text-slate-600">{p.purchaseDate}</td>
                    <td className="py-3 px-4 text-slate-600">{p.items.length} medicines</td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">₨ {p.totalAmount.toLocaleString()}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded text-3xs font-bold bg-emerald-100 text-emerald-800">
                        {p.paymentStatus.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Stock Purchase Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-teal-400" />
                <h2 className="font-bold text-sm">
                  {isRTL ? 'نئی ادویات خریداری اور اسٹاک اضافہ' : 'Record Medicine Stock-In (Purchase Invoice)'}
                </h2>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
              {error && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isRTL ? 'سپلائر منتخب کریں' : 'Select Supplier'} *
                  </label>
                  <select
                    value={supplierId}
                    onChange={e => setSupplierId(Number(e.target.value))}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white text-slate-800 focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
                  >
                    {suppliers.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.companyName})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isRTL ? 'وینڈر کا انوائس نمبر' : 'Supplier Invoice #'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={supplierInvoiceNumber}
                    onChange={e => setSupplierInvoiceNumber(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-mono focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isRTL ? 'خریداری کی تاریخ' : 'Purchase Date'} *
                  </label>
                  <input
                    type="date"
                    required
                    value={purchaseDate}
                    onChange={e => setPurchaseDate(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-700">
                    {isRTL ? 'خریداری کی ادویات و بیجز' : 'Medicines & Batches to Receive'}
                  </span>
                  <button
                    type="button"
                    onClick={handleAddItem}
                    className="flex items-center space-x-1 text-xs font-bold text-teal-700 hover:text-teal-900 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Add Medicine Line</span>
                  </button>
                </div>

                <div className="p-3 space-y-3 max-h-60 overflow-y-auto">
                  {items.map((item, idx) => (
                    <div key={item.id} className="grid grid-cols-12 gap-2 items-center bg-slate-50/60 p-2.5 rounded-lg border border-slate-100 text-xs">
                      <div className="col-span-3">
                        <label className="block text-3xs font-semibold text-slate-500">Medicine</label>
                        <select
                          value={item.medicineId}
                          onChange={e => handleItemChange(idx, 'medicineId', e.target.value)}
                          className="w-full px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                        >
                          {medicines.map(m => (
                            <option key={m.id} value={m.id}>
                              {m.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-span-2">
                        <label className="block text-3xs font-semibold text-slate-500">Batch #</label>
                        <input
                          type="text"
                          required
                          value={item.batchNumber}
                          onChange={e => handleItemChange(idx, 'batchNumber', e.target.value)}
                          className="w-full px-2 py-1 border border-slate-300 rounded font-mono text-xs"
                        />
                      </div>

                      <div className="col-span-2">
                        <label className="block text-3xs font-semibold text-slate-500">Expiry Date</label>
                        <input
                          type="date"
                          required
                          value={item.expiryDate}
                          onChange={e => handleItemChange(idx, 'expiryDate', e.target.value)}
                          className="w-full px-2 py-1 border border-slate-300 rounded text-xs"
                        />
                      </div>

                      <div className="col-span-1">
                        <label className="block text-3xs font-semibold text-slate-500">Qty</label>
                        <input
                          type="number"
                          min="1"
                          required
                          value={item.quantity}
                          onChange={e => handleItemChange(idx, 'quantity', Number(e.target.value))}
                          className="w-full px-2 py-1 border border-slate-300 rounded text-xs"
                        />
                      </div>

                      <div className="col-span-2">
                        <label className="block text-3xs font-semibold text-slate-500">Purchase (₨)</label>
                        <input
                          type="number"
                          min="0"
                          required
                          value={item.purchasePrice}
                          onChange={e => handleItemChange(idx, 'purchasePrice', Number(e.target.value))}
                          className="w-full px-2 py-1 border border-slate-300 rounded text-xs"
                        />
                      </div>

                      <div className="col-span-1 text-right font-bold text-slate-900">
                        ₨ {item.total}
                      </div>

                      <div className="col-span-1 text-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.id)}
                          className="p-1 text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total & Submit */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                <span className="font-bold text-sm text-slate-900">Total Purchase Amount:</span>
                <span className="font-bold text-base text-teal-700">₨ {grandTotal.toLocaleString()}</span>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
                >
                  {i18n.t('cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-lg flex items-center space-x-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isRTL ? 'اسٹاک وصول کریں اور محفوظ کریں' : 'Confirm Purchase & Add Stock'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
