import React, { useState, useEffect } from 'react';
import { AnalyticsCharts } from './AnalyticsCharts';
import { 
  FileText, 
  Package, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  ArrowLeft, 
  MessageSquare, 
  TrendingUp, 
  Layers,
  Sparkles
} from 'lucide-react';

interface DashboardViewProps {
  onNavigateTab: (tab: 'products' | 'quotes' | 'settings') => void;
  onOpenNewProduct: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigateTab,
  onOpenNewProduct,
}) => {
  const [stats,setStats]=useState<any>(null);
  const [isLoading,setIsLoading]=useState(true);
  useEffect(()=>{
    fetch('/api/dashboard/stats').then(r=>r.ok?r.json():null).then(setStats).catch(()=>setStats(null)).finally(()=>setIsLoading(false));
  },[]);
  if(!stats)return <p>{isLoading?'جارٍ تحميل الإحصائيات…':'تعذر تحميل الإحصائيات. حدّث الصفحة.'}</p>;
  const kpis = [
    {
      title: 'إجمالي طلبات التسعير',
      value: stats.metrics?.totalQuotes || 0,
      desc: 'كافة الاستشارات والطلبات الواردة',
      icon: FileText,
      color: 'text-brand-solar',
      bg: 'bg-brand-solar/15',
      border: 'border-brand-solar/30',
      badge: '+18% هذا الشهر',
    },
    {
      title: 'طلبات جديدة بحاجة للرد',
      value: stats.metrics?.newQuotes || 0,
      desc: 'عملاء في انتظار المتابعة الهندسية',
      icon: AlertCircle,
      color: 'text-amber-400',
      bg: 'bg-amber-500/15',
      border: 'border-amber-500/30',
      badge: 'أولوية قصوى',
    },
    {
      title: 'إجمالي المنتجات والعتاد',
      value: stats.metrics?.totalProducts || 0,
      desc: 'المنتجات المسجلة في قاعدة البيانات',
      icon: Package,
      color: 'text-brand-cyan',
      bg: 'bg-brand-cyan/15',
      border: 'border-brand-cyan/30',
      badge: '9 أصناف معتمدة',
    },
    {
      title: 'العتاد المتوفر بالمستودع',
      value: stats.metrics?.inStockProducts || 0,
      desc: 'جاهزية التوريد والتركيب الفوري',
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/15',
      border: 'border-emerald-500/30',
      badge: '100% جاهزية',
    },
  ];

  return (
    <div className="space-y-8 text-right">
      {/* Top Welcome & Quick Actions Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-3xl border border-slate-800 bg-brand-navy-900/60 p-6 backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-solar/30 bg-brand-solar/10 px-3 py-1 text-xs font-bold text-brand-solar mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            مركز إدارة العمليات والمشاريع
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            مرحباً بك في لوحة تحكم سكاي بيتا بايت
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            إليك نظرة شاملة على نشاط المنصة، طلبات المنظومات الجديدة، وحالة مستودع العتاد التقني
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={onOpenNewProduct}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-solar-600 to-brand-solar px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-brand-solar/20 hover:brightness-110 transition-all"
          >
            <Plus className="h-4 w-4" />
            <span>إضافة منتج جديد</span>
          </button>

          <button
            onClick={() => onNavigateTab('quotes')}
            className="flex items-center gap-2 rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-2.5 text-xs font-bold text-slate-300 hover:text-white hover:border-slate-700 transition-all"
          >
            <FileText className="h-4 w-4 text-brand-cyan" />
            <span>استعراض الطلبات ({stats.metrics?.newQuotes || 0})</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className={`rounded-3xl border ${kpi.border} bg-brand-navy-900/80 p-6 backdrop-blur-xl shadow-xl transition-all hover:scale-[1.02]`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${kpi.bg} ${kpi.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-[11px] font-bold text-slate-400 bg-brand-navy-950 px-2.5 py-1 rounded-full border border-slate-800">
                  {kpi.badge}
                </span>
              </div>

              <div className="text-3xl font-black text-white">{kpi.value}</div>
              <div className="text-sm font-bold text-slate-200 mt-1">{kpi.title}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{kpi.desc}</div>
            </div>
          );
        })}
      </div>

      {/* Interactive Charts Module */}
      <AnalyticsCharts
        categoryCounts={stats.categoryCounts || {}}
        totalQuotes={stats.metrics?.totalQuotes || 0}
      />

      {/* Recent Quotes Quick Table */}
      <div className="rounded-3xl border border-slate-800 bg-brand-navy-900/80 p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
          <div>
            <h3 className="text-base font-bold text-white">أحدث طلبات عروض الأسعار الواردة</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              متابعة فورية للطلبات المرسلة من حاسبة الأحمال ونماذج الموقع
            </p>
          </div>

          <button
            onClick={() => onNavigateTab('quotes')}
            className="flex items-center gap-1.5 text-xs font-bold text-brand-solar hover:underline"
          >
            <span>عرض كافة الطلبات</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-3 font-bold pr-2">العميل / المنشأة</th>
                <th className="pb-3 font-bold">رقم الهاتف</th>
                <th className="pb-3 font-bold">المنظومة المطلوبة</th>
                <th className="pb-3 font-bold">الميزانية المقدرة</th>
                <th className="pb-3 font-bold">الحالة</th>
                <th className="pb-3 font-bold pl-2 text-left">إجراء سريع</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {stats.recentQuotes && stats.recentQuotes.length > 0 ? (
                stats.recentQuotes.map((q: any) => (
                  <tr key={q.id} className="hover:bg-brand-navy-950/40 transition-colors">
                    <td className="py-3.5 pr-2 font-bold text-white">{q.client_name}</td>
                    <td className="py-3.5 font-mono text-slate-300" dir="ltr">
                      {q.phone}
                    </td>
                    <td className="py-3.5 text-slate-300">{q.project_type}</td>
                    <td className="py-3.5 text-slate-400">{q.budget || 'غير محدد'}</td>
                    <td className="py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          q.status === 'جديد'
                            ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                            : q.status === 'قيد التنفيذ'
                            ? 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30'
                            : q.status === 'مكتمل'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {q.status}
                      </span>
                    </td>
                    <td className="py-3.5 pl-2 text-left">
                      <a
                        href={`https://wa.me/967${q.phone.replace(/^0+/, '')}?text=${encodeURIComponent(
                          `مرحباً ${q.client_name}، نتواصل معكم من شركة سكاي بيتا بايت بخصوص طلبكم لمنظومة (${q.project_type}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/20 border border-emerald-500/40 px-3 py-1 text-[11px] font-bold text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all"
                      >
                        <MessageSquare className="h-3 w-3" />
                        <span>محادثة واتساب</span>
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    لا توجد طلبات عروض أسعار مسجلة حتى الآن
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
