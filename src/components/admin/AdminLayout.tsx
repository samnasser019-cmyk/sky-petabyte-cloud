import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  Settings, 
  ExternalLink, 
  LogOut, 
  Menu, 
  X, 
  ShieldCheck, 
  Bell,
  User,
  ChevronLeft
} from 'lucide-react';

interface AdminLayoutProps {
  currentTab: 'dashboard' | 'products' | 'quotes' | 'settings';
  onSelectTab: (tab: 'dashboard' | 'products' | 'quotes' | 'settings') => void;
  onGoToPublicSite: () => void;
  children: React.ReactNode;
  newQuotesCount?: number;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onSelectTab,
  onGoToPublicSite,
  children,
  newQuotesCount = 0,
}) => {
  const { user, logout } = useAuth();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const navigation = [
    { id: 'dashboard', name: 'نظرة عامة وإحصائيات', icon: LayoutDashboard },
    { id: 'products', name: 'المنتجات والعتاد', icon: Package },
    { id: 'quotes', name: 'طلبات عروض الأسعار', icon: FileText, badge: newQuotesCount },
    { id: 'settings', name: 'إعدادات الموقع', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-brand-navy-950 text-slate-100 flex selection:bg-brand-solar selection:text-white" dir="rtl">
      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 right-0 z-50 w-72 bg-brand-navy-900 border-l border-slate-800 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isMobileSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          {/* Logo brand box */}
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 border border-brand-solar/40 p-1.5 shadow-lg">
                <img src="/assets/logo.png" alt="سكاي بيتا بايت" className="h-full w-full object-contain" />
              </div>
              <div>
                <h1 className="text-base font-black text-white">سكاي بيتا بايت</h1>
                <span className="text-[11px] font-semibold text-brand-solar">لوحة الإدارة المؤسسية</span>
              </div>
            </div>

            <button
              onClick={() => setIsMobileSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white p-1"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-3 py-2">
              القوائم الرئيسية
            </div>

            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id as any);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-solar-600 to-brand-solar text-white shadow-lg shadow-brand-solar/20'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </div>

                  {item.badge && item.badge > 0 ? (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isActive ? 'bg-white text-brand-solar' : 'bg-brand-solar text-white'
                    }`}>
                      {item.badge}
                    </span>
                  ) : (
                    isActive && <ChevronLeft className="h-3.5 w-3.5 text-white/70" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Profile & Site Actions */}
        <div className="p-4 border-t border-slate-800 space-y-3 bg-brand-navy-950/60">
          {/* Quick link to public platform */}
          <button
            onClick={onGoToPublicSite}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-brand-navy-900 px-3 py-2.5 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-700 transition-all"
          >
            <ExternalLink className="h-3.5 w-3.5 text-brand-cyan" />
            <span>معاينة الموقع العام للزوار</span>
          </button>

          {/* Admin user info */}
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-solar/15 text-brand-solar border border-brand-solar/30">
                <User className="h-4 w-4" />
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-white">{user?.name || 'مدير النظام'}</div>
                <div className="text-[10px] text-slate-400 font-mono">{user?.email || 'admin@skypetabyte.com'}</div>
              </div>
            </div>

            <button
              onClick={logout}
              title="تسجيل الخروج"
              className="p-2 text-slate-400 hover:text-red-400 transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:mr-72 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-brand-navy-950/80 backdrop-blur-xl border-b border-slate-800 px-4 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-800 bg-brand-navy-900 text-slate-300 hover:text-white"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div>
              <h2 className="text-lg font-black text-white">
                {currentTab === 'dashboard' && 'نظرة عامة والتحليلات'}
                {currentTab === 'products' && 'إدارة المنتجات والعتاد'}
                {currentTab === 'quotes' && 'إدارة طلبات عروض الأسعار'}
                {currentTab === 'settings' && 'إعدادات الموقع العام'}
              </h2>
              <span className="text-[11px] text-slate-400 hidden sm:inline">
                منظومة سكاي بيتا بايت الإدارية الموحدة
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>خادم آمن ومشفر</span>
            </div>

            <button
              onClick={() => onSelectTab('quotes')}
              className="relative p-2 rounded-xl border border-slate-800 bg-brand-navy-900 text-slate-300 hover:text-white"
              title="الطلبات الجديدة"
            >
              <Bell className="h-4 w-4" />
              {newQuotesCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-solar text-[10px] font-bold text-white">
                  {newQuotesCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Page Content Render */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
