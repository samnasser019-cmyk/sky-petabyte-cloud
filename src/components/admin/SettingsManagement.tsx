import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Save, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  MessageSquare, 
  Building2,
  AlertCircle
} from 'lucide-react';

export const SettingsManagement: React.FC = () => {
  const [settings, setSettings] = useState<Record<string, string>>({
    site_name: 'سكاي بيتا بايت للأجهزة الإلكترونية والهندسة التكنولوجية',
    phone_1: '782888814',
    phone_2: '738288814',
    email: 'skypetabyte@gmail.com',
    address: 'اليمن - الحديدة - شارع الميناء - جوار آرت للأثاث والمفروشات والأقمشة',
    working_hours: 'يومياً من 8:30 صباحاً حتى 9:00 مساءً (الجمعة إجازة / فترة مسائية)',
    whatsapp_number: '967782888814',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('/api/settings');
        if (res.ok) {
          const data = await res.json();
          if (Object.keys(data).length > 0) {
            setSettings((prev) => ({ ...prev, ...data }));
          }
        }
      } catch (e) {
        // use initial state
      }
    };

    fetchSettings();
  }, []);

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage(null);

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setSaveMessage({ type: 'success', text: 'تم حفظ وتحديث إعدادات الموقع بنجاح وانعكاسها على الواجهة العامة!' });
      } else {
        throw Error();
      }
    } catch {
      setSaveMessage({type:'error',text:'لم يتم حفظ الإعدادات. تحقق من الاتصال والصلاحيات.'});
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveMessage(null), 5000);
    }
  };

  return (
    <div className="space-y-6 text-right max-w-4xl mx-auto">
      {/* Header */}
      <div className="rounded-3xl border border-slate-800 bg-brand-navy-900/60 p-6 backdrop-blur-xl">
        <h2 className="text-xl sm:text-2xl font-black text-white">
          إعدادات وهوية الموقع العام
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          تعديل أرقام الهواتف، قنوات التواصل، العناوين، وساعات العمل لتنعكس تلقائياً في الواجهة العامة للزوار
        </p>
      </div>

      {saveMessage && (
        <div
          className={`flex items-center gap-2.5 rounded-2xl p-4 text-xs font-semibold ${
            saveMessage.type === 'success'
              ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
              : 'border border-red-500/30 bg-red-500/10 text-red-400'
          }`}
        >
          {saveMessage.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{saveMessage.text}</span>
        </div>
      )}

      {/* Settings Form */}
      <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-800 bg-brand-navy-900/80 p-6 sm:p-8 backdrop-blur-xl space-y-6">
        {/* Company Legal Name */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-2">
            <Building2 className="h-3.5 w-3.5 text-brand-solar" />
            <span>اسم المنشأة التجاري والرسمي:</span>
          </label>
          <input
            type="text"
            required
            value={settings.site_name || ''}
            onChange={(e) => handleChange('site_name', e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-xs text-white focus:border-brand-solar focus:outline-none"
          />
        </div>

        {/* Phones Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-emerald-400" />
              <span>رقم الهاتف / الواتساب الرئيسي:</span>
            </label>
            <input
              type="text"
              required
              value={settings.phone_1 || ''}
              onChange={(e) => handleChange('phone_1', e.target.value)}
              placeholder="782888814"
              className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-xs text-white focus:border-brand-solar focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-emerald-400" />
              <span>رقم الهاتف الثانوي / المبيعات:</span>
            </label>
            <input
              type="text"
              required
              value={settings.phone_2 || ''}
              onChange={(e) => handleChange('phone_2', e.target.value)}
              placeholder="738288814"
              className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-xs text-white focus:border-brand-solar focus:outline-none font-mono"
            />
          </div>
        </div>

        {/* Email & WhatsApp Link */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-brand-cyan" />
              <span>البريد الإلكتروني الرسمي للمراسلات:</span>
            </label>
            <input
              type="email"
              required
              dir="ltr"
              value={settings.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="skypetabyte@gmail.com"
              className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-xs text-white focus:border-brand-solar focus:outline-none font-mono text-right"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-2">
              <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />
              <span>رقم الواتساب بالرمز الدولي (بدون +):</span>
            </label>
            <input
              type="text"
              dir="ltr"
              value={settings.whatsapp_number || ''}
              onChange={(e) => handleChange('whatsapp_number', e.target.value)}
              placeholder="967782888814"
              className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-xs text-white focus:border-brand-solar focus:outline-none font-mono text-right"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-brand-solar" />
            <span>العنوان التفصيلي والموقع الميداني:</span>
          </label>
          <input
            type="text"
            required
            value={settings.address || ''}
            onChange={(e) => handleChange('address', e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-xs text-white focus:border-brand-solar focus:outline-none"
          />
        </div>

        {/* Working Hours */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-amber-400" />
            <span>ساعات وأوقات العمل الرسمية:</span>
          </label>
          <input
            type="text"
            required
            value={settings.working_hours || ''}
            onChange={(e) => handleChange('working_hours', e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-xs text-white focus:border-brand-solar focus:outline-none"
          />
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-solar-600 to-brand-solar px-7 py-3 text-xs font-bold text-white shadow-lg shadow-brand-solar/20 hover:brightness-110 transition-all disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            <span>{isSaving ? 'جاري الحفظ...' : 'حفظ ونشر التعديلات'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
