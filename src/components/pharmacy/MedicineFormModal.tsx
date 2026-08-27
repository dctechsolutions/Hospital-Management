import React, { useState } from 'react';
import { X, Pill, Save, AlertCircle } from 'lucide-react';
import { Medicine } from '../../types';
import { dbStore } from '../../services/dbStore';

interface MedicineFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (medicine: Medicine) => void;
}

export const MedicineFormModal: React.FC<MedicineFormModalProps> = ({
  isOpen,
  onClose,
  onSaved
}) => {
  const [name, setName] = useState('');
  const [genericName, setGenericName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [category, setCategory] = useState('Antibiotics');
  const [dosageForm, setDosageForm] = useState('Tablet');
  const [strength, setStrength] = useState('500mg');
  const [manufacturer, setManufacturer] = useState('GSK Pakistan');
  const [storageLocation, setStorageLocation] = useState('Rack A-01');
  const [minStockLevel, setMinStockLevel] = useState<number>(20);
  const [unit, setUnit] = useState('Tablets');
  const [description, setDescription] = useState('');
  const [requiresPrescription, setRequiresPrescription] = useState(true);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !genericName) {
      setError('Medicine Brand Name and Generic Compound are required.');
      return;
    }

    try {
      const newMed = dbStore.addMedicine({
        name,
        genericName,
        brandName,
        category,
        dosageForm,
        strength,
        manufacturer,
        storageLocation,
        minStockLevel,
        unit,
        description,
        requiresPrescription
      });
      onSaved(newMed);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to add medicine.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Pill className="w-5 h-5 text-teal-400" />
            <div>
              <h2 className="font-bold text-sm">Add Medicine to Hospital Catalog</h2>
              <p className="text-2xs text-slate-400">
                Yasmeen Maternity & Medical Center • Pharmacy Store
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
              Medicine Commercial / Brand Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Augmentin 625mg Tablets"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-teal-600 font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Generic Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Co-Amoxiclav"
                value={genericName}
                onChange={e => setGenericName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              >
                <option value="Antibiotics">Antibiotics</option>
                <option value="Analgesics & Antipyretics">Analgesics & Pain</option>
                <option value="Gynecology & Obstetrics">Gynecology & Obstetric</option>
                <option value="Vitamins & Supplements">Vitamins & Supplements</option>
                <option value="Cardiovascular">Cardiovascular / BP</option>
                <option value="Gastrointestinal">Gastrointestinal / Antacids</option>
                <option value="IV Fluids & Injections">IV Fluids & Injections</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Dosage Form
              </label>
              <select
                value={dosageForm}
                onChange={e => setDosageForm(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              >
                <option value="Tablet">Tablet</option>
                <option value="Capsule">Capsule</option>
                <option value="Syrup / Suspension">Syrup</option>
                <option value="Injection / Ampoule">Injection</option>
                <option value="IV Infusion">IV Infusion</option>
                <option value="Ointment / Gel">Ointment</option>
                <option value="Drops">Drops</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Strength
              </label>
              <input
                type="text"
                placeholder="500mg / 10ml"
                value={strength}
                onChange={e => setStrength(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Dispense Unit
              </label>
              <input
                type="text"
                value={unit}
                onChange={e => setUnit(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Storage Location
              </label>
              <input
                type="text"
                value={storageLocation}
                onChange={e => setStorageLocation(e.target.value)}
                placeholder="Shelf / Refrigerator"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Low Stock Threshold
              </label>
              <input
                type="number"
                value={minStockLevel}
                onChange={e => setMinStockLevel(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Manufacturer / Pharmaceutical Company
            </label>
            <input
              type="text"
              value={manufacturer}
              onChange={e => setManufacturer(e.target.value)}
              placeholder="e.g. GSK, Getz, Searle, Abbott"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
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
              <span>Save Medicine</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
