import React, { useState, useEffect } from 'react';
import { X, RefreshCw, Save, AlertCircle, AlertTriangle } from 'lucide-react';
import { MedicineBatch, Medicine } from '../../types';
import { dbStore } from '../../services/dbStore';

interface StockAdjustmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  batchId?: number;
  onAdjusted: () => void;
}

export const StockAdjustmentModal: React.FC<StockAdjustmentModalProps> = ({
  isOpen,
  onClose,
  batchId,
  onAdjusted
}) => {
  const [batch, setBatch] = useState<MedicineBatch | null>(null);
  const [medicine, setMedicine] = useState<Medicine | null>(null);
  const [newQuantity, setNewQuantity] = useState<number>(0);
  const [reason, setReason] = useState<string>('Physical Audit Count Correction');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen && batchId) {
      const allMeds = dbStore.getMedicines();
      for (const m of allMeds) {
        const found = m.batches.find(b => b.id === batchId);
        if (found) {
          setBatch(found);
          setMedicine(m);
          setNewQuantity(found.quantity);
          break;
        }
      }
    }
  }, [isOpen, batchId]);

  if (!isOpen || !batch || !medicine) return null;

  const diff = newQuantity - batch.quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newQuantity < 0) {
      setError('Quantity cannot be negative.');
      return;
    }
    if (!reason.trim()) {
      setError('A mandatory adjustment reason is required for compliance audit logs.');
      return;
    }

    try {
      dbStore.adjustStock(
        batch.id,
        newQuantity,
        `${reason} ${notes ? `(${notes})` : ''}`,
        'System Admin'
      );
      onAdjusted();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to adjust stock.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <RefreshCw className="w-5 h-5 text-teal-400" />
            <div>
              <h2 className="font-bold text-sm">Inventory Stock Adjustment & Audit</h2>
              <p className="text-2xs text-slate-400">
                Yasmeen Maternity & Medical Center • Stock Variance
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

          {/* Current Info */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900 text-sm">{medicine.name}</div>
            <div className="text-2xs text-slate-600 flex justify-between">
              <span>Batch: <strong className="font-mono">{batch.batchNumber}</strong></span>
              <span>Expiry: <strong>{batch.expiryDate}</strong></span>
            </div>
            <div className="text-2xs text-slate-600 flex justify-between pt-1 border-t border-slate-200">
              <span>Current Recorded Stock:</span>
              <span className="font-bold text-teal-800">{batch.quantity} {medicine.unit}</span>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              New Verified Physical Count ({medicine.unit}) *
            </label>
            <input
              type="number"
              min="0"
              required
              value={newQuantity}
              onChange={e => setNewQuantity(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-sm"
            />
            {diff !== 0 && (
              <div className={`mt-1 text-2xs font-bold ${diff > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {diff > 0 ? `+${diff}` : diff} {medicine.unit} variance
              </div>
            )}
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Reason for Adjustment *
            </label>
            <select
              value={reason}
              onChange={e => setReason(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
            >
              <option value="Physical Audit Count Correction">Physical Audit Count Correction</option>
              <option value="Damaged / Broken Packaging">Damaged / Broken Packaging</option>
              <option value="Expired Medicine Discard">Expired Medicine Discard</option>
              <option value="Returned to Supplier / Distributor">Returned to Supplier / Distributor</option>
              <option value="Hospital Internal Ward Consumption">Hospital Internal Ward Consumption</option>
              <option value="Found Unrecorded Stock">Found Unrecorded Stock</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Audit Notes / Comments
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Verified by Pharmacist during monthly physical count"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
            />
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
              <span>Confirm Adjustment</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
