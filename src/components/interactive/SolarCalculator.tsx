import React, { useState } from 'react';
import { 
  Sun, 
  Shield, 
  BatteryCharging, 
  Zap, 
  Cpu, 
  FileText, 
  CheckCircle2, 
  Send,
  HelpCircle,
  Sparkles,
  Server
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

interface SolarCalculatorProps {
  onQuoteRequest?: (data: {
    systemType: string;
    inverterKva: number;
    batteryKwh: number;
    panelsCount: number;
    dailyKwh: number;
  }) => void;
}

export const SolarCalculator: React.FC<SolarCalculatorProps> = ({ onQuoteRequest }) => {
  const [activeTab, setActiveTab] = useState<'solar' | 'cctv'>('solar');

  // Solar state
  const [facilityType, setFacilityType] = useState<'residential' | 'commercial' | 'enterprise'>('commercial');
  const [airConditioners, setAirConditioners] = useState<number>(2);
  const [refrigerators, setRefrigerators] = useState<number>(1);
  const [computers, setComputers] = useState<number>(4);
  const [cctvCameras, setCctvCameras] = useState<number>(8);
  const [nightHours, setNightHours] = useState<number>(8);

  // CCTV state
  const [indoorCams, setIndoorCams] = useState<number>(6);
  const [outdoorCams, setOutdoorCams] = useState<number>(4);
  const [resolution, setResolution] = useState<'1080p' | '4k'>('4k');
  const [retentionDays, setRetentionDays] = useState<number>(30);

  // Solar Calculations
  // Estimated power ratings (Watts)
  const acWatts = airConditioners * 1200; // Efficient Inverter AC avg running
  const fridgeWatts = refrigerators * 250;
  const pcWatts = computers * 150;
  const cctvWatts = cctvCameras * 15;
  const baseLightsWatts = facilityType === 'residential' ? 250 : facilityType === 'commercial' ? 500 : 1200;

  const totalRunningWatts = acWatts + fridgeWatts + pcWatts + cctvWatts + baseLightsWatts;
  
  // Daily total kWh (assuming active daytime 8h + nighttime backup)
  const dayKwh = (totalRunningWatts * 8) / 1000;
  // Night loads typically prioritize essentials (1 AC or none + fridge + PCs + cctv + lights)
  const nightLoadWatts = (airConditioners > 0 ? 900 : 0) + fridgeWatts + (computers * 80) + cctvWatts + 150;
  const nightKwh = (nightLoadWatts * nightHours) / 1000;
  const totalDailyKwh = Math.round((dayKwh + nightKwh) * 10) / 10;

  // Inverter Sizing with 1.35x surge headroom
  const minInverterVa = totalRunningWatts * 1.35;
  let recommendedInverterKva = 3.5;
  if (minInverterVa > 12000) recommendedInverterKva = 20;
  else if (minInverterVa > 8000) recommendedInverterKva = 12;
  else if (minInverterVa > 5000) recommendedInverterKva = 8;
  else if (minInverterVa > 3000) recommendedInverterKva = 5.5;

  // Battery Sizing (LiFePO4 with 85% DoD)
  const recommendedBatteryKwh = Math.max(5, Math.ceil((nightKwh / 0.85) * 10) / 10);

  // Solar Panels (assuming 580W panels and 5.2 peak sun hours in Hodeidah)
  const solarGenNeeded = totalDailyKwh * 1.25; // with loss margin
  const panelWattage = 580;
  const panelsCount = Math.max(4, Math.ceil((solarGenNeeded * 1000) / (panelWattage * 5.2)));

  // CCTV Calculations
  const totalCamsCount = indoorCams + outdoorCams;
  const bitRateMbps = resolution === '4k' ? 6 : 3; // H.265+ compression
  // Storage: (Cameras * Bitrate Mbps * 3600 * 24 * Days) / (8 * 1000 * 1000) in TB
  const estimatedStorageTb = Math.max(
    1,
    Math.ceil((totalCamsCount * bitRateMbps * 86400 * retentionDays) / (8 * 1000 * 1000))
  );
  let nvrChannels = 4;
  if (totalCamsCount > 32) nvrChannels = 64;
  else if (totalCamsCount > 16) nvrChannels = 32;
  else if (totalCamsCount > 8) nvrChannels = 16;
  else if (totalCamsCount > 4) nvrChannels = 8;

  // Generate WhatsApp inquiry text
  const sendSolarWhatsapp = () => {
    const text = `السلام عليكم شركة سكاي بيتا بايت،
أرغب في الحصول على عرض سعر لمنظومة طاقة شمسية استناداً إلى حاسبة الموقع:
- نوع المنشأة: ${facilityType === 'residential' ? 'سكني' : facilityType === 'commercial' ? 'تجاري' : 'مؤسسي'}
- سعة الإنفرتر المقترحة: ${recommendedInverterKva} kVA
- سعة بنك بطاريات الليثيوم: ${recommendedBatteryKwh} kWh
- عدد الألواح المقترح: ${panelsCount} لوح (580W)
- الاستهلاك التقديري: ${totalDailyKwh} kWh/يومياً
يرجى تزويدي بأفضل الماركات والأسعار المتاحة لديكم.`;
    window.open(`https://wa.me/967782888814?text=${encodeURIComponent(text)}`, '_blank');
  };

  const sendCctvWhatsapp = () => {
    const text = `السلام عليكم شركة سكاي بيتا بايت،
أرغب في استشارة وعرض سعر لنظام مراقبة أمنية:
- عدد الكاميرات: ${totalCamsCount} (داخلي: ${indoorCams}، خارجي: ${outdoorCams})
- الدقة المطلوبة: ${resolution === '4k' ? '4K Ultra HD' : '1080p Full HD'}
- سعة التسجيل المطلوبة: ${retentionDays} يوماً (سعة تخزين تقديرية: ${estimatedStorageTb} TB)
- جهاز NVR الموصى به: ${nvrChannels} قنوات
يرجى إفادتي بالعرض الفني والمالي.`;
    window.open(`https://wa.me/967782888814?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="relative rounded-3xl border border-slate-800 bg-brand-navy-900/90 p-6 md:p-10 shadow-2xl backdrop-blur-xl">
      {/* Glow effects */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-solar/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-brand-cyan/15 blur-3xl" />

      {/* Header */}
      <div className="relative mb-8 flex flex-col items-center justify-between gap-4 border-b border-slate-800/80 pb-6 md:flex-row">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-brand-solar/30 bg-brand-solar/10 px-3 py-1 text-xs font-semibold text-brand-solar">
            <Sparkles className="h-3.5 w-3.5" />
            أداة هندسية تفاعلية ذكية
          </div>
          <h3 className="text-2xl font-bold text-white md:text-3xl">
            حاسبة الأحمال والمنظومات التقديرية
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            حدد متطلبات منشأتك واحصل فوراً على المقاسات الهندسية الدقيقة للإنفرتر والبطاريات أو منظومة الكاميرات
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex rounded-xl bg-brand-navy-950 p-1.5 border border-slate-800">
          <button
            onClick={() => setActiveTab('solar')}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
              activeTab === 'solar'
                ? 'bg-gradient-to-r from-brand-solar-600 to-brand-solar text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sun className="h-4 w-4" />
            منظومات الطاقة الشمسية
          </button>
          <button
            onClick={() => setActiveTab('cctv')}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
              activeTab === 'cctv'
                ? 'bg-gradient-to-r from-cyan-600 to-brand-cyan text-brand-navy-950 font-bold shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shield className="h-4 w-4" />
            أنظمة المراقبة الذكية
          </button>
        </div>
      </div>

      {activeTab === 'solar' ? (
        /* SOLAR CALCULATOR */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls column */}
          <div className="space-y-6 lg:col-span-7">
            {/* Facility type selector */}
            <div>
              <label className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                1. نوع المنشأة وطبيعة التشغيل
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'residential', label: 'سكني / منزلي', desc: 'أحمال عائلية أساسية' },
                  { id: 'commercial', label: 'تجاري / متجر', desc: 'مكيفات وسيرفرات نهارية' },
                  { id: 'enterprise', label: 'مؤسسي / صناعي', desc: 'أحمال متواصلة 24/7' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setFacilityType(type.id as any)}
                    className={`rounded-xl border p-3 text-right transition-all ${
                      facilityType === type.id
                        ? 'border-brand-solar bg-brand-solar/10 text-white shadow-md'
                        : 'border-slate-800 bg-brand-navy-950/60 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-semibold text-sm">{type.label}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-5 rounded-2xl border border-slate-800/80 bg-brand-navy-950/40 p-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                2. تحديد كمية الأجهزة الكهربائية الرئيسية
              </label>

              {/* Air Conditioners */}
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-slate-300">
                    <Zap className="h-4 w-4 text-brand-solar" />
                    مكيفات هواء (Inverter AC):
                  </span>
                  <span className="font-bold text-brand-solar bg-brand-solar/10 px-2.5 py-0.5 rounded-full border border-brand-solar/20">
                    {airConditioners} مكيف
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="8"
                  value={airConditioners}
                  onChange={(e) => setAirConditioners(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-brand-solar"
                />
              </div>

              {/* Refrigerators */}
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-slate-300">
                    <Cpu className="h-4 w-4 text-brand-cyan" />
                    ثلاجات ومجمدات تبريد:
                  </span>
                  <span className="font-bold text-brand-cyan bg-brand-cyan/10 px-2.5 py-0.5 rounded-full border border-brand-cyan/20">
                    {refrigerators} ثلاجة
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  value={refrigerators}
                  onChange={(e) => setRefrigerators(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-brand-cyan"
                />
              </div>

              {/* Computers */}
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-slate-300">
                    <Server className="h-4 w-4 text-blue-400" />
                    أجهزة كمبيوتر وخوادم:
                  </span>
                  <span className="font-bold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
                    {computers} أجهزة
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={computers}
                  onChange={(e) => setComputers(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-blue-500"
                />
              </div>

              {/* Night battery backup hours */}
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-slate-300">
                    <BatteryCharging className="h-4 w-4 text-emerald-400" />
                    ساعات التغطية بالبطاريات ليلاً:
                  </span>
                  <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    {nightHours} ساعات تشغيل
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="14"
                  value={nightHours}
                  onChange={(e) => setNightHours(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Results summary card */}
          <div className="flex flex-col justify-between rounded-2xl border border-brand-solar/30 bg-gradient-to-b from-brand-navy-850 to-brand-navy-950 p-6 shadow-xl lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-solar">
                  المواصفات الهندسية الموصى بها
                </span>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                  كفاءة Tier-1
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Inverter */}
                <div className="rounded-xl border border-slate-800 bg-brand-navy-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">سعة محول الطاقة (Inverter)</div>
                  <div className="mt-1 flex items-baseline gap-1 text-2xl font-extrabold text-white">
                    <span>{recommendedInverterKva}</span>
                    <span className="text-xs font-normal text-brand-solar">kVA Hybrid</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">MPPT موجة جيبية نقية</div>
                </div>

                {/* Battery */}
                <div className="rounded-xl border border-slate-800 bg-brand-navy-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">بنك بطاريات الليثيوم</div>
                  <div className="mt-1 flex items-baseline gap-1 text-2xl font-extrabold text-white">
                    <span>{recommendedBatteryKwh}</span>
                    <span className="text-xs font-normal text-emerald-400">kWh</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">LiFePO4 +6000 دورة</div>
                </div>

                {/* Solar Panels */}
                <div className="rounded-xl border border-slate-800 bg-brand-navy-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">الألواح الشمسية (580W)</div>
                  <div className="mt-1 flex items-baseline gap-1 text-2xl font-extrabold text-white">
                    <span>{panelsCount}</span>
                    <span className="text-xs font-normal text-cyan-400">لوح شمسـي</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">مونوكريستالين عالية الكفاءة</div>
                </div>

                {/* Daily Total Demand */}
                <div className="rounded-xl border border-slate-800 bg-brand-navy-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">الاستهلاك اليومي التقديري</div>
                  <div className="mt-1 flex items-baseline gap-1 text-2xl font-extrabold text-white">
                    <span>{totalDailyKwh}</span>
                    <span className="text-xs font-normal text-slate-300">kWh / يوم</span>
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">توفير 85-95% بالوقود</div>
                </div>
              </div>

              {/* Trust note */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-slate-900/60 p-3 text-xs text-slate-400 border border-slate-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-solar mt-0.5" />
                <span>
                  يشمل الحساب هامش أمان بنسبة 30% للأحمال الحثية وارتفاع درجات الحرارة الساحلية في الحديدة.
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 space-y-2.5">
              <button
                onClick={sendSolarWhatsapp}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-emerald-500"
              >
                <Send className="h-4 w-4" />
                إرسال التقرير للمهندس عبر واتساب
              </button>
              {onQuoteRequest && (
                <button
                  onClick={() =>
                    onQuoteRequest({
                      systemType: 'منظومة طاقة شمسية هجينة',
                      inverterKva: recommendedInverterKva,
                      batteryKwh: recommendedBatteryKwh,
                      panelsCount: panelsCount,
                      dailyKwh: totalDailyKwh,
                    })
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-brand-solar/40 bg-brand-solar/10 px-4 py-2.5 text-xs font-bold text-brand-solar transition-all hover:bg-brand-solar/20"
                >
                  <FileText className="h-4 w-4" />
                  تحويل الحساب إلى طلب تسعيرة رسمي
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* CCTV CALCULATOR */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-5 rounded-2xl border border-slate-800/80 bg-brand-navy-950/40 p-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                1. تحديد عدد الكاميرات الداخلية والخارجية
              </label>

              {/* Indoor cams */}
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-slate-300">
                    <Shield className="h-4 w-4 text-brand-cyan" />
                    كاميرات داخلية (مكاتب / صالات):
                  </span>
                  <span className="font-bold text-brand-cyan bg-brand-cyan/10 px-2.5 py-0.5 rounded-full border border-brand-cyan/20">
                    {indoorCams} كاميرات
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="32"
                  value={indoorCams}
                  onChange={(e) => setIndoorCams(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-brand-cyan"
                />
              </div>

              {/* Outdoor cams */}
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-slate-300">
                    <Shield className="h-4 w-4 text-brand-solar" />
                    كاميرات خارجية محيطية (مقاومة للطقس IP67):
                  </span>
                  <span className="font-bold text-brand-solar bg-brand-solar/10 px-2.5 py-0.5 rounded-full border border-brand-solar/20">
                    {outdoorCams} كاميرات
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="32"
                  value={outdoorCams}
                  onChange={(e) => setOutdoorCams(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-brand-solar"
                />
              </div>

              {/* Resolution Selection */}
              <div>
                <label className="mb-2 block text-xs font-medium text-slate-300">
                  دقة التصوير وتقنية الرؤية:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setResolution('1080p')}
                    className={`rounded-xl border p-3 text-right text-xs transition-all ${
                      resolution === '1080p'
                        ? 'border-brand-cyan bg-brand-cyan/10 text-white'
                        : 'border-slate-800 bg-brand-navy-950 text-slate-400'
                    }`}
                  >
                    <div className="font-bold">Full HD (1080p)</div>
                    <div className="text-[10px] text-slate-500">مناسبة للمكاتب والمساحات العادية</div>
                  </button>
                  <button
                    onClick={() => setResolution('4k')}
                    className={`rounded-xl border p-3 text-right text-xs transition-all ${
                      resolution === '4k'
                        ? 'border-brand-cyan bg-brand-cyan/10 text-white shadow-md'
                        : 'border-slate-800 bg-brand-navy-950 text-slate-400'
                    }`}
                  >
                    <div className="font-bold text-brand-cyan">4K Ultra HD + ColorVu</div>
                    <div className="text-[10px] text-slate-500">رؤية ليلية ملونة 24/7 وتعريف وجوه</div>
                  </button>
                </div>
              </div>

              {/* Retention Days */}
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-slate-300">
                    <FileText className="h-4 w-4 text-emerald-400" />
                    مدة الاحتفاظ بالتسجيلات السابقة:
                  </span>
                  <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    {retentionDays} يوماً
                  </span>
                </div>
                <input
                  type="range"
                  min="7"
                  max="90"
                  step="7"
                  value={retentionDays}
                  onChange={(e) => setRetentionDays(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Results summary card */}
          <div className="flex flex-col justify-between rounded-2xl border border-brand-cyan/30 bg-gradient-to-b from-brand-navy-850 to-brand-navy-950 p-6 shadow-xl lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">
                  مواصفات منظومة المراقبة الذكية
                </span>
                <span className="rounded bg-brand-cyan/20 px-2 py-0.5 text-[10px] font-bold text-brand-cyan">
                  Hikvision / Dahua
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-800 bg-brand-navy-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">إجمالي الكاميرات</div>
                  <div className="mt-1 flex items-baseline gap-1 text-2xl font-extrabold text-white">
                    <span>{totalCamsCount}</span>
                    <span className="text-xs font-normal text-brand-cyan">كاميرا</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">IP معزولة ضد الماء والغبار</div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-brand-navy-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">جهاز التسجيل الموصى به</div>
                  <div className="mt-1 flex items-baseline gap-1 text-2xl font-extrabold text-white">
                    <span>{nvrChannels}</span>
                    <span className="text-xs font-normal text-brand-solar">Channels NVR</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">دعم الذكاء الاصطناعي AcuSense</div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-brand-navy-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">سعة التخزين (Surveillance HDD)</div>
                  <div className="mt-1 flex items-baseline gap-1 text-2xl font-extrabold text-white">
                    <span>{estimatedStorageTb}</span>
                    <span className="text-xs font-normal text-emerald-400">TB Purple</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">تخزين آمن لـ {retentionDays} يوماً</div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-brand-navy-950/70 p-3.5">
                  <div className="text-[11px] text-slate-400">سويتش الشبكة الموصى به</div>
                  <div className="mt-1 flex items-baseline gap-1 text-2xl font-extrabold text-white">
                    <span>{Math.ceil(totalCamsCount / 8) * 8}</span>
                    <span className="text-xs font-normal text-blue-400">Port PoE</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">نقل البيانات والطاقة بسلك واحد</div>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-slate-900/60 p-3 text-xs text-slate-400 border border-slate-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-cyan mt-0.5" />
                <span>
                  يشمل النظام تطبيق مراقبة مباشر ومجاني بالكامل لهواتف الإدارة (iOS & Android) مع تنبيهات لحظية.
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 space-y-2.5">
              <button
                onClick={sendCctvWhatsapp}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-emerald-500"
              >
                <Send className="h-4 w-4" />
                إرسال مواصفات المراقبة عبر واتساب
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
