import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface RfqModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetDivision?: string;
  presetProduct?: string;
}

export const RfqModal: React.FC<RfqModalProps> = ({
  isOpen,
  onClose,
  presetDivision,
  presetProduct,
}) => {
  const [division, setDivision] = useState('JD Ferrocast (Foundry)');
  const [alloy, setAlloy] = useState('Ductile Iron (SG Iron)');
  const [weightKg, setWeightKg] = useState('150');
  const [annualQty, setAnnualQty] = useState('1,000+ Units / Yr');
  const [machiningNeeded, setMachiningNeeded] = useState(true);
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [dispatched, setDispatched] = useState(false);

  useEffect(() => {
    if (presetDivision) setDivision(presetDivision);
    if (presetProduct) setNotes(`Inquiry regarding: ${presetProduct}\n`);
    setDispatched(false);
  }, [presetDivision, presetProduct, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[RFQ] ${companyName || contactName} — ${division} (${alloy}, ${weightKg} kg)`
    );
    const body = encodeURIComponent(
      `JD GROUP INDIA — ENGINEERING RFQ BRIEF\n` +
        `========================================\n` +
        `Contact: ${contactName}\n` +
        `Organization: ${companyName}\n` +
        `Email: ${email}\n` +
        `Target Division: ${division}\n` +
        `Alloy / System: ${alloy}\n` +
        `Unit Weight: ${weightKg} kg\n` +
        `Machining Required: ${machiningNeeded ? 'Yes (CNC VMC/VTL/CMM Finish)' : 'Raw Shot-Blasted Casting Only'}\n` +
        `Estimated Volume: ${annualQty}\n\n` +
        `Additional Notes / Drawing Ref:\n${notes}`
    );
    setDispatched(true);
    window.open(`mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`, '_self');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="max-w-xl w-full rounded-3xl glass-panel border border-amber-500/35 p-6 sm:p-8 shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech uppercase text-amber-400">
              <FileText className="w-3.5 h-3.5" />
              Instant Engineering Brief
            </div>
            <h3 className="font-display text-2xl font-bold text-white mt-1">
              Request Foundry / CNC / Elevator Quote
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close RFQ modal"
            className="p-2 rounded-full bg-white/[0.06] text-slate-300 hover:bg-amber-500 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono-tech text-slate-400 mb-1">YOUR NAME *</label>
              <input
                required
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Engineering / Procurement Lead"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono-tech text-slate-400 mb-1">ORGANIZATION *</label>
              <input
                required
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="OEM / Company Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono-tech text-slate-400 mb-1">BUSINESS EMAIL *</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="procurement@company.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono-tech text-slate-400 mb-1">DIVISION</label>
              <select
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1016] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
              >
                <option>JD Ferrocast (Foundry)</option>
                <option>Lotus Engineering</option>
                <option>Hitech Engineering</option>
                <option>Turnkey Casting + Machining</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono-tech text-slate-400 mb-1">MATERIAL / PRODUCT LINE</label>
              <select
                value={alloy}
                onChange={(e) => setAlloy(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1016] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
              >
                <option>Ductile Iron (SG Iron)</option>
                <option>Grey Iron Castings</option>
                <option>Gearless Elevator Traction Motor</option>
                <option>Geared Machine / OSG / Pulley</option>
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono-tech text-slate-400 mb-1">
                UNIT WEIGHT (40–1000 KG)
              </label>
              <input
                type="text"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono-tech text-slate-400 mb-1">EST. ANNUAL VOLUME</label>
              <input
                type="text"
                value={annualQty}
                onChange={(e) => setAnnualQty(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <label className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer">
            <input
              type="checkbox"
              checked={machiningNeeded}
              onChange={(e) => setMachiningNeeded(e.target.checked)}
              className="accent-amber-500 w-4 h-4"
            />
            <span className="text-xs text-slate-200">
              Include Precision CNC Machining (VMC 4-Axis / VTL / HMC) &amp; 3D CMM Inspection
            </span>
          </label>

          <div>
            <label className="block text-[10px] font-mono-tech text-slate-400 mb-1">
              DRAWING SPECS / NOTES
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Box size preference, hardness/tensile grade, pulley groove diameter, or delivery timeline..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          {dispatched && (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-2 text-xs text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                RFQ brief formatted for <strong>{COMPANY_INFO.email}</strong>. You may also call{' '}
                <strong>{COMPANY_INFO.phone}</strong> directly.
              </span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold text-xs cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Generate &amp; Send RFQ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
