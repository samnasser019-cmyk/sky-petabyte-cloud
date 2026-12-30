import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Sun, 
  Cpu, 
  Network, 
  ArrowUp, 
  MessageSquare
} from 'lucide-react';
import { COMPANY_INFO, SERVICES_DATA } from '../../data/companyData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPortal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-800 bg-brand-navy-950 text-slate-300 overflow-hidden">
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 h-96 w-3/4 rounded-full bg-brand-solar/10 blur-[120px]" />

      {/* Main footer container */}
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          {/* Column 1: Company Profile */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 p-1 border border-brand-solar/40 shadow-lg">
                <img
                  src="/assets/logo.png"
                  alt="سكاي بيتا بايت"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  سكاي بيتا بايت
                </h3>
                <span className="text-xs font-semibold text-brand-solar">
                  Sky Petabyte Engineering & Tech
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-400">
              {COMPANY_INFO.description}
            </p>

            {/* Trust badge pill */}
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-brand-navy-900/80 px-3.5 py-2 text-xs font-medium text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>مؤسسة معتمدة للتوريدات والحلول الهندسية المتقدمة</span>
            </div>

            {/* Quick WhatsApp Support Buttons */}
            <div className="pt-2 flex flex-wrap gap-2">
              {COMPANY_INFO.phones.map((phone, idx) => (
                <a
                  key={idx}
                  href={phone.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>واتساب: {phone.formatted}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Solutions & Engineering */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-r-2 border-brand-solar pr-2">
              التخصصات والحلول الهندسية
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onNavigate('solutions')}
                    className="flex items-center gap-2 text-slate-400 hover:text-brand-solar transition-colors text-right"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-solar/60" />
                    <span>{service.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Fast Navigation & Portal */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-r-2 border-brand-cyan pr-2">
              روابط المنصة
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('hero')}
                  className="hover:text-white transition-colors"
                >
                  الصفحة الرئيسية
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('calculator')}
                  className="hover:text-brand-solar transition-colors"
                >
                  حاسبة الأحمال التقديرية
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  ملف الشركة والاعتمادات
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('rfq')}
                  className="hover:text-brand-solar transition-colors"
                >
                  طلب تسعيرة وعرض رسمي
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPortal}
                  className="text-brand-cyan font-semibold hover:underline flex items-center gap-1"
                >
                  <span>بوابة العملاء والضمان</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Headquarters */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-r-2 border-emerald-500 pr-2">
              المقر وقنوات الاتصال
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-brand-solar mt-1" />
                <span className="leading-relaxed">
                  {COMPANY_INFO.location.fullAddress}
                </span>
              </div>

              {/* Working hours */}
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-brand-cyan mt-1" />
                <span>{COMPANY_INFO.workingHours}</span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-slate-300 hover:text-brand-cyan transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              {/* Phones */}
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <div className="flex gap-2">
                  <a href={`tel:${COMPANY_INFO.phones[0].number}`} className="hover:text-white">
                    {COMPANY_INFO.phones[0].formatted}
                  </a>
                  <span>-</span>
                  <a href={`tel:${COMPANY_INFO.phones[1].number}`} className="hover:text-white">
                    {COMPANY_INFO.phones[1].formatted}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 md:flex-row">
          <div>
            جميع الحقوق محفوظة © {new Date().getFullYear()} شركة سكاي بيتا بايت (Sky Petabyte).
          </div>

          <div className="flex items-center gap-6">
            <span className="text-slate-500">
              تصميم وهندسة منصة مؤسسية فائقة الأداء
            </span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-brand-navy-900 px-3 py-1.5 text-slate-300 hover:border-slate-700 hover:text-white transition-all"
            >
              <span>للأعلى</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
