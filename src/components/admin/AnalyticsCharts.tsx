import React from 'react';
import { Sun, Shield, Network, Monitor, MoreHorizontal } from 'lucide-react';

interface AnalyticsChartsProps {
  categoryCounts: Record<string, number>;
  totalQuotes: number;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ categoryCounts, totalQuotes }) => {
  const categories = [
    { name: 'طاقة شمسية', count: categoryCounts['طاقة شمسية'] || 0, color: '#ff7a00', icon: Sun },
    { name: 'كاميرات ومراقبة', count: categoryCounts['كاميرات ومراقبة'] || 0, color: '#00f0ff', icon: Shield },
    { name: 'شبكات وألياف', count: categoryCounts['شبكات'] || 0, color: '#3b82f6', icon: Network },
    { name: 'أجهزة كمبيوتر', count: categoryCounts['أجهزة كمبيوتر'] || 0, color: '#a855f7', icon: Monitor },
    { name: 'أخرى واستشارات', count: categoryCounts['أخرى'] || 0, color: '#10b981', icon: MoreHorizontal },
  ];

  const maxCount = Math.max(...categories.map((c) => c.count), 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* 1. Bar Breakdown Chart */}
      <div className="lg:col-span-8 rounded-3xl border border-slate-800 bg-brand-navy-900/80 p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
          <div>
            <h3 className="text-base font-bold text-white">توزيع طلبات عروض الأسعار حسب القطاع</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              مؤشر إحصائي يوضح أكثر المنظومات طلباً من قبل المنشآت والعملاء
            </p>
          </div>
          <span className="rounded-full bg-brand-solar/10 border border-brand-solar/20 px-3 py-1 text-xs font-bold text-brand-solar">
            {totalQuotes} إجمالي الطلبات
          </span>
        </div>

        {/* Custom High-Tech Bar Chart */}
        <div className="space-y-4">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            const percentage = totalQuotes > 0 ? Math.round((cat.count / totalQuotes) * 100) : 0;
            const barWidth = Math.max((cat.count / maxCount) * 100, 4);

            return (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div
                      className="flex h-6 w-6 items-center justify-center rounded-lg"
                      style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="font-semibold text-slate-200">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-white">{cat.count} طلب</span>
                    <span className="text-slate-400 font-mono text-[11px] w-10 text-left">
                      {percentage}%
                    </span>
                  </div>
                </div>

                {/* Progress bar track */}
                <div className="h-3 w-full rounded-full bg-slate-950/80 p-0.5 border border-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${barWidth}%`,
                      backgroundColor: cat.color,
                      boxShadow: `0 0 10px ${cat.color}50`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Operational Health & SLAs */}
      <div className="lg:col-span-4 rounded-3xl border border-slate-800 bg-brand-navy-900/80 p-6 backdrop-blur-xl flex flex-col justify-between">
        <div>
          <div className="border-b border-slate-800/80 pb-4 mb-5">
            <h3 className="text-base font-bold text-white">كفاءة الاستجابة الهندسية</h3>
            <p className="text-xs text-slate-400 mt-0.5">معدلات الاستجابة والتنفيذ في الميدان</p>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-brand-navy-950/80 p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>متوسط زمن الرد على التسعيرة</span>
                <span className="text-emerald-400 font-bold">&lt; 45 دقيقة</span>
              </div>
              <div className="text-sm font-bold text-white">ممتاز (ضمن نطاق الـ SLA)</div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-brand-navy-950/80 p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>معدل تحويل الطلبات لمشاريع</span>
                <span className="text-brand-cyan font-bold">78.5%</span>
              </div>
              <div className="text-sm font-bold text-white">نمو مرتفع في قطاع الطاقة</div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-brand-navy-950/80 p-4">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>جاهزية المستودع للعتاد الأصلي</span>
                <span className="text-brand-solar font-bold">96%</span>
              </div>
              <div className="text-sm font-bold text-white">توفر فوري للألواح والإنفرترات</div>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-brand-solar/10 border border-brand-solar/20 p-3 text-center">
          <span className="text-xs text-brand-solar font-semibold">
            ⚡ كافة البيانات مشفرة ومحفوظة بأعلى درجات الأمان
          </span>
        </div>
      </div>
    </div>
  );
};
