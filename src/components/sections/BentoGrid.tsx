import React from 'react';
import { 
  Sun, 
  ShieldCheck, 
  Network, 
  Monitor, 
  Printer, 
  Wrench, 
  ArrowLeft, 
  Sparkles,
  Zap,
  Check
} from 'lucide-react';
import { SERVICES_DATA, ServiceItem } from '../../data/companyData';

interface BentoGridProps {
  onSelectService: (service: ServiceItem) => void;
  onNavigateRfq: () => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ onSelectService, onNavigateRfq }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'SunMedium': return <Sun className="h-6 w-6" />;
      case 'ShieldCheck': return <ShieldCheck className="h-6 w-6" />;
      case 'Network': return <Network className="h-6 w-6" />;
      case 'Monitor': return <Monitor className="h-6 w-6" />;
      case 'Printer': return <Printer className="h-6 w-6" />;
      case 'Wrench': return <Wrench className="h-6 w-6" />;
      default: return <Sparkles className="h-6 w-6" />;
    }
  };

  return (
    <section id="services-bento" className="relative py-24">
      {/* Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-solar/30 bg-brand-solar/10 px-4 py-1.5 text-xs font-bold text-brand-solar mb-3">
            <Zap className="h-3.5 w-3.5" />
            منظومة الحلول والتخصصات المتكاملة
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            بنية تحتية هندسية وتقنية، مصممة للمستقبل
          </h2>
          <p className="mt-4 text-base text-slate-400">
            تغطي شركة سكاي بيتا بايت كافة متطلبات التحول الرقمي وحلول الطاقة المتجددة والأمن المؤسسي بأحدث المعايير الهندسية.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => {
            const isLarge = index === 0 || index === 1;
            const isSolar = service.highlightColor === 'solar';
            const isCyan = service.highlightColor === 'cyan';

            return (
              <div
                key={service.id}
                className={`group relative flex flex-col justify-between rounded-3xl border p-7 backdrop-blur-xl transition-all duration-300 ${
                  isLarge ? 'lg:col-span-2' : 'lg:col-span-1'
                } ${
                  isSolar 
                    ? 'border-brand-solar/30 bg-gradient-to-br from-brand-navy-900/90 to-brand-navy-950/95 hover:border-brand-solar/70 hover:shadow-2xl hover:shadow-brand-solar/10'
                    : isCyan 
                    ? 'border-brand-cyan/30 bg-gradient-to-br from-brand-navy-900/90 to-brand-navy-950/95 hover:border-brand-cyan/70 hover:shadow-2xl hover:shadow-brand-cyan/10'
                    : 'border-slate-800 bg-brand-navy-900/70 hover:border-slate-700 hover:shadow-xl'
                }`}
              >
                {/* Background glow for cards */}
                <div className={`pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity ${
                  isSolar ? 'bg-brand-solar' : isCyan ? 'bg-brand-cyan' : 'bg-blue-500'
                }`} />

                <div>
                  {/* Top card header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${
                      isSolar
                        ? 'border-brand-solar/40 bg-brand-solar/15 text-brand-solar'
                        : isCyan
                        ? 'border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan'
                        : 'border-blue-500/40 bg-blue-500/15 text-blue-400'
                    }`}>
                      {getIcon(service.icon)}
                    </div>
                    
                    <span className={`rounded-full px-3 py-1 text-xs font-bold border ${
                      isSolar
                        ? 'border-brand-solar/30 bg-brand-solar/10 text-brand-solar'
                        : isCyan
                        ? 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan'
                        : 'border-slate-700 bg-slate-800 text-slate-300'
                    }`}>
                      {service.tag}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <div className="text-xs font-semibold text-slate-400 mb-1">
                    {service.category}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-brand-solar transition-colors mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-slate-300 mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Features list */}
                  <div className="space-y-2 mb-6">
                    {service.features.slice(0, isLarge ? 4 : 3).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className={`h-4 w-4 shrink-0 mt-0.5 ${
                          isSolar ? 'text-brand-solar' : isCyan ? 'text-brand-cyan' : 'text-blue-400'
                        }`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Specs Pill row for large cards */}
                  {isLarge && (
                    <div className="grid grid-cols-3 gap-2 py-3 border-t border-slate-800/80 mb-6">
                      {service.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="rounded-xl bg-brand-navy-950/60 p-2 text-center border border-slate-800">
                          <div className="text-[10px] text-slate-400">{spec.label}</div>
                          <div className="text-xs font-bold text-white mt-0.5">{spec.value}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer card actions */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onSelectService(service)}
                    className="flex items-center gap-1.5 text-xs font-bold text-slate-200 group-hover:text-brand-solar transition-colors"
                  >
                    <span>تفاصيل المواصفات الهندسية</span>
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  </button>

                  <button
                    onClick={onNavigateRfq}
                    className="rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-brand-solar hover:text-white transition-all"
                  >
                    طلب تسعيرة
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
