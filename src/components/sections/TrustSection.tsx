import React from 'react';
import { 
  Award, 
  ShieldCheck, 
  Headphones, 
  Truck, 
  CheckCircle2, 
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { TRUST_BADGES } from '../../data/companyData';

export const TrustSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Award className="h-7 w-7 text-amber-400" />;
      case 'ShieldCheck': return <ShieldCheck className="h-7 w-7 text-brand-cyan" />;
      case 'Headphones': return <Headphones className="h-7 w-7 text-blue-400" />;
      case 'Truck': return <Truck className="h-7 w-7 text-brand-solar" />;
      default: return <Sparkles className="h-7 w-7 text-brand-solar" />;
    }
  };

  return (
    <section id="trust" className="relative py-24 bg-brand-navy-950 overflow-hidden">
      {/* Background radial gradient */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full bg-brand-solar/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-400 mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            معايير الموثوقية والحوكمة المؤسسية
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            لماذا يختار كبار العملاء والشركات "سكاي بيتا بايت"؟
          </h2>
          <p className="mt-4 text-base text-slate-400">
            نبني شراكات طويلة الأمد قائمة على الصدق الهندسي، جودة العتاد المعتمد، والتنفيذ الخالي من التنازلات.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge.id}
              className="group relative rounded-3xl border border-slate-800 bg-brand-navy-900/70 p-7 backdrop-blur-xl transition-all duration-300 hover:border-brand-solar/50 hover:bg-brand-navy-850 hover:shadow-2xl hover:shadow-brand-solar/10"
            >
              {/* Top icon and metric */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy-950 border border-slate-800 transition-transform duration-300 group-hover:scale-110">
                  {getIcon(badge.icon)}
                </div>
                <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs font-black text-slate-200 border border-slate-700">
                  {badge.metric}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-brand-solar transition-colors">
                {badge.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-400">
                {badge.description}
              </p>

              {/* Sub-badge validation */}
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>معتمد ومطابق للمواصفات</span>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise SLA banner */}
        <div className="mt-14 rounded-2xl border border-brand-solar/30 bg-gradient-to-r from-brand-solar/10 via-brand-navy-900/80 to-brand-cyan/10 p-6 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-right">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-solar/20 text-brand-solar">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">
                عقود صيانة دورية واتفاقيات مستوى الخدمة (SLA)
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">
                نوفر للمصانع والشركات والجهات الحكومية عقود فحص وصيانة دورية تضمن استمرارية الطاقة والشبكات 24/7.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/967782888814?text=مرحباً، أود الاستفسار عن عقود الصيانة الدورية واتفاقيات مستوى الخدمة SLA"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-brand-navy-950 shadow-md hover:bg-slate-200 transition-all"
          >
            طلب تفاصيل عقود SLA
          </a>
        </div>

      </div>
    </section>
  );
};
