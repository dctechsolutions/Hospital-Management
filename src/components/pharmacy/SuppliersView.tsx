import React, { useState } from 'react';
import {
  Truck,
  PlusCircle,
  Search,
  Phone,
  Building,
  MapPin,
  FileText,
  X,
  CheckCircle2,
  Edit2
} from 'lucide-react';
import { Supplier } from '../../types';
import { dbStore } from '../../services/dbStore';
import { i18n } from '../../services/i18n';

export const SuppliersView: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => dbStore.getSuppliers());
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Lahore');
  const [ntnNumber, setNtnNumber] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const isRTL = i18n.isRTL();

  const handleOpenAdd = () => {
    setEditingSupplier(null);
    setName('');
    setCompanyName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setCity('Lahore');
    setNtnNumber('');
    setContactPerson('');
    setNotes('');
    setError('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sup: Supplier) => {
    setEditingSupplier(sup);
    setName(sup.name);
    setCompanyName(sup.companyName);
    setPhone(sup.phone);
    setEmail(sup.email || '');
    setAddress(sup.address);
    setCity(sup.city);
    setNtnNumber(sup.ntnNumber || '');
    setContactPerson(sup.contactPerson || '');
    setNotes(sup.notes || '');
    setError('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter supplier/distributor name.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter contact phone number.');
      return;
    }

    dbStore.saveSupplier({
      id: editingSupplier?.id,
      name,
      companyName,
      phone,
      email,
      address,
      city,
      ntnNumber,
      contactPerson,
      notes,
      isActive: true
    });

    setSuppliers(dbStore.getSuppliers());
    setIsModalOpen(false);
  };

  const filteredSuppliers = suppliers.filter(
    s =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.phone.includes(searchTerm) ||
      s.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Search & Add Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex-1 relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder={isRTL ? 'سپلائر یا ڈسٹری بیوٹر تلاش کریں (نام، کمپنی، فون)...' : 'Search pharmaceutical suppliers by name, company, phone...'}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
          />
        </div>

        <button
          onClick={handleOpenAdd}
          className="w-full sm:w-auto flex items-center justify-center space-x-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{isRTL ? '+ نیا میڈیسن سپلائر' : '+ Add Supplier'}</span>
        </button>
      </div>

      {/* Suppliers Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
            <tr>
              <th className="py-3 px-4">{isRTL ? 'ڈسٹری بیوٹر / سپلائر' : 'Supplier Name'}</th>
              <th className="py-3 px-4">{isRTL ? 'کمپنی' : 'Company'}</th>
              <th className="py-3 px-4">{isRTL ? 'فون نمبر' : 'Phone'}</th>
              <th className="py-3 px-4">{isRTL ? 'رابطہ کار' : 'Contact Person'}</th>
              <th className="py-3 px-4">{isRTL ? 'پتہ و شہر' : 'City & Address'}</th>
              <th className="py-3 px-4 text-center">{isRTL ? 'ایکشن' : 'Action'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-800">
            {filteredSuppliers.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-400">
                  {isRTL ? 'کوئی سپلائر نہیں ملا۔' : 'No pharmaceutical suppliers found.'}
                </td>
              </tr>
            ) : (
              filteredSuppliers.map(sup => (
                <tr key={sup.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900 flex items-center space-x-2">
                    <Truck className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{sup.name}</span>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700">{sup.companyName || '—'}</td>
                  <td className="py-3 px-4 text-slate-700 font-mono">{sup.phone}</td>
                  <td className="py-3 px-4 text-slate-600">{sup.contactPerson || '—'}</td>
                  <td className="py-3 px-4 text-slate-600 truncate max-w-xs">{sup.city}, {sup.address}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => handleOpenEdit(sup)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition-colors"
                      title="Edit Supplier"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <h2 className="font-bold text-sm">
                {editingSupplier ? (isRTL ? 'سپلائر میں ترمیم کریں' : 'Edit Supplier') : (isRTL ? 'نیا سپلائر درج کریں' : 'Add Pharmaceutical Supplier')}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-3.5">
              {error && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isRTL ? 'ڈسٹری بیوشن / سپلائر کا نام' : 'Supplier Name'} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Lahore Medicos / Getz Pharma"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isRTL ? 'کمپنی' : 'Company'}
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    placeholder="e.g. GSK Pakistan"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isRTL ? 'فون نمبر' : 'Phone'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isRTL ? 'شہر' : 'City'}
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isRTL ? 'رابطہ کار' : 'Contact Person'}
                  </label>
                  <input
                    type="text"
                    value={contactPerson}
                    onChange={e => setContactPerson(e.target.value)}
                    placeholder="Representative Name"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isRTL ? 'پتہ' : 'Address'}
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  placeholder="e.g. Circular Road, Lahore"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-teal-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
                >
                  {i18n.t('cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-lg flex items-center space-x-1"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isRTL ? 'سپلائر محفوظ کریں' : 'Save Supplier'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
