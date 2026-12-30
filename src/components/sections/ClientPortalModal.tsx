import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  ShieldCheck, 
  FileText, 
  Wrench, 
  User, 
  CheckCircle2, 
  Clock, 
  Download, 
  PhoneCall, 
  LogOut,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

interface ClientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface WarrantyItem {
  id: string;
  item: string;
  serial: string;
  installDate: string;
  expiryDate: string;
  status: 'valid' | 'expiring' | 'expired';
}

interface TicketItem {
  id: string;
  title: string;
  date: string;
  engineer: string;
  status: 'completed' | 'in_progress' | 'scheduled';
}

export const ClientPortalModal: React.FC<ClientPortalModalProps> = ({ isOpen, onClose }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'warranties' | 'tickets' | 'docs'>('warranties');
  
  // Login form states
  const [clientCode, setClientCode] = useState<string>('');
  const [pinCode, setPinCode] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  // Sample client data
  const sampleWarranties: WarrantyItem[] = [
    {
      id: 'W-9021',
      item: 'محول إنفرتر هجين MPPT بقدرة 10kVA - موجة نقية',
      serial: 'SKP-INV-2025-8842',
      installDate: '15/01/2025',
      expiryDate: '15/01/2028',
      status: 'valid'
    },
    {
      id: 'W-9022',
      item: 'بنك بطاريات ليثيوم LiFePO4 سعة 15.3 kWh',
      serial: 'LFP-BAT-512-300A',
      installDate: '15/01/2025',
      expiryDate: '15/01/2030',
      status: 'valid'
    },
    {
      id: 'W-9023',
      item: 'منظومة مراقبة 16 كاميرا Hikvision 4K ColorVu + NVR',
      serial: 'HIK-NVR-16CH-4K-99',
      installDate: '20/03/2025',
      expiryDate: '20/03/2027',
      status: 'valid'
    }
  ];

  const [tickets, setTickets] = useState<TicketItem[]>([
    {
      id: 'TCK-401',
      title: 'صيانة وقائية دورية وفحص كفاءة الألواح ومستوى الشحن',
      date: '10/05/2025',
      engineer: 'م. أحمد السلمي',
      status: 'completed'
    },
    {
      id: 'TCK-402',
      title: 'توسعة وتحديث ذاكرة تسجيل كاميرات المستودع الخارجي',
      date: '22/07/2025',
      engineer: 'م. طارق مهدي',
      status: 'in_progress'
    }
  ]);

  const [newTicketText, setNewTicketText] = useState<string>('');
  const [ticketSuccessMessage, setTicketSuccessMessage] = useState<string>('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientCode || !pinCode) {
      setLoginError('يرجى إدخال رقم اشتراك المؤسسة أو رقم الهاتف ورمز المرور.');
      return;
    }
    // Accept login
    setIsAuthenticated(true);
    setLoginError('');
  };

  const handleDemoLogin = () => {
    setClientCode('SKP-CORP-DEMO');
    setPinCode('1234');
    setIsAuthenticated(true);
    setLoginError('');
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketText.trim()) return;

    const newTicket: TicketItem = {
      id: `TCK-${Math.floor(100 + Math.random() * 900)}`,
      title: newTicketText,
      date: 'اليوم (الآن)',
      engineer: 'فريق الاستجابة السريعة',
      status: 'scheduled'
    };

    setTickets([newTicket, ...tickets]);
    setNewTicketText('');
    setTicketSuccessMessage('تم تسجيل تذكرة الصيانة بنجاح، جاري تحويلها لمهندس الموقع.');
    setTimeout(() => setTicketSuccessMessage(''), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-800 bg-brand-navy-900 shadow-2xl">
        
        {/* Glow accent */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-brand-cyan/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-brand-solar/20 blur-3xl" />

        {/* Modal Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 p-5 sm:p-6 bg-brand-navy-950/70">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                بوابة العملاء والمؤسسات (Sky Petabyte Portal)
              </h3>
              <p className="text-xs text-slate-400">
                إدارة سجلات الضمان، تذاكر الصيانة، ومتابعة المشاريع المعتمدة
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-800 p-2 text-slate-400 hover:border-slate-700 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content area */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {!isAuthenticated ? (
            /* LOGIN SCREEN */
            <div className="max-w-md mx-auto py-6 space-y-6 text-right">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 text-xs font-bold text-brand-cyan">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  تسجيل دخول آمن ومشفّر
                </div>
                <h4 className="text-xl font-bold text-white">تسجيل الدخول إلى حساب المنشأة</h4>
                <p className="text-xs text-slate-400">
                  أدخل رقم الهاتف المسجل أو كود المنشأة للاطلاع على عقود الضمان وطلب الدعم الميداني
                </p>
              </div>

              {loginError && (
                <div className="flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-400">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    رقم المنشأة / رقم الهاتف المسجل:
                  </label>
                  <input
                    type="text"
                    value={clientCode}
                    onChange={(e) => setClientCode(e.target.value)}
                    placeholder="مثال: 782888814 أو كود المنشأة"
                    className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-brand-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    رمز الأمان / كلمة المرور:
                  </label>
                  <input
                    type="password"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-brand-cyan focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-brand-solar-600 to-brand-solar py-3 text-sm font-bold text-white shadow-lg shadow-brand-solar/20 hover:brightness-110 transition-all"
                >
                  تسجيل الدخول
                </button>
              </form>

              {/* Demo Mode Button for quick review */}
              <div className="pt-2 text-center border-t border-slate-800">
                <button
                  onClick={handleDemoLogin}
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-cyan hover:underline py-2"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>تجربة فورية لحساب عميل افتراضي (Live Demo)</span>
                </button>
              </div>
            </div>
          ) : (
            /* AUTHENTICATED DASHBOARD */
            <div className="space-y-6 text-right">
              {/* Client header banner */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-brand-cyan/30 bg-brand-navy-950/80 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-cyan/20 text-brand-cyan font-bold">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white">مؤسسة الميناء للخدمات اللوجستية</h4>
                      <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                        حساب معتمد
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">
                      كود العميل: {clientCode || 'SKP-CORP-DEMO'} • الحديدة
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-brand-navy-900 px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>تسجيل الخروج</span>
                </button>
              </div>

              {/* Navigation Tabs */}
              <div className="flex rounded-xl bg-brand-navy-950 p-1 border border-slate-800">
                <button
                  onClick={() => setActiveTab('warranties')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    activeTab === 'warranties'
                      ? 'bg-brand-solar text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  سجلات الضمان ({sampleWarranties.length})
                </button>
                <button
                  onClick={() => setActiveTab('tickets')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    activeTab === 'tickets'
                      ? 'bg-brand-cyan text-brand-navy-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  تذاكر الصيانة ({tickets.length})
                </button>
                <button
                  onClick={() => setActiveTab('docs')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    activeTab === 'docs'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  المخططات والكتالوجات
                </button>
              </div>

              {/* TAB 1: WARRANTIES */}
              {activeTab === 'warranties' && (
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-slate-400 mb-2">
                    العتاد والمنظومات المسجلة بضمان سكاي بيتا بايت الرسمي:
                  </div>

                  {sampleWarranties.map((w) => (
                    <div
                      key={w.id}
                      className="rounded-2xl border border-slate-800 bg-brand-navy-950/60 p-4 transition-all hover:border-slate-700"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm text-white">{w.item}</div>
                          <div className="text-xs text-slate-400 font-mono mt-0.5">
                            الرقم التسلسلي: {w.serial}
                          </div>
                        </div>
                        <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400 shrink-0">
                          ضمان ساري
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2 text-xs text-slate-400">
                        <span>تاريخ التركيب والتفعيل: {w.installDate}</span>
                        <span className="text-brand-solar font-semibold">
                          صالح حتى: {w.expiryDate}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 2: TICKETS */}
              {activeTab === 'tickets' && (
                <div className="space-y-4">
                  {/* Create Ticket Form */}
                  <form onSubmit={handleCreateTicket} className="rounded-2xl border border-slate-800 bg-brand-navy-950/70 p-4">
                    <label className="block text-xs font-bold text-white mb-2">
                      طلب صيانة أو دعم فني ميداني جديد:
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newTicketText}
                        onChange={(e) => setNewTicketText(e.target.value)}
                        placeholder="اكتب وصف المشكلة أو طلب الفحص الدوري..."
                        className="flex-1 rounded-xl border border-slate-800 bg-brand-navy-900 px-4 py-2 text-xs text-white placeholder-slate-500 focus:border-brand-cyan focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-brand-cyan px-4 py-2 text-xs font-bold text-brand-navy-950 hover:brightness-110"
                      >
                        إرسال التذكرة
                      </button>
                    </div>
                    {ticketSuccessMessage && (
                      <div className="mt-2 text-xs text-emerald-400 font-semibold">
                        {ticketSuccessMessage}
                      </div>
                    )}
                  </form>

                  {/* Tickets list */}
                  <div className="space-y-3">
                    {tickets.map((t) => (
                      <div
                        key={t.id}
                        className="flex items-center justify-between rounded-xl border border-slate-800 bg-brand-navy-950/50 p-3.5"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-brand-solar">
                              {t.id}
                            </span>
                            <span className="text-xs font-bold text-white">{t.title}</span>
                          </div>
                          <div className="text-[11px] text-slate-400">
                            المهندس المسؤول: {t.engineer} • التاريخ: {t.date}
                          </div>
                        </div>

                        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          t.status === 'completed'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : t.status === 'in_progress'
                            ? 'bg-amber-500/20 text-amber-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {t.status === 'completed' ? 'تم الإنجاز' : t.status === 'in_progress' ? 'قيد التنفيذ' : 'مجدول'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: DOCS & BLUEPRINTS */}
              {activeTab === 'docs' && (
                <div className="space-y-3">
                  {[
                    { title: 'مخطط التمديدات الكهربائية ومنظومة الطاقة الهجينة 10kVA', size: '2.4 MB PDF' },
                    { title: 'كتالوج وضمان بنك بطاريات الليثيوم LiFePO4 المعتمد', size: '1.8 MB PDF' },
                    { title: 'مخطط توزيع كاميرات المراقبة IP وسويتشات الشبكة', size: '3.1 MB PDF' },
                  ].map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-xl border border-slate-800 bg-brand-navy-950/60 p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-brand-solar" />
                        <div>
                          <div className="text-xs font-bold text-white">{doc.title}</div>
                          <div className="text-[10px] text-slate-500">{doc.size}</div>
                        </div>
                      </div>

                      <button
                        onClick={() => alert(`جاري تنزيل الملف: ${doc.title}`)}
                        className="flex items-center gap-1 rounded-lg border border-slate-800 bg-brand-navy-900 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>تحميل</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Direct support line footer */}
              <div className="rounded-xl bg-slate-900/60 p-3 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>طوارئ الدعم الفني الميداني للمؤسسات المتعاقدة:</span>
                <a
                  href={`tel:${COMPANY_INFO.phones[0].number}`}
                  className="font-bold text-brand-solar hover:underline"
                >
                  {COMPANY_INFO.phones[0].formatted}
                </a>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
