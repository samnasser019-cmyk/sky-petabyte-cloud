import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  X, 
  AlertTriangle, 
  Sparkles,
  Tag,
  DollarSign
} from 'lucide-react';

export interface ProductItem {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  discount: number;
  image_url: string;
  brand: string;
  in_stock: boolean;
}

export const ProductsManagement: React.FC = () => {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);

  // Form fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('طاقة شمسية');
  const [price, setPrice] = useState<number>(0);
  const [discount, setDiscount] = useState<number>(0);
  const [brand, setBrand] = useState('D-Tech');
  const [inStock, setInStock] = useState<boolean>(true);
  const [imageUrl, setImageUrl] = useState('/assets/banner-solutions.jpg');

  const categories = [
    'الكل',
    'طاقة شمسية',
    'كاميرات ومراقبة',
    'شبكات',
    'أجهزة كمبيوتر',
    'طابعات',
  ];

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      } else {
        // Sample fallback
        reportUnavailableProducts();
      }
    } catch (e) {
      reportUnavailableProducts();
    } finally {
      setIsLoading(false);
    }
  };

  const reportUnavailableProducts = () => {alert('تعذر تحميل البيانات من الخادم. حدّث الصفحة.');};

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setTitle('');
    setDescription('');
    setCategory('طاقة شمسية');
    setPrice(0);
    setDiscount(0);
    setBrand('D-Tech');
    setInStock(true);
    setImageUrl('/assets/banner-solutions.jpg');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p: ProductItem) => {
    setEditingProduct(p);
    setTitle(p.title);
    setDescription(p.description);
    setCategory(p.category);
    setPrice(p.price);
    setDiscount(p.discount);
    setBrand(p.brand);
    setInStock(p.in_stock);
    setImageUrl(p.image_url);
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const productPayload = {
      title,
      description,
      category,
      price: Number(price),
      discount: Number(discount),
      brand,
      in_stock: inStock,
      image_url: imageUrl,
    };

    try {
      const r=await fetch(editingProduct?'/api/products/'+editingProduct.id:'/api/products',{
        method:editingProduct?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(productPayload)
      });
      if(!r.ok)throw Error();
      const saved=await r.json();
      setProducts(editingProduct?products.map(p=>p.id===saved.id?saved:p):[saved,...products]);
    } catch {alert('لم يتم حفظ المنتج. تحقق من الاتصال والصلاحيات.');return}
    setIsModalOpen(false);
  };

  const handleDeleteProduct = async () => {
    if (!deletingProductId) return;

    try {
      const response=await fetch(`/api/products/${deletingProductId}`, {
        method: 'DELETE',
      });
      if(!response.ok)throw Error();
    } catch (e) {
      alert("تعذر حفظ التغيير.");return;
    }

    setProducts(products.filter((p) => p.id !== deletingProductId));
    setDeletingProductId(null);
  };

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === 'الكل' || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 text-right">
      {/* Top Bar with Add Button and Stats */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-3xl border border-slate-800 bg-brand-navy-900/60 p-6 backdrop-blur-xl">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            كتالوج المنتجات والعتاد التقني
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            إدارة عتاد الطاقة الشمسية، كاميرات المراقبة، ومحطات العمل المعروضة للعملاء
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-solar-600 to-brand-solar px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-brand-solar/20 hover:brightness-110 transition-all"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة منتج جديد</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-solar text-white shadow-md'
                  : 'bg-brand-navy-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث بالاسم، الماركة، أو الوصف..."
            className="w-full rounded-xl border border-slate-800 bg-brand-navy-900/80 px-4 py-2 pl-9 text-xs text-white placeholder-slate-500 focus:border-brand-solar focus:outline-none"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
        </div>
      </div>

      {/* Products Grid / Table */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="rounded-3xl border border-slate-800 bg-brand-navy-900/80 p-5 backdrop-blur-xl flex flex-col justify-between transition-all hover:border-slate-700 hover:shadow-xl"
          >
            <div>
              {/* Image & Badges */}
              <div className="relative h-40 w-full rounded-2xl overflow-hidden mb-4 bg-brand-navy-950 border border-slate-800/80">
                <img
                  src={product.image_url}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-2.5 right-2.5 flex gap-1.5">
                  <span className="rounded-lg bg-brand-navy-950/90 border border-slate-700 px-2 py-0.5 text-[10px] font-bold text-white">
                    {product.brand}
                  </span>
                  <span className="rounded-lg bg-brand-solar/90 px-2 py-0.5 text-[10px] font-bold text-white">
                    {product.category}
                  </span>
                </div>

                <div className="absolute bottom-2.5 right-2.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      product.in_stock
                        ? 'bg-emerald-500/90 text-white'
                        : 'bg-red-500/90 text-white'
                    }`}
                  >
                    {product.in_stock ? 'متوفر بالمستودع' : 'نفذت الكمية'}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-bold text-sm text-white mb-1.5 leading-snug">
                {product.title}
              </h3>
              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                {product.description}
              </p>
            </div>

            {/* Price & Actions */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-black text-brand-cyan">
                    ${product.price - (product.discount || 0)}
                  </span>
                  {product.discount > 0 && (
                    <span className="text-xs text-slate-500 line-through">
                      ${product.price}
                    </span>
                  )}
                </div>
                {product.discount > 0 && (
                  <span className="text-[10px] text-emerald-400 font-semibold">
                    وفر ${product.discount}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleOpenEditModal(product)}
                  className="p-2 rounded-xl border border-slate-800 bg-brand-navy-950 text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/40 transition-colors"
                  title="تعديل المنتج"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setDeletingProductId(product.id)}
                  className="p-2 rounded-xl border border-slate-800 bg-brand-navy-950 text-slate-300 hover:text-red-400 hover:border-red-500/40 transition-colors"
                  title="حذف المنتج"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && !isLoading && (
        <div className="rounded-3xl border border-slate-800 bg-brand-navy-900/40 p-12 text-center text-slate-400">
          <Package className="h-10 w-10 mx-auto mb-3 text-slate-600" />
          <h3 className="text-base font-bold text-white">لم يتم العثور على منتجات مطابقة</h3>
          <p className="text-xs text-slate-500 mt-1">
            جرب تغيير كلمات البحث أو اختيار تصنيف مختلف
          </p>
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-800 bg-brand-navy-900 p-6 shadow-2xl text-right max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
              <h3 className="text-base font-bold text-white">
                {editingProduct ? 'تعديل بيانات المنتج' : 'إضافة منتج أو عتاد جديد'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  اسم المنتج / الصنف:
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: إنفرتر MPPT 10kVA موجة نقية"
                  className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-3.5 py-2.5 text-xs text-white focus:border-brand-solar focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    التصنيف:
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-3.5 py-2.5 text-xs text-white focus:border-brand-solar focus:outline-none"
                  >
                    <option value="طاقة شمسية">طاقة شمسية</option>
                    <option value="كاميرات ومراقبة">كاميرات ومراقبة</option>
                    <option value="شبكات">شبكات</option>
                    <option value="أجهزة كمبيوتر">أجهزة كمبيوتر</option>
                    <option value="طابعات">طابعات</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    الماركة / الوكالة:
                  </label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Dell, HP, Hikvision, D-Tech..."
                    className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-3.5 py-2.5 text-xs text-white focus:border-brand-solar focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    السعر الأساسي ($):
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.1"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-3.5 py-2.5 text-xs text-white focus:border-brand-solar focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    الخصم إن وجد ($):
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={discount}
                    onChange={(e) => setDiscount(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-3.5 py-2.5 text-xs text-white focus:border-brand-solar focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  رابط صورة المنتج:
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="/assets/banner-solutions.jpg"
                  className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-3.5 py-2.5 text-xs text-white focus:border-brand-solar focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  الوصف والمواصفات:
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="مواصفات القدرة، الكفاءة، وبلد المنشأ..."
                  className="w-full rounded-xl border border-slate-800 bg-brand-navy-950 px-3.5 py-2.5 text-xs text-white focus:border-brand-solar focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="inStockCheck"
                  checked={inStock}
                  onChange={(e) => setInStock(e.target.checked)}
                  className="rounded border-slate-800 bg-brand-navy-950 accent-brand-solar h-4 w-4"
                />
                <label htmlFor="inStockCheck" className="text-xs font-bold text-slate-300 cursor-pointer">
                  المنتج متوفر حالياً في المستودع وجاهز للتوريد
                </label>
              </div>

              <div className="flex gap-2 pt-4 border-t border-slate-800">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-brand-solar-600 to-brand-solar py-2.5 text-xs font-bold text-white shadow-lg shadow-brand-solar/20 hover:brightness-110"
                >
                  {editingProduct ? 'حفظ التعديلات' : 'إضافة المنتج إلى الكتالوج'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-slate-800 bg-brand-navy-950 px-4 py-2.5 text-xs font-bold text-slate-400 hover:text-white"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deletingProductId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy-950/80 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-3xl border border-red-500/30 bg-brand-navy-900 p-6 shadow-2xl text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/20 text-red-400 border border-red-500/40">
              <AlertTriangle className="h-6 w-6" />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">تأكيد حذف المنتج</h3>
              <p className="text-xs text-slate-400 mt-1">
                هل أنت متأكد من حذف هذا المنتج نهائياً من قاعدة البيانات؟ لا يمكن التراجع عن هذا الإجراء.
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleDeleteProduct}
                className="flex-1 rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-red-500"
              >
                نعم، احذف المنتج
              </button>
              <button
                onClick={() => setDeletingProductId(null)}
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
