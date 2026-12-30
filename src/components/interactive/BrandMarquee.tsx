import React from 'react';
import { BRANDS_LIST } from '../../data/companyData';
import { CheckCircle2 } from 'lucide-react';

export const BrandMarquee: React.FC = () => {
  // Duplicate list to create a seamless infinite loop
  const doubleList = [...BRANDS_LIST, ...BRANDS_LIST];

  return (
    <div className="relative w-full overflow-hidden py-10">
      {/* Subtle fade masks on left and right for seamless look */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-brand-navy-950 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-brand-navy-950 to-transparent" />

      <div className="mb-4 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-400">
          <CheckCircle2 className="h-3.5 w-3.5 text-brand-solar" />
          وكالات وتوريدات مباشرة من نخبة الماركات العالمية المعتمدة
        </span>
      </div>

      <div className="flex w-max animate-marquee space-x-6 space-x-reverse hover:[animation-play-state:paused]">
        {doubleList.map((brand, idx) => (
          <div
            key={`${brand.name}-${idx}`}
            className="group flex items-center gap-3.5 rounded-2xl border border-slate-800/80 bg-brand-navy-900/60 px-6 py-3.5 backdrop-blur-md transition-all duration-300 hover:border-brand-solar/40 hover:bg-brand-navy-850 hover:shadow-lg hover:shadow-brand-solar/5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-lg font-black text-white group-hover:text-brand-solar transition-colors">
              {brand.name.charAt(0)}
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white tracking-wide group-hover:text-brand-cyan transition-colors">
                  {brand.name}
                </span>
                <span className="rounded bg-brand-solar/10 px-1.5 py-0.5 text-[10px] font-medium text-brand-solar border border-brand-solar/20">
                  {brand.badge}
                </span>
              </div>
              <div className="text-xs text-slate-400">{brand.category}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
