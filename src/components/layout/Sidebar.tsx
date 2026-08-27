import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  FileText,
  Pill,
  Receipt,
  DollarSign,
  BarChart3,
  Settings,
  Database,
  PlusCircle,
  X,
  ShieldCheck,
  FlaskConical,
  UserCog
} from 'lucide-react';
import { UserRole } from '../../types';
import { dbStore } from '../../services/dbStore';
import { i18n, Language } from '../../services/i18n';

interface SidebarProps {
  currentTab?: string;
  currentView?: string;
  onSelectTab?: (tab: string) => void;
  onNavigate?: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  userRole?: UserRole;
  onOpenNewPatient?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  currentView,
  onSelectTab,
  onNavigate,
  isOpen = false,
  onClose,
  userRole,
  onOpenNewPatient
}) => {
  const [lang, setLang] = useState<Language>(() => i18n.getLanguage());

  useEffect(() => {
    return i18n.subscribe(l => setLang(l));
  }, []);

  const activeTab = currentTab || currentView || 'dashboard';
  const handleSelect = (tab: string) => {
    if (onSelectTab) onSelectTab(tab);
    else if (onNavigate) onNavigate(tab);
    if (onClose) onClose();
  };

  const activeRole = userRole || dbStore.getCurrentUser().role;
  const isRTL = i18n.isRTL();

  const navItems = [
    {
      id: 'dashboard',
      label: i18n.t('dashboard', 'Dashboard'),
      icon: LayoutDashboard,
      roles: ['super_admin', 'doctor', 'receptionist', 'pharmacist', 'accountant']
    },
    {
      id: 'patients',
      label: i18n.t('patients', 'Patients'),
      icon: Users,
      roles: ['super_admin', 'doctor', 'receptionist', 'pharmacist', 'accountant']
    },
    {
      id: 'appointments',
      label: i18n.t('appointments', 'Appointments'),
      icon: Calendar,
      roles: ['super_admin', 'doctor', 'receptionist']
    },
    {
      id: 'consultations',
      label: i18n.t('consultations', 'Consultations'),
      icon: Stethoscope,
      roles: ['super_admin', 'doctor', 'receptionist']
    },
    {
      id: 'prescriptions',
      label: i18n.t('prescriptions', 'Prescriptions'),
      icon: FileText,
      roles: ['super_admin', 'doctor', 'receptionist', 'pharmacist']
    },
    {
      id: 'pharmacy',
      label: i18n.t('pharmacy', 'Pharmacy'),
      icon: Pill,
      roles: ['super_admin', 'pharmacist', 'doctor']
    },
    {
      id: 'billing',
      label: i18n.t('billing', 'Billing'),
      icon: Receipt,
      roles: ['super_admin', 'accountant', 'receptionist']
    },
    {
      id: 'expenses',
      label: i18n.t('expenses', 'Expenses'),
      icon: DollarSign,
      roles: ['super_admin', 'accountant']
    },
    {
      id: 'reports',
      label: i18n.t('reports', 'Reports'),
      icon: BarChart3,
      roles: ['super_admin', 'accountant', 'doctor']
    },
    {
      id: 'laboratory',
      label: isRTL ? 'لیب و ٹیسٹ' : 'Lab & Diagnostic',
      icon: FlaskConical,
      roles: ['super_admin', 'doctor', 'receptionist']
    },
    {
      id: 'staff',
      label: isRTL ? 'اسٹاف روسٹر' : 'Staff & Duty',
      icon: UserCog,
      roles: ['super_admin', 'doctor']
    },
    {
      id: 'settings',
      label: i18n.t('settings', 'Settings'),
      icon: Settings,
      roles: ['super_admin']
    },
    {
      id: 'backup',
      label: i18n.t('backup', 'Backup & Restore'),
      icon: Database,
      roles: ['super_admin']
    }
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(activeRole));

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          id="sidebar-backdrop"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-2xs lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="app-sidebar"
        className={`fixed lg:sticky top-0 ${
          isRTL ? 'right-0' : 'left-0'
        } z-40 w-64 h-screen shrink-0 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen
            ? 'translate-x-0'
            : isRTL
            ? 'translate-x-full lg:translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        } ${isRTL ? 'border-l' : 'border-r'} border-slate-800 shadow-xl lg:shadow-none`}
      >
        {/* Mobile Header with Close Button */}
        <div className="p-4 flex items-center justify-between border-b border-slate-800 lg:hidden">
          <div className="flex items-center space-x-2 text-white font-bold text-sm">
            <Stethoscope className="w-5 h-5 text-teal-400" />
            <span>Yasmeen Hospital</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick New Patient Action */}
        <div className="p-4">
          <button
            id="sidebar-new-patient-btn"
            onClick={() => {
              if (onOpenNewPatient) onOpenNewPatient();
              if (onClose) onClose();
            }}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{isRTL ? '+ نیا مریض داخل کریں' : '+ New Patient'}</span>
          </button>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          <div className="px-3 py-1.5 text-3xs font-bold text-slate-400 uppercase tracking-wider">
            {isRTL ? 'مرکزی مینو' : 'Clinical Modules'}
          </div>

          {filteredItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-sm font-bold'
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Local XAMPP Offline Indicator Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60">
          <div className="flex items-center space-x-2 text-3xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-semibold text-slate-300">
              {isRTL ? '۱۰۰٪ لوکل و آف لائن (XAMPP)' : '100% Offline (Local XAMPP)'}
            </span>
          </div>
          <p className="text-3xs text-slate-400 mt-1 leading-relaxed">
            {isRTL ? 'مائی ایس کیو ایل / ماریا ڈی بی' : 'MariaDB / MySQL Ready'}
          </p>
        </div>
      </aside>
    </>
  );
};
