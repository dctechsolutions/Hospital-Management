import React, { useState } from 'react';
import {
  Database,
  Download,
  Upload,
  RefreshCw,
  HardDrive,
  ShieldCheck,
  AlertTriangle,
  FileCode2,
  FileJson,
  CheckCircle2,
  Lock,
  Copy,
  Check
} from 'lucide-react';
import { dbStore } from '../../services/dbStore';
import { i18n } from '../../services/i18n';

export const BackupRestoreView: React.FC = () => {
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [restoreJsonText, setRestoreJsonText] = useState('');
  const [copiedSql, setCopiedSql] = useState(false);

  const isRTL = i18n.isRTL();
  const currentUser = dbStore.getCurrentUser();

  // Export JSON Backup
  const handleDownloadJson = () => {
    const backupStr = dbStore.exportAllDataJson();
    const blob = new Blob([backupStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yasmeen_hospital_backup_${new Date().toISOString().substring(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setSuccessMsg(i18n.t('backupCreated', 'Backup created and downloaded successfully.'));
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Export MySQL SQL Dump
  const handleDownloadSql = () => {
    const sqlDump = dbStore.exportAllDataAsSql();
    const blob = new Blob([sqlDump], { type: 'application/sql' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yasmeen_hospital_mariadb_${new Date().toISOString().substring(0, 10)}.sql`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setSuccessMsg('MariaDB/MySQL SQL Dump generated and downloaded successfully.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Restore JSON File
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      try {
        const content = event.target?.result as string;
        const res = dbStore.importAllDataJson(content);
        if (res.success) {
          setSuccessMsg('Backup restored successfully! All records have been updated.');
          setTimeout(() => {
            window.location.reload();
          }, 1000);
        } else {
          setErrorMsg(res.message);
        }
      } catch (err: any) {
        setErrorMsg('Invalid JSON backup file format.');
      }
    };
    reader.readAsText(file);
  };

  // Reset to Demo Data
  const handleResetDemoData = () => {
    if (
      window.confirm(
        'Are you sure you want to reset the system to initial default demo data? All unsaved custom records will be overwritten.'
      )
    ) {
      dbStore.resetToDemoData();
      setSuccessMsg('System reset to demo data successfully.');
      setTimeout(() => {
        window.location.reload();
      }, 800);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <Database className="w-4 h-4" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            {isRTL ? 'آف لائن بیک اپ اور ڈیٹا بحالی' : 'Offline Backup & MariaDB Database Export'}
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          {isRTL
            ? 'سسٹم کا تمام ڈیٹا کمپیوٹر پر یا یو ایس بی فلیش ڈرائیو میں محفوظ کریں تاکہ انٹرنیٹ کے بغیر بھی ریکارڈ محفوظ رہے'
            : 'Securely create local offline backups, export MariaDB SQL for XAMPP, and restore system state.'}
        </p>
      </div>

      {/* Alert Notifications */}
      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* MariaDB / MySQL SQL Dump */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-50 text-blue-700 rounded-xl">
              <FileCode2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-slate-900">
                {isRTL ? 'مائی ایس کیو ایل (SQL) ڈیٹا بیس ایکسپورٹ' : 'MariaDB / MySQL SQL Dump'}
              </h2>
              <p className="text-3xs text-slate-500">XAMPP phpMyAdmin & MariaDB 10.4+ Compatible</p>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {isRTL
              ? 'موجودہ مریضوں، نسخوں، ادویات اسٹاک اور فیسوں کا مکمل SQL ڈمپ تیار کریں۔ اسے XAMPP کے phpMyAdmin میں ایک کلک سے امپورٹ کیا جا سکتا ہے۔'
              : 'Generate a full relational SQL script with CREATE TABLE, INSERT INTO statements and foreign key constraints for direct import into XAMPP phpMyAdmin.'}
          </p>

          <button
            onClick={handleDownloadSql}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{isRTL ? 'SQL فائل ڈاؤن لوڈ کریں (.sql)' : 'Download SQL Database (.sql)'}</span>
          </button>
        </div>

        {/* JSON Full System Backup */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl">
              <FileJson className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-slate-900">
                {isRTL ? 'مکمل سسٹم بیک اپ (JSON)' : 'Complete System Backup (.json)'}
              </h2>
              <p className="text-3xs text-slate-500">Single-click full offline snapshot</p>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {isRTL
              ? 'تمام کلینیکل ریکارڈز، لیب ٹیسٹس، اخراجات اور سیٹنگز پر مشتمل ایک محفوظ فائل۔ یو ایس بی میں کاپی کرنے کے لیے بہترین۔'
              : 'Export an encrypted snapshot containing all patients, clinical consultations, pharmacy inventory, and expenses for offline safekeeping.'}
          </p>

          <button
            onClick={handleDownloadJson}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{isRTL ? 'JSON بیک اپ ڈاؤن لوڈ کریں' : 'Download JSON Backup (.json)'}</span>
          </button>
        </div>
      </div>

      {/* Restore System Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-amber-50 text-amber-700 rounded-xl">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-slate-900">
              {isRTL ? 'سسٹم بیک اپ بحال کریں (Restore)' : 'Restore System from Backup'}
            </h2>
            <p className="text-3xs text-slate-500">Load previously saved JSON backup file</p>
          </div>
        </div>

        <div className="p-3 bg-amber-50/70 border border-amber-200 text-amber-900 text-xs rounded-xl flex items-start space-x-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            {isRTL
              ? 'انتباہ: بیک اپ بحال کرنے سے موجودہ ڈیٹا فائل کے مواد کے مطابق تبدیل ہو جائے گا۔ بحالی سے قبل نیا بیک اپ محفوظ کر لیں۔'
              : 'Warning: Restoring will overwrite existing local records with the records in your backup file. Ensure you have backed up current records first.'}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <label className="flex-1 w-full flex items-center justify-center space-x-2 px-4 py-3 border-2 border-dashed border-slate-300 hover:border-teal-500 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer transition-colors bg-slate-50">
            <Upload className="w-4 h-4 text-teal-600" />
            <span>{isRTL ? 'بیک اپ فائل منتخب کریں (.json)' : 'Select & Upload JSON Backup File'}</span>
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
          </label>

          <button
            onClick={handleResetDemoData}
            className="w-full sm:w-auto px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{isRTL ? 'ڈیمو ڈیٹا پر ری سیٹ کریں' : 'Reset to Demo Data'}</span>
          </button>
        </div>
      </div>

      {/* Hospital Laptop USB Safe-keeping Guide */}
      <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center space-x-2 text-emerald-400">
          <HardDrive className="w-5 h-5" />
          <h2 className="font-bold text-sm text-white">
            {isRTL ? 'یو ایس بی فلیش ڈرائیو میں بیک اپ رکھنے کی گائیڈ' : 'Hospital Daily USB Backup Routine'}
          </h2>
        </div>

        <ol className="list-decimal list-inside text-xs space-y-2 text-slate-300 leading-relaxed">
          <li>
            {isRTL
              ? 'ہر شام کلینک بند کرنے سے قبل اوپر دیئے گئے بٹن "JSON بیک اپ ڈاؤن لوڈ کریں" پر کلک کریں۔'
              : 'At the end of each clinical shift, click "Download JSON Backup" to save the daily snapshot.'}
          </li>
          <li>
            {isRTL
              ? 'ڈاؤن لوڈ شدہ فائل کو ہسپتال کی مختص کردہ یو ایس بی (USB Flash Drive) میں کاپی کریں۔'
              : 'Copy the downloaded backup file into the designated hospital USB Flash Drive (e.g. D:\\YMMC_Backups\\).'}
          </li>
          <li>
            {isRTL
              ? 'اگر لیپ ٹاپ تبدیل کرنا ہو تو نئی ونڈوز پر XAMPP انسٹال کر کے یہ فائل "Restore" کر لیں۔'
              : 'When transferring to a new hospital laptop, install XAMPP and use the "Restore" button above to restore all medical records.'}
          </li>
        </ol>
      </div>
    </div>
  );
};
