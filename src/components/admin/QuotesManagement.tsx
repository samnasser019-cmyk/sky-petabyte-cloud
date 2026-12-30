import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  MessageSquare, 
  Phone, 
  CheckCircle2, 
  Clock, 
  X, 
  Trash2, 
  Eye, 
  AlertCircle,
  Filter,
  User,
  MapPin,
  DollarSign
} from 'lucide-react';

export interface QuoteItem {
  id: string;
  client_name: string;
  phone: string;
  email?: string;
  project_type: string;
  budget?: string;
  details?: string;
  status: string; // جديد، قيد التنفيذ، تم التواصل، مكتمل، ملغي
  createdAt: string;
}

export const QuotesManagement: React.FC = () => {
  const [quotes, setQuotes] = useState<QuoteItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('الكل');
  const [selectedQuote, setSelectedQuote] = useState<QuoteItem | null>(null);
  const [deletingQuoteId, setDeletingQuoteId] = useState<string | null>(null);

  const statuses = ['الكل', 'جديد', 'قيد التنفيذ', 'تم التواصل', 'مكتمل', 'ملغي'];

  const fetchQuotes = async () => {
    setIsLoading(true);

    try {
      const res = await fetch('/api/quotes', {
      });

      if (res.ok) {
        const data = await res.json();
        setQuotes(data);
      } else {
        reportUnavailableQuotes();
      }
    } catch (e) {
      reportUnavailableQuotes();
    } finally {
      setIsLoading(false);
    }
  };

  const reportUnavailableQuotes = () => {alert('تعذر تحميل البيانات من الخادم. حدّث الصفحة.');};

  useEffect(() => {
    fetchQuotes();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {

    try {
      const response=await fetch(`/api/quotes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if(!response.ok)throw Error();
    } catch (e) {
      alert("تعذر حفظ التغيير.");return;
    }

    setQuotes(
      quotes.map((q) => (q.id === id ? { ...q, status: newStatus } : q))
    );
    if (selectedQuote && selectedQuote.id === id) {
      setSelectedQuote({ ...selectedQuote, status: newStatus });
    }
  };

  const handleDeleteQuote = async () => {
    if (!deletingQuoteId) return;

    try {
      const response=await fetch(`/api/quotes/${deletingQuoteId}`, {
        method: 'DELETE',
      });
      if(!response.ok)throw Error();
    } catch (e) {
      alert("تعذر حفظ التغيير.");return;
    }

    setQuotes(quotes.filter((q) => q.id !== deletingQuoteId));
    setDeletingQuoteId(null);
    if (selectedQuote && selectedQuote.id === deletingQuoteId) {
      setSelectedQuote(null);
    }
  };

  const filteredQuotes = quotes.filter((q) => {
    const matchesStatus =
      statusFilter === 'الكل' || q.status === statusFilter;
    const matchesSearch =
      q.client_name.toLowerCase().includes(search.toLowerCase()) ||
      q.phone.includes(search) ||
      q.project_type.toLowerCase().includes(search.toLowerCase()) ||
      (q.details && q.details.toLowerCase().includes(search.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 text-right">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-3xl border border-slate-800 bg-brand-navy-900/60 p-6 backdrop-blur-xl">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            طلبات عروض الأسعار والاستشارات الواردة
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            استعراض ومتابعة العملاء المحتملين والتواصل المباشر معهم عبر الواتساب
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-xl border border-brand-solar/30 bg-brand-solar/10 px-3 py-1.5 text-xs font-bold text-brand-solar">
            {quotes.filter((q) => q.status === 'جديد').length} طلبات جديدة
          </span>
          <span className="rounded-xl border border-slate-800 bg-brand-navy-950 px-3 py-1.5 text-xs font-bold text-slate-300">
            {quotes.length} الإجمالي
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Status Pills */}
        <div className="flex flex-wrap gap-2">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                statusFilter === st
                  ? 'bg-brand-solar text-white shadow-md'
                  : 'bg-brand-navy-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث باسم العميل، الهاتف، أو المنظومة..."
            className="w-full rounded-xl border border-slate-800 bg-brand-navy-900/80 px-4 py-2 pl-9 text-xs text-white placeholder-slate-500 focus:border-brand-solar focus:outline-none"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
        </div>
      </div>

      {/* Quotes Table */}
      <div className="rounded-3xl border border-slate-800 bg-brand-navy-900/80 p-6 backdrop-blur-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-3 font-bold pr-2">العميل / المنشأة</th>
                <th className="pb-3 font-bold">الهاتف</th>
                <th className="pb-3 font-bold">المنظومة المطلوبة</th>
                <th className="pb-3 font-bold">الميزانية</th>
                <th className="pb-3 font-bold">الحالة</th>
                <th className="pb-3 font-bold">تاريخ الطلب</th>
                <th className="pb-3 font-bold pl-2 text-left">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredQuotes.map((quote) => (
                <tr key={quote.id} className="hover:bg-brand-navy-950/40 transition-colors">
                  <td className="py-4 pr-2 font-bold text-white">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-solar/15 text-brand-solar font-bold text-[11px]">
                        {quote.client_name.charAt(0)}
                      </div>
                      <span>{quote.client_name}</span>
                    </div>
                  </td>
                  <td className="py-4 font-mono text-slate-300" dir="ltr">
                    {quote.phone}
                  </td>
                  <td className="py-4 text-slate-300 font-medium">
                    {quote.project_type}
                  </td>
                  <td className="py-4 text-slate-400">
                    {quote.budget || 'غير محدد'}
                  </td>
                  <td className="py-4">
                    <select
                      value={quote.status}
                      onChange={(e) => handleUpdateStatus(quote.id, e.target.value)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold border cursor-pointer outline-none ${
                        quote.status === 'جديد'
                          ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                          : quote.status === 'قيد التنفيذ'
                          ? 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/30'
                          : quote.status === 'تم التواصل'
                          ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                          : quote.status === 'مكتمل'
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      <option value="جديد" className="bg-brand-navy-900 text-white">جديد</option>
                      <option value="قيد التنفيذ" className="bg-brand-navy-900 text-white">قيد التنفيذ</option>
                      <option value="تم التواصل" className="bg-brand-navy-900 text-white">تم التواصل</option>
                      <option value="مكتمل" className="bg-brand-navy-900 text-white">مكتمل</option>
                      <option value="ملغي" className="bg-brand-navy-900 text-white">ملغي</option>
                    </select>
                  </td>
                  <td className="py-4 text-slate-400 font-mono text-[11px]">
                    {new Date(quote.createdAt).toLocaleDateString('ar-EG')}
                  </td>
                  <td className="py-4 pl-2 text-left">
                    <div className="flex items-center justify-end gap-1.5">
                      {/* WhatsApp Direct */}
                      <a
                        href={`https://wa.me/967${quote.phone.replace(/^0+/, '')}?text=${encodeURIComponent(
                          `مرحباً ${quote.client_name}، نتواصل معكم من شركة سكاي بيتا بايت للأجهزة الإلكترونية والهندسة التكنولوجية بخصوص طلبكم لمنظومة (${quote.project_type}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-emerald-600/20 text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all"
                        title="محادثة واتساب فورية"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                      </a>

                      {/* View Details */}
                      <button
                        onClick={() => setSelectedQuote(quote)}
                        className="p-2 rounded-xl border border-slate-800 bg-brand-navy-950 text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/40 transition-colors"
                        title="عرض كامل التفاصيل"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => setDeletingQuoteId(quote.id)}
                        className="p-2 rounded-xl border border-slate-800 bg-brand-navy-950 text-slate-300 hover:text-red-400 hover:border-red-500/40 transition-colors"
                        title="حذف الطلب"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredQuotes.length === 0 && !isLoading && (
          <div className="py-12 text-center text-slate-400">
            <FileText className="h-10 w-10 mx-auto mb-3 text-slate-600" />
            <h3 className="text-base font-bold text-white">لا توجد طلبات تطابق معايير البحث</h3>
          </div>
        )}
      </div>

      {/* DETAILS MODAL */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-800 bg-brand-navy-900 p-6 shadow-2xl text-right max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">تفاصيل طلب عرض السعر</h3>
                <span className="text-xs text-brand-solar font-mono">
                  طلب مرجعي: {selectedQuote.id}
                </span>
              </div>
              <button
                onClick={() => setSelectedQuote(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-brand-navy-950 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">اسم العميل / المنشأة:</span>
                  <span className="text-sm font-bold text-white">{selectedQuote.client_name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">رقم الهاتف:</span>
                  <span className="text-sm font-mono text-brand-cyan" dir="ltr">{selectedQuote.phone}</span>
                </div>
                {selectedQuote.email && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">البريد الإلكتروني:</span>
                    <span className="text-sm text-slate-300">{selectedQuote.email}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">الميزانية المرصودة:</span>
                  <span className="text-sm font-bold text-white">{selectedQuote.budget || 'غير محدد'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">حالة الطلب:</span>
                  <span className="text-xs font-bold text-brand-solar">{selectedQuote.status}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white mb-1.5">المنظومة المطلوبة:</h4>
                <div className="rounded-xl border border-brand-solar/30 bg-brand-solar/10 p-3 text-xs font-bold text-brand-solar">
                  {selectedQuote.project_type}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white mb-1.5">الملاحظات والمتطلبات الهندسية:</h4>
                <div className="rounded-xl border border-slate-800 bg-brand-navy-950 p-3 text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {selectedQuote.details || 'لا توجد ملاحظات أو متطلبات خاصة مدخلة من العميل.'}
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-slate-800">
              <a
                href={`https://wa.me/967${selectedQuote.phone.replace(/^0+/, '')}?text=${encodeURIComponent(
                  `مرحباً ${selectedQuote.client_name}، نتواصل معكم من شركة سكاي بيتا بايت للأجهزة الإلكترونية والهندسة التكنولوجية بخصوص طلبكم لمنظومة (${selectedQuote.project_type}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white shadow-lg hover:bg-emerald-500 transition-all"
              >
                <MessageSquare className="h-4 w-4" />
                <span>محادثة العميل عبر الواتساب فوراً</span>
              </a>

              <button
                onClick={() => setSelectedQuote(null)}
                className="rounded-xl border border-slate-800 bg-brand-navy-950 px-5 py-3 text-xs font-bold text-slate-400 hover:text-white"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deletingQuoteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy-950/80 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-3xl border border-red-500/30 bg-brand-navy-900 p-6 shadow-2xl text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/20 text-red-400 border border-red-500/40">
              <Trash2 className="h-6 w-6" />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">حذف طلب عرض السعر</h3>
              <p className="text-xs text-slate-400 mt-1">
                هل أنت متأكد من حذف هذا الطلب نهائياً من سجلات الإدارة؟
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleDeleteQuote}
                className="flex-1 rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-red-500"
              >
                تأكيد الحذف
              </button>
              <button
                onClick={() => setDeletingQuoteId(null)}
                className="flex-1 rounded-xl border border-slate-800 bg-brand-navy-950 py-2.5 text-xs font-bold text-slate-300 hover:text-white"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
