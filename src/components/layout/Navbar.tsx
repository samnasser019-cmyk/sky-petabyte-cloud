import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageSquare, 
  Menu, 
  X, 
  Layers, 
  Calculator, 
  Building2, 
  ShieldCheck, 
  FileText, 
  Lock,
  ArrowUpLeft
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenPortal: () => void;
  onOpenAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenPortal,
  onOpenAdmin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'الرئيسية', icon: Layers },
    { id: 'solutions', label: 'الحلول والهندسة', icon: ShieldCheck },
    { id: 'calculator', label: 'حاسبة الأحمال', icon: Calculator },
    { id: 'trust', label: 'معايير الثقة', icon: ShieldCheck },
    { id: 'about', label: 'عن الشركة', icon: Building2 },
    { id: 'rfq', label: 'طلب تسعيرة', icon: FileText },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-navy-950/85 backdrop-blur-xl border-b border-slate-800/80 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Info */}
          <div 
            onClick={() => handleLinkClick('hero')}
            className="flex cursor-pointer items-center gap-3 group"
          >
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white/5 p-1 border border-brand-solar/30 group-hover:border-brand-solar transition-colors shadow-lg">
              <img
                src="/assets/logo.png"
                alt="سكاي بيتا بايت"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-black tracking-tight text-white group-hover:text-brand-solar transition-colors">
                  سكاي بيتا بايت
                </span>
                <span className="text-xs font-semibold text-brand-solar">
                  Sky Petabyte
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden sm:block">
                للأجهزة الإلكترونية والهندسة التكنولوجية
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-slate-800/70 bg-brand-navy-900/60 p-1 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-solar-600 to-brand-solar text-white shadow-md shadow-brand-solar/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Client Portal Button */}
            <button
              onClick={onOpenPortal}
              className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-brand-navy-900/90 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-brand-cyan/50 hover:text-brand-cyan transition-all"
              title="بوابة العملاء المؤسسية والضمان"
            >
              <Lock className="h-3.5 w-3.5 text-brand-cyan" />
              <span>بوابة العملاء</span>
            </button>

            {/* Admin Dashboard Button */}
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="flex items-center gap-1.5 rounded-xl border border-brand-solar/30 bg-brand-solar/10 px-3 py-2 text-xs font-semibold text-brand-solar hover:bg-brand-solar hover:text-white transition-all"
                title="لوحة تحكم الإدارة"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>لوحة الإدارة</span>
              </button>
            )}

            {/* Direct WhatsApp Call */}
            <a
              href={COMPANY_INFO.phones[0].whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>{COMPANY_INFO.phones[0].formatted}</span>
            </a>

            {/* Request Quote Button */}
            <button
              onClick={() => handleLinkClick('rfq')}
              className="group flex items-center gap-1 rounded-xl bg-gradient-to-r from-brand-solar-600 to-brand-solar px-4 py-2 text-xs font-bold text-white shadow-lg shadow-brand-solar/25 hover:brightness-110 transition-all"
            >
              <span>طلب تسعيرة فورية</span>
              <ArrowUpLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenPortal}
              className="rounded-lg border border-slate-800 bg-brand-navy-900 p-2 text-brand-cyan"
              title="بوابة العملاء"
            >
              <Lock className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg border border-slate-800 bg-brand-navy-900 p-2 text-slate-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-brand-navy-950/95 backdrop-blur-2xl px-5 py-6">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-right text-sm font-semibold transition-all ${
                    activeSection === link.id
                      ? 'bg-brand-solar/15 text-brand-solar border border-brand-solar/30'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 text-slate-400" />
                  <span>{link.label}</span>
                </button>
              );
            })}

            <div className="pt-4 border-t border-slate-800/80 space-y-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenPortal();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-brand-cyan/40 bg-brand-cyan/10 py-3 text-sm font-bold text-brand-cyan"
              >
                <Lock className="h-4 w-4" />
                <span>دخول بوابة العملاء والضمان</span>
              </button>

              <a
                href={COMPANY_INFO.phones[0].whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-lg"
              >
                <MessageSquare className="h-4 w-4" />
                <span>محادثة واتساب مباشرة ({COMPANY_INFO.phones[0].formatted})</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phones[0].number}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 bg-brand-navy-900 py-2.5 text-xs text-slate-300"
              >
                <Phone className="h-3.5 w-3.5 text-brand-solar" />
                <span>الاتصال الهاتفي: {COMPANY_INFO.phones[1].formatted}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
