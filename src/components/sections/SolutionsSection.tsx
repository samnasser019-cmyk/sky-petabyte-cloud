import React, { useState } from 'react';
import { 
  Sun, 
  ShieldCheck, 
  Network, 
  Monitor, 
  Wrench, 
  Layers, 
  ArrowLeft, 
  CheckCircle2, 
  Building2, 
  MapPin, 
  TrendingUp,
  Cpu,
  Zap,
  Sparkles
} from 'lucide-react';
import { SERVICES_DATA, CASE_STUDIES, ServiceItem } from '../../data/companyData';

interface SolutionsSectionProps {
  onQuoteRequest: (serviceTitle?: string) => void;
  selectedServiceItem?: ServiceItem | null;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ 
  onQuoteRequest,
  selectedServiceItem 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(()=>['solar','security','network'][Number(location.hash.split('-')[1])]||'all');
  const [activeCaseStudyIndex, setActiveCaseStudyIndex] = useState<number>(0);

  const categories = [
    { id: 'all', label: 'كافة الحلول الهندسية' },
    { id: 'solar', label: 'الطاقة الشمسية والبطاريات' },
    { id: 'security', label: 'المراقبة والأمن الذكي' },
    { id: 'network', label: 'الشبكات ومراكز البيانات' },
    { id: 'hardware', label: 'محطات العمل والكمبيوتر' },
  ];

  const filteredServices = SERVICES_DATA.filter(item => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'solar') return item.id === 'solar-energy';
    if (selectedCategory === 'security') return item.id === 'security-systems';
    if (selectedCategory === 'network') return item.id === 'networking-infrastructure';
    if (selectedCategory === 'hardware') return item.id === 'computers-hardware' || item.id === 'printers-supplies';
    return true;
  });

  const activeCase = CASE_STUDIES[activeCaseStudyIndex];

  return (
    <section id="solutions" className="relative py-24 bg-brand-navy-950/60 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-1.5 text-xs font-bold text-brand-cyan mb-3">
            <Cpu className="h-3.5 w-3.5" />
            مركز التميز الهندسي والحلول المتقدمة
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            حلول معمارية وهندسية متكاملة
          </h2>
          <p className="mt-4 text-base text-slate-400">
            نجمع بين أفضل عتاد تقني عالمي والخبرة الهندسية الميدانية لتنفيذ مشروعات تدوم طويلاً وتمنح منشأتك الأمان والاستمرارية.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-brand-solar-600 to-brand-solar text-white shadow-lg'
                    : 'bg-brand-navy-900 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Services Breakdown */}
        <div className="space-y-8">
          {filteredServices.map((service) => {
            const isSolar = service.highlightColor === 'solar';
            const isCyan = service.highlightColor === 'cyan';

            return (
              <div
                key={service.id}
                className="rounded-3xl border border-slate-800 bg-brand-navy-900/60 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-slate-700"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Service info */}
                  <div className="lg:col-span-7 space-y-4 text-right">
                    <div className="flex items-center gap-3">
                      <span className={`rounded-xl p-2.5 border ${
                        isSolar
                          ? 'border-brand-solar/40 bg-brand-solar/15 text-brand-solar'
                          : isCyan
                          ? 'border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan'
                          : 'border-blue-500/40 bg-blue-500/15 text-blue-400'
                      }`}>
                        {isSolar ? <Sun className="h-6 w-6" /> : isCyan ? <ShieldCheck className="h-6 w-6" /> : <Network className="h-6 w-6" />}
                      </span>
                      <div>
                        <span className="text-xs font-bold text-slate-400">{service.category}</span>
                        <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-300">
                      {service.fullDesc}
                    </p>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {service.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className={`h-4 w-4 shrink-0 ${isSolar ? 'text-brand-solar' : isCyan ? 'text-brand-cyan' : 'text-blue-400'}`} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <div className="pt-4 flex flex-wrap gap-3">
                      <button
                        onClick={() => onQuoteRequest(service.title)}
                        className="inline-flex items-center gap-2 rounded-xl bg-brand-solar px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-brand-solar-600 transition-all"
                      >
                        <span>طلب تسعيرة وتوريد لهذا القطاع</span>
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Architecture & Specs Box */}
                  <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-brand-navy-950/80 p-5">
                    <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        المعايير والمواصفات التشغيلية
                      </span>
                      <span className="rounded bg-brand-navy-900 px-2 py-0.5 text-[10px] font-mono text-brand-cyan border border-brand-cyan/30">
                        ENTERPRISE SLA
                      </span>
                    </div>

                    <div className="space-y-3">
                      {service.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-center justify-between rounded-xl bg-brand-navy-900/40 p-3 border border-slate-800/60">
                          <span className="text-xs text-slate-400">{spec.label}</span>
                          <span className="text-xs font-bold text-white">{spec.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Interactive diagram indicator */}
                    <div className="mt-4 rounded-xl border border-dashed border-slate-800 p-3 text-center">
                      <div className="text-[11px] text-slate-400">
                        ⚡ فحص ومعاينة موقعية مجانية للمشاريع داخل مدينة الحديدة وضواحيها
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Case Studies / Real Projects Section */}
        <div className="mt-24 rounded-3xl border border-slate-800 bg-gradient-to-b from-brand-navy-900 to-brand-navy-950 p-8 sm:p-12">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-solar uppercase tracking-wider mb-2">
                <Sparkles className="h-3.5 w-3.5" />
                سجل الإنجاز والتميز الميداني
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                نماذج من مشاريعنا الهندسية المنفذة
              </h3>
            </div>

            {/* Case Studies switcher */}
            <div className="flex gap-2">
              {CASE_STUDIES.map((cs, idx) => (
                <button
                  key={cs.id}
                  onClick={() => setActiveCaseStudyIndex(idx)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                    activeCaseStudyIndex === idx
                      ? 'bg-brand-solar text-white shadow-lg'
                      : 'bg-brand-navy-950 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  مشروع {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Active Case Study Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-slate-800/80 bg-brand-navy-950/70 p-6 sm:p-8">
            <div className="lg:col-span-7 space-y-4 text-right">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-solar/15 px-3 py-1 text-xs font-bold text-brand-solar border border-brand-solar/30">
                  {activeCase.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Building2 className="h-3.5 w-3.5 text-slate-500" />
                  {activeCase.clientType}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" />
                  {activeCase.location}
                </span>
              </div>

              <h4 className="text-xl sm:text-2xl font-black text-white">
                {activeCase.title}
              </h4>

              <p className="text-sm leading-relaxed text-slate-300">
                {activeCase.summary}
              </p>

              <div className="space-y-2 pt-2">
                {activeCase.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              {activeCase.metrics.map((m, mIdx) => (
                <div key={mIdx} className="rounded-xl border border-slate-800 bg-brand-navy-900/60 p-4 text-right">
                  <div className="text-xs text-slate-400">{m.label}</div>
                  <div className="text-lg font-black text-brand-cyan mt-1">{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

