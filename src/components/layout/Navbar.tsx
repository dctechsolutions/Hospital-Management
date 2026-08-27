import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Clock,
  AlertTriangle,
  Shield,
  Stethoscope,
  ChevronDown,
  Menu,
  PlusCircle,
  Calendar,
  ShoppingCart,
  User as UserIcon,
  X,
  FileText,
  Pill,
  Receipt,
  Globe
} from 'lucide-react';
import { User, UserRole, HospitalSettings, Patient } from '../../types';
import { dbStore } from '../../services/dbStore';
import { i18n, Language } from '../../services/i18n';

interface NavbarProps {
  currentUser?: User;
  settings?: HospitalSettings;
  onToggleSidebar?: () => void;
  onSelectRole?: (role: UserRole) => void;
  onOpenGlobalSearch?: () => void;
  onNavigate?: (view: string) => void;
  onOpenNewPatient?: () => void;
  onOpenNewAppointment?: () => void;
  onOpenPOS?: () => void;
  onSelectPatient?: (patient: Patient) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  settings,
  onToggleSidebar,
  onSelectRole,
  onOpenGlobalSearch,
  onNavigate,
  onOpenNewPatient,
  onOpenNewAppointment,
  onOpenPOS,
  onSelectPatient
}) => {
  const safeSettings: HospitalSettings = settings || dbStore.getSettings();
  const safeUser: User = currentUser || dbStore.getCurrentUser();

  const [time, setTime] = useState<string>('');
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLang, setCurrentLang] = useState<Language>(() => i18n.getLanguage());
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return i18n.subscribe(lang => {
      setCurrentLang(lang);
    });
  }, []);

  const stats = dbStore.getDashboardStats();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcut Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchModalOpen(false);
        setShowRoleMenu(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isSearchModalOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isSearchModalOpen]);

  const roles: { role: UserRole; title: string; desc: string; icon: string }[] = [
    { role: 'super_admin', title: 'Super Admin', desc: 'Full unrestricted access', icon: '👑' },
    { role: 'doctor', title: 'Dr. Yasmeen (Doctor)', desc: 'OPD, Maternity EHR, Prescriptions', icon: '🩺' },
    { role: 'receptionist', title: 'Receptionist (Front Desk)', desc: 'Patient Intake, Tokens, Billing', icon: '📋' },
    { role: 'pharmacist', title: 'Pharmacist (Store)', desc: 'Medicine POS, Batches, Stock In', icon: '💊' },
    { role: 'accountant', title: 'Accountant (Cashier)', desc: 'Invoices, Expenses, Financials', icon: '📊' }
  ];

  // Search results
  const allPatients = dbStore.getPatients();
  const allMedicines = dbStore.getMedicines();
  const allInvoices = dbStore.getInvoices();

  const filteredPatients = searchQuery.trim()
    ? allPatients.filter(
        p =>
          p.mrNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.phone && p.phone.includes(searchQuery)) ||
          (p.cnic && p.cnic.includes(searchQuery)) ||
          (p.guardianName && p.guardianName.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  const filteredMedicines = searchQuery.trim()
    ? allMedicines.filter(
        m =>
          m.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.genericName.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  const handlePatientClick = (patient: Patient) => {
    setIsSearchModalOpen(false);
    setSearchQuery('');
    if (onSelectPatient) {
      onSelectPatient(patient);
    } else if (onNavigate) {
      onNavigate('patients');
    }
  };

  return (
    <>
      <header id="app-navbar" className="w-full bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            {/* Left: Mobile Toggle & Brand */}
            <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
              {onToggleSidebar && (
                <button
                  id="navbar-sidebar-toggle"
                  onClick={onToggleSidebar}
                  className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                  title="Toggle Navigation Menu"
                >
                  <Menu className="w-5 h-5" />
                </button>
              )}

              <div className="flex items-center space-x-2 sm:space-x-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-xs font-bold text-lg shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center space-x-1.5 sm:space-x-2">
                    <span className="font-bold text-slate-900 text-xs sm:text-sm lg:text-base leading-tight tracking-tight truncate max-w-[130px] sm:max-w-[220px] md:max-w-none">
                      {safeSettings.hospitalName || 'Yasmeen Maternity & Medical Center'}
                    </span>
                    <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-3xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 shrink-0">
                      Lahore
                    </span>
                  </div>
                  <p className="text-3xs text-slate-500 hidden md:block leading-none mt-0.5 truncate">
                    {safeSettings.locationDetails || 'Main Raiwind Road, Lahore'}
                  </p>
                </div>
              </div>
            </div>

            {/* Center Search Input */}
            <div className="flex-1 max-w-md mx-2 lg:mx-4 hidden md:block">
              <button
                id="global-search-trigger"
                onClick={() => {
                  if (onOpenGlobalSearch) onOpenGlobalSearch();
                  setIsSearchModalOpen(true);
                }}
                className="w-full flex items-center justify-between px-3.5 py-2 bg-slate-100 hover:bg-slate-200/80 text-slate-500 rounded-lg text-xs transition-colors border border-slate-200 cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <Search className="w-4 h-4 text-slate-400" />
                  <span className="truncate">Search patients by MR, Name, Phone...</span>
                </div>
                <kbd className="px-1.5 py-0.5 text-3xs font-semibold text-slate-500 bg-white border border-slate-300 rounded shadow-2xs shrink-0">
                  Ctrl+K
                </kbd>
              </button>
            </div>

            {/* Right Header Items & Actions */}
            <div className="flex items-center space-x-1.5 sm:space-x-2.5 shrink-0">
              {/* Mobile Search Button */}
              <button
                onClick={() => setIsSearchModalOpen(true)}
                className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                title="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Live Clock */}
              <div className="hidden xl:flex items-center space-x-1.5 px-2.5 py-1.5 bg-slate-50 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 shrink-0">
                <Clock className="w-3.5 h-3.5 text-teal-600" />
                <span>PKT: {time}</span>
              </div>

              {/* Low Stock / Expiry Warning Pill */}
              {(stats.lowStockCount > 0 || stats.expiringSoonCount > 0) && (
                <button
                  id="stock-alerts-badge"
                  onClick={() => onNavigate && onNavigate('pharmacy')}
                  className="flex items-center space-x-1 sm:space-x-1.5 px-2 sm:px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg border border-amber-200 text-xs font-medium transition-colors cursor-pointer shrink-0"
                  title={`${stats.lowStockCount} medicines low in stock, ${stats.expiringSoonCount} batches expiring soon`}
                >
                  <AlertTriangle className="w-4 h-4 text-amber-600 animate-pulse shrink-0" />
                  <span className="hidden sm:inline">Stock Alert:</span>
                  <span className="font-bold text-xs">{stats.lowStockCount + stats.expiringSoonCount}</span>
                </button>
              )}

              {/* Language Switcher Button (English / اردو) */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 shrink-0">
                <button
                  id="lang-btn-en"
                  onClick={() => i18n.setLanguage('en')}
                  className={`px-1.5 sm:px-2 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                    currentLang === 'en'
                      ? 'bg-white text-teal-700 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                  title="Switch to English"
                >
                  EN
                </button>
                <button
                  id="lang-btn-ur"
                  onClick={() => i18n.setLanguage('ur')}
                  className={`px-1.5 sm:px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer font-urdu ${
                    currentLang === 'ur'
                      ? 'bg-teal-600 text-white shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                  title="اردو زبان منتخب کریں"
                >
                  اردو
                </button>
              </div>

              {/* Active User & Role Switcher */}
              <div className="relative shrink-0">
                <button
                  id="user-role-menu-button"
                  onClick={() => setShowRoleMenu(!showRoleMenu)}
                  className="flex items-center space-x-1.5 sm:space-x-2 px-2 sm:px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold shrink-0">
                    {(safeUser.fullName || 'A').charAt(0)}
                  </div>
                  <div className="hidden lg:block text-xs">
                    <div className="font-semibold text-slate-900 leading-tight">
                      {safeUser.fullName || 'Super Admin'}
                    </div>
                    <div className="text-teal-600 font-medium capitalize flex items-center space-x-1 text-3xs">
                      <Shield className="w-2.5 h-2.5" />
                      <span>{(safeUser.role || 'super_admin').replace('_', ' ')}</span>
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>

                {/* Role Switcher Dropdown */}
                {showRoleMenu && (
                  <div
                    id="role-dropdown-menu"
                    className={`absolute ${currentLang === 'ur' ? 'left-0' : 'right-0'} mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150`}
                  >
                    <div className="px-3.5 py-2 border-b border-slate-100">
                      <div className="text-3xs font-bold text-slate-400 uppercase tracking-wider">
                        Switch Role Mode
                      </div>
                      <p className="text-2xs text-slate-500 mt-0.5">
                        Preview system as different hospital personnel:
                      </p>
                    </div>
                    <div className="py-1">
                      {roles.map(r => (
                        <button
                          key={r.role}
                          onClick={() => {
                            if (onSelectRole) onSelectRole(r.role);
                            setShowRoleMenu(false);
                          }}
                          className={`w-full text-left px-3.5 py-2 text-xs flex items-start space-x-3 hover:bg-slate-50 transition-colors cursor-pointer ${
                            safeUser.role === r.role ? 'bg-teal-50/70 border-l-4 border-teal-600 font-semibold' : ''
                          }`}
                        >
                          <span className="text-base leading-none mt-0.5">{r.icon}</span>
                          <div>
                            <div className="text-slate-900 font-medium">{r.title}</div>
                            <div className="text-slate-500 text-2xs">{r.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-slate-100 px-3.5 py-2 bg-slate-50 text-2xs text-slate-500 rounded-b-xl flex items-center justify-between">
                      <span>Offline XAMPP Ready</span>
                      <span className="text-emerald-600 font-bold">● Active</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Global Search Modal */}
      {isSearchModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Input */}
            <div className="p-4 border-b border-slate-200 flex items-center space-x-3">
              <Search className="w-5 h-5 text-teal-600 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by MR Number, Patient Name, Phone, CNIC, Medicine..."
                className="w-full text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsSearchModalOpen(false)}
                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-semibold"
              >
                ESC
              </button>
            </div>

            {/* Modal Search Content */}
            <div className="max-h-96 overflow-y-auto p-4 space-y-4">
              {searchQuery.trim() === '' ? (
                <div className="text-center py-8 text-slate-400 text-xs">
                  <p>Type to quickly find patients, active consultations, or medicines.</p>
                  <div className="flex justify-center gap-2 mt-3">
                    <span className="px-2 py-1 bg-slate-100 rounded text-slate-600 text-3xs font-mono">e.g. YMMC-000001</span>
                    <span className="px-2 py-1 bg-slate-100 rounded text-slate-600 text-3xs font-mono">e.g. Ayesha</span>
                    <span className="px-2 py-1 bg-slate-100 rounded text-slate-600 text-3xs font-mono">e.g. Cefixime</span>
                  </div>
                </div>
              ) : (
                <>
                  {/* Patients Section */}
                  {filteredPatients.length > 0 && (
                    <div>
                      <div className="text-3xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Patients ({filteredPatients.length})
                      </div>
                      <div className="space-y-1.5">
                        {filteredPatients.map(p => (
                          <div
                            key={p.id}
                            onClick={() => handlePatientClick(p)}
                            className="p-2.5 rounded-xl border border-slate-100 hover:border-teal-300 hover:bg-teal-50/50 transition-colors flex items-center justify-between cursor-pointer"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                                {p.fullName.charAt(0)}
                              </div>
                              <div>
                                <div className="font-semibold text-slate-900 text-xs">
                                  {p.fullName} <span className="font-mono text-3xs text-teal-700 font-bold ml-1.5">{p.mrNumber}</span>
                                </div>
                                <div className="text-3xs text-slate-500 flex items-center space-x-2">
                                  <span>{p.gender}, {p.age} yrs</span>
                                  <span>•</span>
                                  <span>📞 {p.phone}</span>
                                  {p.bloodGroup && (
                                    <>
                                      <span>•</span>
                                      <span className="font-bold text-rose-600">{p.bloodGroup}</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                            <span className="text-3xs font-semibold px-2 py-1 rounded bg-white text-teal-700 border border-teal-200">
                              Open Profile →
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Medicines Section */}
                  {filteredMedicines.length > 0 && (
                    <div>
                      <div className="text-3xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Pharmacy Medicines ({filteredMedicines.length})
                      </div>
                      <div className="space-y-1.5">
                        {filteredMedicines.map(m => (
                          <div
                            key={m.id}
                            onClick={() => {
                              setIsSearchModalOpen(false);
                              if (onNavigate) onNavigate('pharmacy');
                            }}
                            className="p-2.5 rounded-xl border border-slate-100 hover:border-blue-300 hover:bg-blue-50/50 transition-colors flex items-center justify-between cursor-pointer"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center">
                                <Pill className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="font-semibold text-slate-900 text-xs">
                                  {m.brandName} <span className="text-3xs text-slate-500">({m.genericName})</span>
                                </div>
                                <div className="text-3xs text-slate-500">
                                  {m.category} • Current Stock: <strong className="text-slate-800">{m.totalStock}</strong> units
                                </div>
                              </div>
                            </div>
                            <span className="text-3xs font-semibold px-2 py-1 rounded bg-white text-blue-700 border border-blue-200">
                              View Stock →
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredPatients.length === 0 && filteredMedicines.length === 0 && (
                    <div className="text-center py-8 text-slate-400 text-xs">
                      No matching records found for "{searchQuery}".
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
