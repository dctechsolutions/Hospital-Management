import React from 'react';
import { X, Printer, MapPin, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { Invoice, Patient, HospitalSettings } from '../../types';
import { dbStore } from '../../services/dbStore';

interface InvoicePrintModalProps {
  invoiceId: number;
  isOpen: boolean;
  onClose: () => void;
}

export const InvoicePrintModal: React.FC<InvoicePrintModalProps> = ({
  invoiceId,
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const invoice = dbStore.getInvoiceById(invoiceId);
  if (!invoice) return null;

  const patient = dbStore.getPatientById(invoice.patientId);
  const settings = dbStore.getSettings();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Top Control Bar (Hidden on print) */}
        <div className="px-6 py-3 bg-slate-900 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-2">
            <Printer className="w-4 h-4 text-teal-400" />
            <span className="font-semibold text-xs">Official Hospital Invoice & Cash Receipt</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="px-4 py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-lg shadow-sm transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Invoice (Ctrl + P)</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Body */}
        <div id="printable-invoice-document" className="p-8 space-y-6 overflow-y-auto bg-white text-slate-900">
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4">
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
                      Official Medical & Maternity Services Receipt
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
                    <span><strong>NTN / Reg:</strong> PK-YMMC-88219</span>
                  </div>
                </div>
              </div>

              {/* Invoice Meta */}
              <div className="text-right">
                <div className="inline-block px-3 py-1 bg-slate-100 rounded-lg border border-slate-200 text-slate-900 font-mono font-black text-sm">
                  {invoice.invoiceNumber}
                </div>
                <div className="text-2xs text-slate-600 mt-1 space-y-0.5">
                  <div><strong>Date:</strong> {invoice.invoiceDate}</div>
                  <div><strong>Payment:</strong> {invoice.paymentMethod}</div>
                  <div className="font-bold text-teal-800">Status: {(invoice.status || invoice.paymentStatus || 'PAID').toUpperCase()}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">Billed To</span>
              <span className="font-bold text-slate-900">{patient?.fullName}</span>
            </div>
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">MR Number</span>
              <span className="font-mono font-bold text-teal-800">{patient?.mrNumber}</span>
            </div>
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">Guardian / Spouse</span>
              <span className="font-medium text-slate-800">{patient?.guardianName || 'N/A'}</span>
            </div>
            <div>
              <span className="text-3xs font-bold text-slate-400 uppercase block">Contact Phone</span>
              <span className="font-medium text-slate-800">{patient?.phone}</span>
            </div>
          </div>

          {/* Itemized Table */}
          <div>
            <table className="w-full text-left text-xs border border-slate-200">
              <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-2xs border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3 w-10">#</th>
                  <th className="py-2.5 px-3">Service / Maternity Procedure / Package Description</th>
                  <th className="py-2.5 px-3 text-right">Rate (₨)</th>
                  <th className="py-2.5 px-3 text-center w-16">Qty</th>
                  <th className="py-2.5 px-3 text-right">Amount (PKR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {invoice.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-mono text-slate-400 text-2xs">{idx + 1}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{item.itemDescription || item.description}</div>
                      <div className="text-3xs text-slate-500 uppercase">{item.itemType || item.category}</div>
                    </td>
                    <td className="py-3 px-3 text-right text-slate-700 font-medium">
                      ₨ {item.unitPrice.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-slate-800">
                      {item.quantity}
                    </td>
                    <td className="py-3 px-3 text-right font-bold text-slate-900">
                      ₨ {item.total.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Financial Calculation Block */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 text-xs pt-2">
            <div className="max-w-xs text-2xs text-slate-500 space-y-1">
              <p><strong>Note:</strong> {invoice.notes || 'All emergency and maternity services rendered with care.'}</p>
              <p>For accounts inquiries, call +92 42 35912345.</p>
            </div>

            <div className="w-full sm:w-72 space-y-1.5 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal:</span>
                <span className="font-bold text-slate-900">₨ {invoice.subtotal.toLocaleString()}</span>
              </div>
              {invoice.discountAmount > 0 && (
                <div className="flex justify-between text-rose-600 font-medium">
                  <span>Special Discount:</span>
                  <span>-₨ {invoice.discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-slate-900 border-t border-slate-200 pt-1.5">
                <span>Net Total:</span>
                <span className="text-teal-800 text-base">₨ {invoice.grandTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-emerald-800 font-bold">
                <span>Amount Paid:</span>
                <span>₨ {invoice.paidAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-rose-800 font-bold border-t border-dashed border-slate-300 pt-1">
                <span>Balance Due:</span>
                <span>₨ {invoice.balanceDue.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Signatures & Footer */}
          <div className="pt-8 border-t-2 border-slate-200 flex items-center justify-between">
            <div className="text-center w-40 pt-4 border-t border-slate-400">
              <span className="text-2xs font-bold text-slate-700 block">Patient / Attendant</span>
              <span className="text-3xs text-slate-400 block">Signature</span>
            </div>

            <div className="text-center w-48 pt-4 border-t border-slate-400">
              <span className="text-2xs font-bold text-slate-800 block">Yasmeen Accounts Dept</span>
              <span className="text-3xs text-slate-400 block">Authorized Cashier Stamp</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
