import React, { useState, useEffect } from 'react';
import {
  Pill,
  Plus,
  Search,
  AlertTriangle,
  Layers,
  Calendar,
  DollarSign,
  Package,
  TrendingDown,
  Clock,
  ShieldCheck,
  Edit2,
  RefreshCw,
  ShoppingBag,
  Truck
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { Medicine, MedicineBatch } from '../../types';
import { PurchasesView } from './PurchasesView';
import { SuppliersView } from './SuppliersView';
import { i18n } from '../../services/i18n';

interface MedicineListViewProps {
  onOpenAddMedicine: () => void;
  onOpenAddBatch: (medicineId?: number) => void;
  onOpenStockAdjustment: (batchId: number) => void;
}

export const MedicineListView: React.FC<MedicineListViewProps> = ({
  onOpenAddMedicine,
  onOpenAddBatch,
  onOpenStockAdjustment
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'catalog' | 'purchases' | 'suppliers'>('catalog');
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStock, setFilterStock] = useState<'all' | 'low' | 'expiring'>('all');
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);

  const isRTL = i18n.isRTL();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const meds = dbStore.getMedicines();
    setMedicines(meds);
    if (meds.length > 0 && !selectedMedicine) {
      setSelectedMedicine(meds[0]);
    }
  };

  const filteredMedicines = medicines.filter(m => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.category.toLowerCase().includes(searchTerm.toLowerCase());

    const isLow = m.totalStock <= m.minStockLevel;
    const hasExpiring = m.batches.some(b => b.status === 'expiring_soon' || b.status === 'expired');

    if (filterStock === 'low') return matchesSearch && isLow;
    if (filterStock === 'expiring') return matchesSearch && hasExpiring;
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Subtabs Bar */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveSubTab('catalog')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'catalog'
              ? 'bg-teal-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Pill className="w-4 h-4" />
          <span>{isRTL ? 'ادویات و انوینٹری اسٹاک' : 'Catalog & Batch Stock'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('purchases')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'purchases'
              ? 'bg-teal-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{isRTL ? 'خریداری و اسٹاک ان (Purchases)' : 'Stock Purchases (PO)'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('suppliers')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'suppliers'
              ? 'bg-teal-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>{isRTL ? 'فارما سپلائرز و ڈسٹری بیوٹرز' : 'Suppliers & Vendors'}</span>
        </button>
      </div>

      {activeSubTab === 'purchases' && <PurchasesView />}
      {activeSubTab === 'suppliers' && <SuppliersView />}

      {activeSubTab === 'catalog' && (
        <>
          {/* Top Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
                <span>{isRTL ? 'فارمیسی کیٹلاگ اور بیج انوینٹری' : 'Pharmacy Catalog & Batch Inventory'}</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
                  {filteredMedicines.length} Formulations
                </span>
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                {isRTL
                  ? 'بیج وار اسٹاک، زائد المیعاد الرٹس (۹۰ دن)، کم از کم اسٹاک لیولز اور قیمتیں'
                  : 'Batch-wise medicine tracking, expiry alerts (90 days), min stock levels, and purchase-sale prices'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                id="btn-add-batch"
                onClick={() => onOpenAddBatch(selectedMedicine?.id)}
                className="flex items-center space-x-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-lg transition-colors cursor-pointer border border-slate-200"
              >
                <Layers className="w-4 h-4 text-teal-600" />
                <span>{isRTL ? '+ نیا بیج درج کریں' : '+ Add Batch / Stock-In'}</span>
              </button>
              <button
                id="btn-add-medicine"
                onClick={onOpenAddMedicine}
                className="flex items-center space-x-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-medium text-xs rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isRTL ? '+ نئی دوا شامل کریں' : '+ Add New Medicine'}</span>
              </button>
            </div>
          </div>

      {/* Search & Stock Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search catalog by Medicine Name (e.g. Panadol, Augmentin), Generic Name, Category..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-teal-600"
          />
        </div>

        <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
          <button
            onClick={() => setFilterStock('all')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              filterStock === 'all' ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            All Stock
          </button>
          <button
            onClick={() => setFilterStock('low')}
            className={`px-3 py-1 rounded-md font-medium transition-colors flex items-center space-x-1 ${
              filterStock === 'low' ? 'bg-amber-50 text-amber-800 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>Low Stock</span>
          </button>
          <button
            onClick={() => setFilterStock('expiring')}
            className={`px-3 py-1 rounded-md font-medium transition-colors flex items-center space-x-1 ${
              filterStock === 'expiring' ? 'bg-rose-50 text-rose-800 shadow-2xs font-semibold' : 'text-slate-600'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-rose-600" />
            <span>Expiring &lt; 90 Days</span>
          </button>
        </div>
      </div>

      {/* Two Column Layout: Medicines Table on Left, Selected Batch Inspector on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Medicines Catalog */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-2xs">
                <tr>
                  <th className="py-3 px-4">Code & Name</th>
                  <th className="py-3 px-4">Category & Generic</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4 text-center">Available Units</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMedicines.map(m => {
                  const isSelected = selectedMedicine?.id === m.id;
                  const isLow = m.totalStock <= m.minStockLevel;

                  return (
                    <tr
                      key={m.id}
                      onClick={() => setSelectedMedicine(m)}
                      className={`hover:bg-slate-50/80 transition-colors cursor-pointer ${
                        isSelected ? 'bg-teal-50/60 font-medium' : ''
                      }`}
                    >
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{m.name}</div>
                        <div className="text-2xs font-mono text-teal-700">{m.code}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-slate-800 font-medium">{m.genericName}</div>
                        <div className="text-2xs text-slate-500">{m.category}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-mono text-2xs">
                        {m.storageLocation || 'Main Shelf'}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`font-bold px-2 py-0.5 rounded text-xs ${
                            isLow
                              ? 'bg-amber-100 text-amber-900 border border-amber-300 animate-pulse'
                              : 'bg-emerald-50 text-emerald-800'
                          }`}
                        >
                          {m.totalStock} {m.unit}
                        </span>
                        <div className="text-3xs text-slate-400 mt-0.5">
                          Min: {m.minStockLevel}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        {isLow ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-3xs font-bold bg-amber-100 text-amber-800">
                            Low Stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-3xs font-bold bg-emerald-100 text-emerald-800">
                            In Stock
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Selected Medicine Batches & Details */}
        <div className="lg:col-span-5 space-y-4">
          {selectedMedicine ? (
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-slate-100">
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="font-bold text-slate-900 text-sm">
                      {selectedMedicine.name}
                    </h2>
                    <span className="font-mono text-2xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                      {selectedMedicine.code}
                    </span>
                  </div>
                  <p className="text-2xs text-slate-500 mt-0.5">
                    Generic: <strong>{selectedMedicine.genericName}</strong> • {selectedMedicine.dosageForm} ({selectedMedicine.strength})
                  </p>
                </div>

                <button
                  onClick={() => onOpenAddBatch(selectedMedicine.id)}
                  className="px-2.5 py-1 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded text-2xs font-semibold cursor-pointer"
                >
                  + Add Batch
                </button>
              </div>

              {/* Medicine Metadata */}
              <div className="grid grid-cols-2 gap-2 text-2xs">
                <div className="p-2 bg-slate-50 rounded-lg">
                  <span className="text-slate-400 block">Manufacturer:</span>
                  <span className="font-bold text-slate-800">{selectedMedicine.manufacturer || 'Local'}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-lg">
                  <span className="text-slate-400 block">Storage:</span>
                  <span className="font-bold text-slate-800">{selectedMedicine.storageLocation}</span>
                </div>
              </div>

              {/* Batches Table */}
              <div>
                <div className="font-bold text-slate-800 text-xs mb-2 flex items-center justify-between">
                  <span>Batch Stock Breakdown ({selectedMedicine.batches.length} Batches)</span>
                </div>

                <div className="space-y-2">
                  {selectedMedicine.batches.length === 0 ? (
                    <div className="p-4 text-center text-slate-400 text-2xs">
                      No active batches found for this medicine.
                    </div>
                  ) : (
                    selectedMedicine.batches.map(batch => (
                      <div
                        key={batch.id}
                        className={`p-3 rounded-lg border text-xs space-y-1.5 ${
                          batch.status === 'expiring_soon'
                            ? 'bg-amber-50/70 border-amber-300'
                            : batch.status === 'expired'
                            ? 'bg-rose-50/70 border-rose-300'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span className="font-mono text-slate-900">
                            Batch: {batch.batchNumber}
                          </span>
                          <span
                            className={`font-mono text-2xs px-2 py-0.5 rounded ${
                              batch.quantity <= 10
                                ? 'bg-amber-200 text-amber-900 font-bold'
                                : 'bg-slate-200 text-slate-800'
                            }`}
                          >
                            {batch.quantity} Units Available
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-x-2 text-2xs text-slate-600">
                          <div>
                            <strong>Expiry: </strong>
                            <span className={batch.status === 'expiring_soon' ? 'text-amber-800 font-bold' : ''}>
                              {batch.expiryDate}
                            </span>
                          </div>
                          <div className="text-right">
                            <strong>Sale Price: </strong>
                            <span className="text-emerald-700 font-bold">₨ {batch.salePrice.toFixed(2)}</span>
                          </div>
                          <div>
                            <strong>Purchase Cost: </strong>₨ {batch.purchasePrice.toFixed(2)}
                          </div>
                          <div className="text-right">
                            <strong>Margin: </strong>
                            <span className="text-slate-800 font-semibold">
                              ₨ {(batch.salePrice - batch.purchasePrice).toFixed(2)}
                            </span>
                          </div>
                        </div>

                        {/* Adjust Stock Button */}
                        <div className="pt-2 border-t border-slate-200/60 flex justify-end">
                          <button
                            onClick={() => onOpenStockAdjustment(batch.id)}
                            className="text-3xs font-semibold text-slate-700 hover:text-teal-700 flex items-center space-x-1"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Adjust Stock / Audit Correction</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs bg-white rounded-xl border border-slate-200">
              Select a medicine to inspect batch details and expiration dates.
            </div>
          )}
        </div>
      </div>
        </>
      )}
    </div>
  );
};
