import React from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ExternalLink, 
  CheckCircle2, 
  Target, 
  Compass, 
  ShieldCheck,
  MessageSquare
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 bg-brand-navy-950/80 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-solar/30 bg-brand-solar/10 px-4 py-1.5 text-xs font-bold text-brand-solar mb-3">
            <Building2 className="h-3.5 w-3.5" />
            الهوية المؤسسية والرؤية الهندسية
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            عن شركة سكاي بيتا بايت
          </h2>
          <p className="mt-4 text-base text-slate-400">
            كيان هندسي وتقني رائد في محافظة الحديدة واليمن، يجمع بين الابتكار، الخبرة الميدانية، والالتزام بأعلى معايير الجودة العالمية.
          </p>
        </div>

        {/* Story & Vision Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: About Text & Pillars */}
          <div className="lg:col-span-6 space-y-6 text-right">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                هندسة رقمية وحلول طاقة مستدامة للأعمال
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                تأسست <strong>سكاي بيتا بايت (Sky Petabyte)</strong> لتكون الشريك التقني والهندسي الموثوق للمنشآت التجارية، السكنية، والمؤسسات الحكومية والخاصة. نحن لا نكتفي ببيع العتاد، بل نبتكر حلولاً متكاملة تشمل دراسات الأحمال، التخطيط الشبكي، الحماية الأمنية، وأنظمة الطاقة النظيفة التي تضمن استمرارية الأعمال بأقل تكلفة تشغيلية.
              </p>
            </div>

            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-slate-800 bg-brand-navy-900/60 p-5">
                <div className="flex items-center gap-2.5 mb-2 text-brand-solar font-bold text-sm">
                  <Target className="h-4 w-4" />
                  <span>رسالتنا الهندسية</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-400">
                  تقديم حلول تقنية ومستدامة بأعلى مواصفات الجودة والضمان، مع توفير دعم فني هندسي مستمر يفوق توقعات العملاء.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-brand-navy-900/60 p-5">
                <div className="flex items-center gap-2.5 mb-2 text-brand-cyan font-bold text-sm">
                  <Compass className="h-4 w-4" />
                  <span>رؤيتنا المستقبلية</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-400">
                  أن نكون الوجهة الأولى والمفضلة في اليمن في هندسة وتوريد أنظمة الطاقة المتجددة، تكنولوجيا المعلومات، وحلول الأمن الذكي.
                </p>
              </div>
            </div>

            {/* Core Values checklist */}
            <div className="space-y-2.5 pt-2">
              {[
                'الالتزام الصارم بتوريد المنتجات الأصلية 100% المعتمدة من المصنعين.',
                'حسابات أحمال دقيقة علمياً تتناسب مع المناخ الساحلي وظروف العمل الشاقة.',
                'ضمان رسمي واستجابة فورية لأي طلبات صيانة أو استشارات طارئة.'
              ].map((val, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual Showcase with Official Company Banner */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-brand-navy-900/90 shadow-2xl group">
              <img
                src="/assets/company-overview.png"
                alt="نظرة عن شركة سكاي بيتا بايت"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="p-4 bg-brand-navy-950/90 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">
                  بروشور الشركة الرسمي المعتمد
                </span>
                <span className="rounded bg-brand-solar/20 px-2.5 py-0.5 text-[10px] font-bold text-brand-solar">
                  وثيقة رسمية
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Location & Contact Interactive Module */}
        <div className="mt-20 rounded-3xl border border-slate-800 bg-gradient-to-b from-brand-navy-900 to-brand-navy-950 p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Contact details */}
            <div className="lg:col-span-5 space-y-5 text-right">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-solar">
                <MapPin className="h-4 w-4" />
                المقر الرئيسي وقنوات التواصل
              </div>

              <h4 className="text-2xl font-black text-white">
                تفضل بزيارة مركزنا التقني بالحديدة
              </h4>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3 rounded-2xl bg-brand-navy-950/80 p-4 border border-slate-800">
                  <MapPin className="h-5 w-5 shrink-0 text-brand-solar mt-0.5" />
                  <div>
                    <div className="font-bold text-white">العنوان بالتفصيل:</div>
                    <div className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {COMPANY_INFO.location.fullAddress}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-brand-navy-950/80 p-4 border border-slate-800">
                  <Clock className="h-5 w-5 shrink-0 text-brand-cyan mt-0.5" />
                  <div>
                    <div className="font-bold text-white">ساعات العمل والاستقبال:</div>
                    <div className="text-xs text-slate-400 mt-1">
                      {COMPANY_INFO.workingHours}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-brand-navy-950/80 p-4 border border-slate-800">
                  <Mail className="h-5 w-5 shrink-0 text-blue-400 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">المراسلات الرسمية:</div>
                    <div className="text-xs text-slate-400 mt-1">
                      {COMPANY_INFO.email}
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Call & WhatsApp Buttons */}
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={COMPANY_INFO.phones[0].whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white shadow-lg hover:bg-emerald-500 transition-all"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>تواصل واتساب ({COMPANY_INFO.phones[0].formatted})</span>
                </a>

                <a
                  href={`tel:${COMPANY_INFO.phones[1].number}`}
                  className="flex items-center gap-2 rounded-xl border border-slate-700 bg-brand-navy-950 px-4 py-3 text-xs font-bold text-slate-200 hover:text-white hover:border-slate-600 transition-all"
                >
                  <Phone className="h-4 w-4 text-brand-solar" />
                  <span>اتصال: {COMPANY_INFO.phones[1].formatted}</span>
                </a>
              </div>
            </div>

            {/* Interactive Map Visual */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-brand-navy-950 p-6 text-center">
                {/* Visual stylized radar / location badge */}
                <div className="relative mx-auto my-6 flex h-48 w-full max-w-md items-center justify-center rounded-2xl border border-brand-solar/30 bg-brand-navy-900/80 p-4 tech-grid-bg">
                  <div className="relative flex flex-col items-center">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-brand-solar/20 text-brand-solar border border-brand-solar/50 shadow-2xl">
                      <MapPin className="h-8 w-8 animate-bounce" />
                    </div>
                    <div className="mt-3 text-sm font-black text-white">
                      مقر سكاي بيتا بايت - الحديدة
                    </div>
                    <div className="text-xs text-brand-solar font-semibold">
                      شارع الميناء - جوار آرت للأثاث والمفروشات
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href="https://maps.google.com/?q=Hodeidah+Al+Minaa+Street"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-solar px-6 py-2.5 text-xs font-bold text-white hover:bg-brand-solar-600 transition-all shadow-md"
                  >
                    <span>فتح في خرائط Google للوصول للمحل</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
