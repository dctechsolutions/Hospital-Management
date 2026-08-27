import React from 'react';
import { X, Printer, FlaskConical, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { LabOrder, Patient, Doctor } from '../../types';
import { dbStore } from '../../services/dbStore';

interface LabReportPrintModalProps {
  orderId: number;
  isOpen: boolean;
  onClose: () => void;
}

export const LabReportPrintModal: React.FC<LabReportPrintModalProps> = ({
  orderId,
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const order = dbStore.getLabOrderById(orderId);
  if (!order) return null;

  const patient = dbStore.getPatientById(order.patientId);
  const doctor = order.doctorId ? dbStore.getDoctorById(order.doctorId) : undefined;
  const settings = dbStore.getSettings();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Control Bar */}
        <div className="px-6 py-3 bg-slate-900 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-2">
            <Printer className="w-4 h-4 text-teal-400" />
            <span className="font-semibold text-xs">Diagnostic Laboratory & Ultrasound Report Preview</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-lg shadow-sm transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Report (Ctrl + P)</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Report Document */}
        <div id="printable-lab-document" className="p-8 space-y-6 overflow-y-auto bg-white text-slate-900">
          {/* Header */}
          <div className="border-b-2 border-teal-900 pb-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-xl bg-teal-800 text-white flex items-center justify-center font-bold text-xl">
                    +
                  </div>
                  <div>
                    <h1 className="text-xl font-black tracking-tight text-teal-900 uppercase">
                      {settings.hospitalName}
                    </h1>
                    <p className="text-2xs font-semibold text-teal-700 tracking-wider uppercase">
                      Department of Diagnostic Radiology & Clinical Pathology
                    </p>
                  </div>
                </div>
                <div className="text-2xs text-slate-600 space-y-0.5 pt-1">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-teal-700" />
                    <span>{settings.locationDetails}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span><strong>Phone:</strong> {settings.phone || settings.contactPhone}</span>
                    <span>•</span>
                    <span><strong>Lab Reg:</strong> PK-LAB-88219</span>
                  </div>
                </div>
              </div>

              {/* Order Meta */}
              <div className="text-right">
                <div className="inline-block px-3 py-1 bg-slate-100 rounded-lg border border-slate-200 text-slate-900 font-mono font-black text-sm">
                  {order.orderNumber}
                </div>
                <div className="text-2xs text-slate-600 mt-1 space-y-0.5">
                  <div><strong>Sample Date:</strong> {order.orderDate}</div>
                  <div><strong>Ref Doctor:</strong> {doctor?.fullName || 'OPD'}</div>
                  <div className="font-bold text-emerald-800">STATUS: VERIFIED</div>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">Patient Name</span>
              <span className="font-bold text-slate-900">{patient?.fullName}</span>
            </div>
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">MR Number</span>
              <span className="font-mono font-bold text-teal-800">{patient?.mrNumber}</span>
            </div>
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">Age / Gender</span>
              <span className="font-medium text-slate-800">{patient?.age} Yrs / {patient?.gender}</span>
            </div>
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">Contact Phone</span>
              <span className="font-medium text-slate-800">{patient?.phone}</span>
            </div>
          </div>

          {/* Test Title */}
          <div className="border-b border-slate-200 pb-1 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              {order.testName}
            </h2>
            <span className="text-2xs font-semibold text-slate-500">
              Department: {order.testCategory}
            </span>
          </div>

          {/* Results Table */}
          <div>
            <table className="w-full text-left text-xs border border-slate-200">
              <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-2xs border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Investigation Analyte</th>
                  <th className="py-2.5 px-3">Measured Result</th>
                  <th className="py-2.5 px-3">Unit</th>
                  <th className="py-2.5 px-3">Biological Reference Interval</th>
                  <th className="py-2.5 px-3 text-center">Flag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {order.results.map((r, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-semibold text-slate-900">{r.parameter}</td>
                    <td className={`py-3 px-3 font-bold ${r.isNormal ? 'text-slate-900' : 'text-rose-700'}`}>
                      {r.value}
                    </td>
                    <td className="py-3 px-3 text-slate-600 font-mono text-2xs">{r.unit}</td>
                    <td className="py-3 px-3 text-slate-600 text-2xs">{r.referenceRange}</td>
                    <td className="py-3 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded text-3xs font-bold ${
                          r.isNormal
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {r.isNormal ? 'NORMAL' : 'ABNORMAL'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Impression / Comments */}
          {order.comments && (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
              <span className="font-bold text-slate-900 block uppercase text-2xs tracking-wider">
                Clinical Impression & Sonographic Notes:
              </span>
              <p className="text-slate-700 leading-relaxed font-medium">{order.comments}</p>
            </div>
          )}

          {/* Pathologist Verification & Footer */}
          <div className="pt-8 border-t-2 border-slate-200 flex items-center justify-between">
            <div className="text-3xs text-slate-400 max-w-xs">
              * Note: Diagnostic reports should be clinically correlated by the treating physician.
              <br />* Electronic computer verified report.
            </div>

            <div className="text-center w-56 pt-4 border-t border-slate-400">
              <span className="text-2xs font-bold text-slate-800 block">
                {order.reportedBy || 'Dr. Tariq Mahmood'}
              </span>
              <span className="text-3xs text-slate-500 block">
                Consultant Radiologist / Pathologist
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
