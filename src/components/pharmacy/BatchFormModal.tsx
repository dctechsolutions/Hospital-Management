import React, { useState, useEffect } from 'react';
import { X, Layers, Save, AlertCircle } from 'lucide-react';
import { Medicine, MedicineBatch } from '../../types';
import { dbStore } from '../../services/dbStore';

interface BatchFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (batch: MedicineBatch) => void;
  initialMedicineId?: number;
}

export const BatchFormModal: React.FC<BatchFormModalProps> = ({
  isOpen,
  onClose,
  onSaved,
  initialMedicineId
}) => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [selectedMedicineId, setSelectedMedicineId] = useState<number>(initialMedicineId || 1);
  const [batchNumber, setBatchNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('2027-12-31');
  const [manufactureDate, setManufactureDate] = useState('2026-01-01');
  const [quantity, setQuantity] = useState<number>(100);
  const [purchasePrice, setPurchasePrice] = useState<number>(20);
  const [salePrice, setSalePrice] = useState<number>(30);
  const [supplierName, setSupplierName] = useState('Lahore Medico Distributors');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      const allMeds = dbStore.getMedicines();
      setMedicines(allMeds);
      if (initialMedicineId) {
        setSelectedMedicineId(initialMedicineId);
      } else if (allMeds.length > 0) {
        setSelectedMedicineId(allMeds[0].id);
      }
      // Generate a random batch number suggestion
      setBatchNumber('BCH-' + Math.floor(1000 + Math.random() * 9000));
    }
  }, [isOpen, initialMedicineId]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMedicineId || !batchNumber || !expiryDate || quantity <= 0) {
      setError('Please provide valid Medicine, Batch Number, Expiry Date, and Stock Quantity.');
      return;
    }

    try {
      const newBatch = dbStore.addBatch({
        medicineId: Number(selectedMedicineId),
        batchNumber,
        expiryDate,
        manufactureDate,
        quantity,
        initialQuantity: quantity,
        purchasePrice,
        salePrice,
        supplierName,
        invoiceNumber,
        status: 'active'
      });
      onSaved(newBatch);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to add batch.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-teal-400" />
            <div>
              <h2 className="font-bold text-sm">Add Batch / Stock Inward Intake</h2>
              <p className="text-2xs text-slate-400">
                Yasmeen Maternity & Medical Center • Inventory Batch Registration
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Select Medicine *
            </label>
            <select
              value={selectedMedicineId}
              onChange={e => setSelectedMedicineId(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600 font-bold"
            >
              {medicines.map(m => (
                <option key={m.id} value={m.id}>
                  {m.code} — {m.name} ({m.genericName})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Batch Number *
              </label>
              <input
                type="text"
                required
                value={batchNumber}
                onChange={e => setBatchNumber(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Stock Quantity (Units) *
              </label>
              <input
                type="number"
                min="1"
                required
                value={quantity}
                onChange={e => setQuantity(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Manufacture Date
              </label>
              <input
                type="date"
                value={manufactureDate}
                onChange={e => setManufactureDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Expiry Date *
              </label>
              <input
                type="date"
                required
                value={expiryDate}
                onChange={e => setExpiryDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-rose-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Purchase Price (₨ / unit)
              </label>
              <input
                type="number"
                step="0.1"
                value={purchasePrice}
                onChange={e => setPurchasePrice(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Retail / Sale Price (₨ / unit) *
              </label>
              <input
                type="number"
                step="0.1"
                value={salePrice}
                onChange={e => setSalePrice(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-emerald-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Supplier / Distributor
              </label>
              <input
                type="text"
                value={supplierName}
                onChange={e => setSupplierName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Supplier Invoice # (Optional)
              </label>
              <input
                type="text"
                placeholder="INV-9921"
                value={invoiceNumber}
                onChange={e => setInvoiceNumber(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
              />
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
              <span>Record Stock Inward</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
