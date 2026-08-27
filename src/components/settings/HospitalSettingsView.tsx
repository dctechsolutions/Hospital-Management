import React, { useState } from 'react';
import {
  Settings,
  Database,
  Download,
  Upload,
  RefreshCw,
  Save,
  CheckCircle2,
  AlertTriangle,
  Building,
  Shield,
  FileCode,
  HardDrive
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { HospitalSettings } from '../../types';

export interface HospitalSettingsViewProps {
  onSettingsUpdated?: (newSettings: HospitalSettings) => void;
}

export const HospitalSettingsView: React.FC<HospitalSettingsViewProps> = ({ onSettingsUpdated }) => {
  const [settings, setSettings] = useState<HospitalSettings>(dbStore.getSettings());
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [backupJson, setBackupJson] = useState('');
  const [importStatus, setImportStatus] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = dbStore.updateSettings(settings);
    if (onSettingsUpdated) onSettingsUpdated(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleExportBackup = () => {
    const backupData = dbStore.exportAllData();
    const blob = new Blob([backupData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yasmeen_hospital_backup_${new Date().toISOString().substring(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupJson(backupData);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      try {
        const content = event.target?.result as string;
        const success = dbStore.importAllData(content);
        if (success) {
          setImportStatus('Backup restored successfully! Refreshing...');
          setTimeout(() => {
            window.location.reload();
          }, 1000);
        } else {
          setImportStatus('Invalid backup file format.');
        }
      } catch (err: any) {
        setImportStatus('Error importing backup: ' + err.message);
      }
    };
    reader.readAsText(file);
  };

  const handleResetDemoData = () => {
    if (window.confirm('Are you sure you want to reset all data back to the clean initial demo database? This is useful for testing.')) {
      dbStore.resetToDemoData();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Top Bar */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
          <span>System Settings, Local Backup & Database Maintenance</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Hospital profile branding, local offline JSON database backup/restore, XAMPP portability tools, and security policies
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Hospital configuration settings saved successfully!</span>
        </div>
      )}

      {/* Security Alert Banner */}
      <div className="p-4 bg-amber-50 border border-amber-300 rounded-xl flex items-start space-x-3 text-xs text-amber-900">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-amber-950">
            Local Security & Initial Admin Password Alert
          </div>
          <p className="text-2xs text-amber-800 leading-relaxed">
            The initial installation creates default login credentials for local setup: <code className="bg-amber-200/70 px-1.5 py-0.5 rounded font-mono font-bold">admin / admin123</code>. For hospital data confidentiality and compliance, change default passwords after first deployment.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Hospital Profile Settings */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
            <Building className="w-4 h-4 text-teal-600" />
            <h2 className="font-bold text-slate-900 text-sm">Hospital Information & Letterhead Details</h2>
          </div>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Hospital Official Name
              </label>
              <input
                type="text"
                value={settings.hospitalName}
                onChange={e => setSettings({ ...settings, hospitalName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Location / Address
              </label>
              <input
                type="text"
                value={settings.locationDetails}
                onChange={e => setSettings({ ...settings, locationDetails: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Contact Landline / Phone
                </label>
                <input
                  type="text"
                  value={settings.contactPhone}
                  onChange={e => setSettings({ ...settings, contactPhone: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  24/7 Emergency Helpline
                </label>
                <input
                  type="text"
                  value={settings.emergencyHelpline}
                  onChange={e => setSettings({ ...settings, emergencyHelpline: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-bold text-rose-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  System Currency
                </label>
                <input
                  type="text"
                  value={settings.currency}
                  onChange={e => setSettings({ ...settings, currency: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Maternity Features Active
                </label>
                <select
                  value={settings.maternityEnabled ? 'yes' : 'no'}
                  onChange={e => setSettings({ ...settings, maternityEnabled: e.target.value === 'yes' })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <option value="yes">Enabled (ANC, EDD, Labor)</option>
                  <option value="no">Disabled</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Hospital Profile</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Local Database Backup & Restore */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
              <Database className="w-4 h-4 text-teal-600" />
              <h2 className="font-bold text-slate-900 text-sm">Offline Local Data Backup & Portability</h2>
            </div>

            <p className="text-2xs text-slate-600 leading-relaxed">
              Export a complete snapshot of all patient records, consultations, prescriptions, inventory batches, and invoices into a portable JSON backup file.
            </p>

            <div className="space-y-3">
              <button
                onClick={handleExportBackup}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-teal-400" />
                <span>Export Local Database Backup (JSON)</span>
              </button>

              <div>
                <label className="block text-2xs font-bold text-slate-700 mb-1">
                  Restore Database from Backup File
                </label>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportBackup}
                  className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer"
                />
                {importStatus && (
                  <p className="text-2xs font-semibold text-teal-700 mt-1">{importStatus}</p>
                )}
              </div>
            </div>
          </div>

          {/* Database Reset & XAMPP SQL Reference */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-3">
            <div className="flex items-center space-x-2 pb-2 border-b border-slate-100 text-slate-900 font-bold text-xs">
              <FileCode className="w-4 h-4 text-teal-600" />
              <span>XAMPP MySQL Database Location</span>
            </div>
            <p className="text-3xs text-slate-500">
              For native XAMPP MySQL import, the complete SQL schema and seeds are located in:
              <br />
              <code className="text-teal-700 font-bold bg-slate-100 px-1 py-0.5 rounded font-mono">/database/yasmeen_hospital.sql</code>
              <br />
              <code className="text-teal-700 font-bold bg-slate-100 px-1 py-0.5 rounded font-mono">/database/seed.sql</code>
            </p>

            <div className="pt-2 border-t border-slate-100">
              <button
                onClick={handleResetDemoData}
                className="text-xs font-semibold text-rose-700 hover:text-rose-600 flex items-center space-x-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Database to Initial Lahore Demo Dataset</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
