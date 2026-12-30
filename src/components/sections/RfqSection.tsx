import React, { useState } from 'react';
import { 
  FileText, 
  Send, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight, 
  Building, 
  Phone, 
  Mail, 
  MapPin, 
  DollarSign, 
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

interface RfqSectionProps {
  initialSystemType?: string;
}

export const RfqSection: React.FC<RfqSectionProps> = ({ initialSystemType }) => {
  const [step, setStep] = useState<number>(1);

  // Form fields
  const [systemType, setSystemType] = useState<string>(initialSystemType || 'منظومة طاقة شمسية هجينة وبطاريات ليثيوم');
  const [clientType, setClientType] = useState<string>('تجاري / شركات');
  const [clientName, setClientName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [city, setCity] = useState<string>('الحديدة');
  const [budgetRange, setBudgetRange] = useState<string>('متوسطة (حلول قياسية واقتصادية)');
  const [details, setDetails] = useState<string>('');
  
  // Submission result
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const systemOptions = Array.from(new Set([
    'منظومة طاقة شمسية هجينة وبطاريات ليثيوم',
    'كاميرات مراقبة وأنظمة أمن وبصمة',
    'بنية تحتية للشبكات وألياف ضوئية',
    'أجهزة كمبيوتر ومحطات عمل وخوادم',
    'طابعات ومستلزمات مكتبية',
    'عقد صيانة ودعم فني متكامل',
    ...(initialSystemType?[initialSystemType]:[])
  ]));

  const handleNext = () => {
    if (step === 1 && !systemType) return;
    if (step === 2 && !clientName) return;
    setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || step !== 3) return;
    setSaving(true);
    setError('');
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_name: clientName, phone, email: email || undefined,
          project_type: systemType, budget: budgetRange,
          details: `المدينة: ${city} | المنشأة: ${clientType} | ملاحظات: ${details || 'لا يوجد'}`,
        }),
      });
      if (!response.ok) throw new Error();
      const quote = await response.json();
      if (typeof quote?.id !== 'string' || !quote.id.trim()) throw new Error();
      setSubmittedRef(quote.id);
    } catch {
      setError('تعذّر تأكيد حفظ الطلب. تحقّق من الاتصال ثم أعد المحاولة.');
    } finally {
      setSaving(false);
    }
  };

  const sendWhatsappDirect = () => {
    const text = `السلام عليكم شركة سكاي بيتا بايت،
أرغب في الحصول على عرض سعر رسمي:
- كود الطلب المرجعي: ${submittedRef || 'جديد'}
- نوع المنظومة: ${systemType}
- نوع المنشأة: ${clientType}
- اسم العميل/الجهة: ${clientName}
- المدينة: ${city}
- الميزانية التقديرية: ${budgetRange}
- الملاحظات والمتطلبات: ${details || 'لا توجد ملاحظات إضافية'}
- رقم التواصل: ${phone}`;

    window.open(`https://wa.me/967782888814?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="rfq" className="relative py-24 bg-brand-navy-950/70 border-t border-slate-900">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-solar/30 bg-brand-solar/10 px-4 py-1.5 text-xs font-bold text-brand-solar mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            استشارة وعروض أسعار فورية
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            طلب تسعيرة وتجهيز منظومة معتمدة
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            أكمل الخطوات البسيطة لتوليد رقم طلبك المرجعي والحصول على استشارة هندسية وعرض سعر مخصص لمنشأتك
          </p>
        </div>

        {/* Multi-step Form Card */}
        <div className="relative rounded-3xl border border-slate-800 bg-brand-navy-900/90 p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
          
          {/* Step indicator */}
          {!submittedRef && (
            <div className="mb-8 flex items-center justify-between border-b border-slate-800 pb-5">
              {[
                { num: 1, title: 'نوع المنظومة' },
                { num: 2, title: 'تفاصيل المشروع' },
                { num: 3, title: 'بيانات التواصل' },
              ].map((s) => (
                <div key={s.num} className="flex items-center gap-2">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                      step >= s.num
                        ? 'bg-brand-solar text-white shadow-lg'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {s.num}
                  </div>
                  <span
                    className={`text-xs font-semibold hidden sm:inline ${
                      step >= s.num ? 'text-white' : 'text-slate-500'
                    }`}
                  >
                    {s.title}
                  </span>
                </div>
              ))}
            </div>
          )}

          {submittedRef ? (
            /* SUCCESS & REFERENCE TICKET VIEW */
            <div className="py-8 text-center space-y-6">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                <CheckCircle2 className="h-10 w-10" />
              </div>

              <div className="space-y-2">
                <span className="rounded-full bg-brand-solar/20 px-4 py-1 text-xs font-mono font-bold text-brand-solar">
                  الرقم المرجعي: {submittedRef}
                </span>
                <h3 className="text-2xl font-black text-white">
                  تم استلام طلب التسعيرة بنجاح!
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  تم قيد طلبكم برقم مرجعي رسمي في نظام سكاي بيتا بايت. سيقوم أحد مهندسينا المختصين بمراجعة المواصفات وإعداد العرض الفني والمالي فوراً.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-brand-navy-950/70 p-5 max-w-md mx-auto text-right text-xs space-y-2 text-slate-400">
                <div>الجهة / العميل: <strong className="text-white">{clientName}</strong></div>
                <div>المنظومة المطلوبة: <strong className="text-brand-solar">{systemType}</strong></div>
                <div>المدينة: <strong className="text-white">{city}</strong></div>
                <div>زمن الرد المتوقع: <strong className="text-emerald-400">خلال ساعتين في أوقات العمل</strong></div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                <button
                  onClick={sendWhatsappDirect}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-emerald-500 transition-all w-full sm:w-auto justify-center"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>تأكيد الطلب وإرساله بالواتساب فوراً</span>
                </button>

                <button
                  onClick={() => {
                    setSubmittedRef(null);
                    setStep(1);
                  }}
                  className="rounded-xl border border-slate-700 bg-brand-navy-950 px-5 py-3 text-xs font-bold text-slate-300 hover:text-white w-full sm:w-auto"
                >
                  تقديم طلب جديد
                </button>
              </div>
            </div>
          ) : (
            /* MULTI STEP WIZARD */
            <form onSubmit={handleSubmit} className="space-y-6 text-right">
              {error && <p role="alert" className="text-red-300">{error}</p>}
              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-white">
                    اختر نوع المنظومة أو الخدمة الهندسية المطلوبة:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {systemOptions.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setSystemType(opt)}
                        className={`rounded-2xl border p-4 text-right transition-all ${
                          systemType === opt
                            ? 'border-brand-solar bg-brand-solar/15 text-white shadow-md'
                            : 'border-slate-800 bg-brand-navy-950 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="font-bold text-sm">{opt}</div>
                      </button>
                    ))}
                  </div>

                  <div className="pt-4">
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      تصنيف المنشأة:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['تجاري / شركات', 'سكني / منازل', 'مستودعات / مصانع'].map((c) => (
                        <button
                          type="button"
                          key={c}
                          onClick={() => setClientType(c)}
                          className={`rounded-xl border p-2.5 text-center text-xs font-semibold transition-all ${
                            clientType === c
                              ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan'
                              : 'border-slate-800 bg-brand-navy-950 text-slate-400'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-white mb-1.5">
                      اسم المنشأة أو العميل الكريم:
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="مثال: شركة النور أو فلان بن فلان"
                      className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-brand-solar focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-white mb-1.5">
                        المدينة والموقع الميداني:
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="الحديدة - شارع الميناء / الحالي..."
                        className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-brand-solar focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white mb-1.5">
                        الميزانية التقديرية المرصودة:
                      </label>
                      <select
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-sm text-white focus:border-brand-solar focus:outline-none"
                      >
                        <option>اقتصادية (حلول تشغيل أساسية)</option>
                        <option>متوسطة (حلول قياسية واقتصادية)</option>
                        <option>متقدمة ومؤسسية (Tier-1 مع أقصى سعة)</option>
                        <option>غير محدد / بحاجة لاستشارة فنية أولاً</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white mb-1.5">
                      المتطلبات الهندسية والتفاصيل الخاصة:
                    </label>
                    <textarea
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="اذكر مثلاً: عدد المكيفات المطلوب تشغيلها، عدد الكاميرات، مواصفات محددة للأجهزة..."
                      className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-brand-solar focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-white mb-1.5">
                        رقم الهاتف / واتساب للتواصل (مهم):
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="مثال: 782888814"
                        className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-brand-solar focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-white mb-1.5">
                        البريد الإلكتروني (اختياري):
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="yourname@domain.com"
                        className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-brand-solar focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Summary preview */}
                  <div className="rounded-2xl border border-slate-800 bg-brand-navy-950/80 p-4 text-xs space-y-2">
                    <div className="font-bold text-brand-solar mb-1">ملخص طلب التسعيرة:</div>
                    <div className="flex justify-between text-slate-300">
                      <span>المنظومة:</span>
                      <span className="font-bold text-white">{systemType}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>العميل / المنشأة:</span>
                      <span className="font-bold text-white">{clientName || 'لم يتم التحديد'}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>الموقع:</span>
                      <span className="font-bold text-white">{city}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                    <span>السابق</span>
                  </button>
                ) : <div />}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-1.5 rounded-xl bg-brand-solar px-6 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-brand-solar-600 transition-all"
                  >
                    <span>التالي</span>
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit" disabled={saving}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-8 py-3 text-sm font-bold text-white shadow-xl hover:brightness-110 transition-all"
                  >
                    <Send className="h-4 w-4" />
                    <span>{saving ? 'جارٍ حفظ الطلب…' : 'تأكيد وإصدار رقم التذكرة'}</span>
                  </button>
                )}
              </div>
            </form>
          )}

        </div>

      </div>
    </section>
  );
};

