import { useState, useEffect } from "react";
import { X, Send, CheckCircle } from "lucide-react";
import { saveEnquiry } from "@/react-app/lib/promoterCardLocal";

const QUANTITIES = [
  "1–5 cards",
  "6–10 cards",
  "11–25 cards",
  "26–50 cards",
  "51–100 cards",
  "100+ cards",
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function GetStartedModal({ open, onClose }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    business_name: "",
    phone: "",
    email: "",
    card_quantity: "",
  });
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  // Reset state each time modal opens
  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setLoading(false);
      setForm({ name: "", business_name: "", phone: "", email: "", card_quantity: "" });
      setErrors({});
    }
  }, [open]);

  // Trap scroll when open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [key]: e.target.value }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const errs: Partial<typeof form> = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!form.business_name.trim()) errs.business_name = "Required";
    if (!form.phone.trim()) errs.phone = "Required";
    if (!form.email.trim()) errs.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email";
    if (!form.card_quantity) errs.card_quantity = "Please select a quantity";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 500)); // brief UX pause
    saveEnquiry(form);
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass = (key: keyof typeof form) =>
    `w-full px-4 py-3 border rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
      errors[key]
        ? "border-red-400 focus:ring-red-300 bg-red-50"
        : "border-slate-200 focus:ring-orange-400 bg-white"
    }`;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Orange top bar */}
        <div className="h-1.5 bg-gradient-to-r from-orange-500 to-amber-500" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* ── Thank you screen ── */}
        {submitted ? (
          <div className="px-8 py-12 text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-9 h-9 text-emerald-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">Thank You!</h2>
            <p className="text-slate-500 mb-6 leading-relaxed">
              We've received your enquiry. An agent will contact you as soon as possible.
            </p>
            <button
              onClick={onClose}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-orange-500/20"
            >
              Close
            </button>
          </div>
        ) : (
          /* ── Enquiry form ── */
          <div className="px-8 py-7">
            <h2 className="text-2xl font-bold text-slate-800 mb-1">Get Started</h2>
            <p className="text-slate-500 text-sm mb-6">
              Fill in your details and we'll get back to you with a custom quote
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="John Smith"
                  className={inputClass("name")}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              {/* Business name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  value={form.business_name}
                  onChange={set("business_name")}
                  placeholder="Azure Beach Club"
                  className={inputClass("business_name")}
                />
                {errors.business_name && <p className="text-xs text-red-500 mt-1">{errors.business_name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={set("phone")}
                  placeholder="+1 234 567 8900"
                  className={inputClass("phone")}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="john@azurebeach.com"
                  className={inputClass("email")}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              {/* Card quantity */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  How Many Promoter Cards?
                </label>
                <select
                  value={form.card_quantity}
                  onChange={set("card_quantity")}
                  className={`${inputClass("card_quantity")} appearance-none`}
                >
                  <option value="">Select quantity...</option>
                  {QUANTITIES.map(q => (
                    <option key={q} value={q}>{q}</option>
                  ))}
                </select>
                {errors.card_quantity && <p className="text-xs text-red-500 mt-1">{errors.card_quantity}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 mt-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl hover:opacity-90 disabled:opacity-70 transition-all shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {loading ? "Submitting…" : "Submit Enquiry"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
