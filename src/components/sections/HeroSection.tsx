import React from 'react';
import { 
  ArrowLeft, 
  Sparkles, 
  Calculator, 
  ShieldCheck, 
  Zap, 
  Sun, 
  Cpu, 
  Activity, 
  CheckCircle2,
  PhoneCall
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <section id="hero" className="relative min-h-[92vh] pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[700px] rounded-full bg-gradient-to-tr from-brand-solar/20 via-brand-cyan/15 to-transparent blur-[140px]" />
      <div className="pointer-events-none absolute top-10 right-10 h-72 w-72 rounded-full bg-brand-solar/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Left / Main text content */}
          <div className="text-right lg:col-span-7 space-y-6">
            
            {/* Top authority badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-solar/40 bg-brand-navy-900/80 px-4 py-1.5 backdrop-blur-md shadow-lg shadow-brand-solar/5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-solar opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-solar"></span>
              </span>
              <span className="text-xs font-bold text-slate-200">
                سكاي بيتا بايت للأجهزة الإلكترونية والهندسة التكنولوجية
              </span>
              <span className="rounded bg-brand-solar/20 px-2 py-0.5 text-[10px] font-bold text-brand-solar">
                معتمد رسمياً
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.18] tracking-tight">
              هندسة تقنية متكاملة،{' '}
              <span className="bg-gradient-to-l from-brand-solar via-amber-400 to-brand-solar bg-clip-text text-transparent">
                طاقة شمسية مستدامة،
              </span>{' '}
              وبنية أمنية فائقة الذكاء
            </h1>

            {/* Subtitle description */}
            <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl font-normal">
              منصتكم الهندسية الشاملة لتوريد وتركيب أحدث منظومات الطاقة الشمسية الهجينة وبطاريات الليثيوم، كاميرات المراقبة والذكاء الاصطناعي، البنية التحتية للشبكات، ومحطات العمل للشركات والمنشآت في اليمن.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => onNavigate('rfq')}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-brand-solar-600 via-brand-solar to-brand-solar-500 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-brand-solar/30 transition-all hover:scale-[1.02] hover:shadow-brand-solar/50 active:scale-[0.98]"
              >
                <span>طلب تسعيرة واستشارة فورية</span>
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </button>

              <button
                onClick={() => onNavigate('calculator')}
                className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-700 bg-brand-navy-900/80 px-6 py-4 text-sm font-bold text-slate-200 backdrop-blur-md transition-all hover:border-brand-cyan/50 hover:bg-brand-navy-850 hover:text-white"
              >
                <Calculator className="h-4 w-4 text-brand-cyan" />
                <span>حاسبة الأحمال والمنظومات</span>
              </button>

              <a
                href={COMPANY_INFO.phones[0].whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-4 text-sm font-bold text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all"
              >
                <PhoneCall className="h-4 w-4" />
                <span>تواصل هندسي مباشر</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-800/80">
              {COMPANY_INFO.stats.map((stat, idx) => (
                <div key={idx} className="rounded-xl bg-brand-navy-900/50 p-2.5 border border-slate-800/50">
                  <div className="text-xl sm:text-2xl font-black text-white">{stat.value}</div>
                  <div className="text-[11px] text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Right: Interactive High-Tech Visual Terminal */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-lg rounded-3xl border border-slate-700/80 bg-brand-navy-900/90 p-5 sm:p-6 shadow-2xl backdrop-blur-2xl">
              
              {/* Header of the terminal card */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <span className="mr-2 text-xs font-mono text-slate-400">SKY-CORE // TELEMETRY</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400 border border-emerald-500/20">
                  <Activity className="h-3 w-3 animate-pulse" />
                  <span>الأنظمة قيد العمل</span>
                </div>
              </div>

              {/* Status items */}
              <div className="space-y-3.5">
                
                {/* Solar Status item */}
                <div className="flex items-center justify-between rounded-2xl border border-brand-solar/20 bg-brand-navy-950/80 p-3.5 transition-all hover:border-brand-solar/40">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-solar/15 text-brand-solar border border-brand-solar/30">
                      <Sun className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">منظومة الطاقة الشمسية الهجينة</div>
                      <div className="text-[11px] text-slate-400">Pure Sine Wave • LiFePO4 Ready</div>
                    </div>
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-extrabold text-brand-solar">98.4%</span>
                    <div className="text-[10px] text-emerald-400">كفاءة تحويل عظمى</div>
                  </div>
                </div>

                {/* Security Surveillance item */}
                <div className="flex items-center justify-between rounded-2xl border border-brand-cyan/20 bg-brand-navy-950/80 p-3.5 transition-all hover:border-brand-cyan/40">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">المراقبة والحماية الأمنية</div>
                      <div className="text-[11px] text-slate-400">Hikvision & Dahua 4K AI Stream</div>
                    </div>
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-extrabold text-brand-cyan">24/7 Color</span>
                    <div className="text-[10px] text-cyan-400">رؤية ليلية ملونة</div>
                  </div>
                </div>

                {/* Network & Infrastructure item */}
                <div className="flex items-center justify-between rounded-2xl border border-blue-500/20 bg-brand-navy-950/80 p-3.5 transition-all hover:border-blue-500/40">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">الشبكات ومحطات العمل</div>
                      <div className="text-[11px] text-slate-400">Cat6A Fiber • Enterprise Workstations</div>
                    </div>
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-extrabold text-blue-400">10 Gbps</span>
                    <div className="text-[10px] text-slate-400">سرعة فائقة وثبات</div>
                  </div>
                </div>

              </div>

              {/* Official location footer pill */}
              <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-900/80 p-3 border border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-solar" />
                  <span>اليمن - الحديدة - شارع الميناء</span>
                </div>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-[11px] font-bold text-brand-cyan hover:underline"
                >
                  عرض الخريطة ←
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
