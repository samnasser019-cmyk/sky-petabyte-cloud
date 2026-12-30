import {useState,useEffect} from 'react';
import {AuthProvider,useAuth} from './context/AuthContext';
import {AdminLogin} from './components/admin/AdminLogin';
import {AdminLayout} from './components/admin/AdminLayout';
import {DashboardView} from './components/admin/DashboardView';
import {ProductsManagement} from './components/admin/ProductsManagement';
import {QuotesManagement} from './components/admin/QuotesManagement';
import {SettingsManagement} from './components/admin/SettingsManagement';
import {SolarCalculator} from './components/interactive/SolarCalculator';
import {SolutionsSection} from './components/sections/SolutionsSection';
import {AboutSection} from './components/sections/AboutSection';
import {RfqSection} from './components/sections/RfqSection';
import {Sun,Network,ShieldCheck,ArrowLeft,Calculator,UserRound} from 'lucide-react';
import './sky.css';

function Site(){
 const {user,loading,logout}=useAuth();
 const admin=user?.role==='ADMIN';
 const [tab,select]=useState<'dashboard'|'products'|'quotes'|'settings'>('dashboard');
 const [count,setCount]=useState(0);
 const [page,go]=useState(location.hash.slice(1)||'home');
 const [type,choose]=useState('');
 useEffect(()=>{const change=()=>{go(location.hash.slice(1)||'home');window.scrollTo(0,0)};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);
 useEffect(()=>{if(admin)fetch('/api/dashboard/stats').then(r=>r.ok?r.json():null).then(d=>setCount(d?.metrics?.newQuotes??0)).catch(()=>setCount(0))},[admin,tab]);
 if(loading)return <p className="p-12 text-center">جارٍ التحميل…</p>;
 const panel=location.pathname.startsWith('/admin');
 if(!user&&(panel||location.pathname==='/login'))return <AdminLogin/>;
 if(panel&&admin)return <AdminLayout currentTab={tab} onSelectTab={select} onGoToPublicSite={()=>location.assign('/')} newQuotesCount={count}>
 {tab==='dashboard'&&<DashboardView onNavigateTab={select} onOpenNewProduct={()=>select('products')}/>}
 {tab==='products'&&<ProductsManagement/>}{tab==='quotes'&&<QuotesManagement/>}{tab==='settings'&&<SettingsManagement/>}
 </AdminLayout>;
 if(panel||location.pathname==='/login'){location.replace('/');return null}
 const quote=(title?:string)=>{choose(title||'');location.hash='rfq'};
 return <div className="sky">
 <header><div className="skybar">
 <a href="#home" className="identity"><img src="/logo.png" alt=""/>سكاي بيتا بايت</a>
 <nav>{[['home','الرئيسية'],['catalog','الحلول'],['estimate','حاسبة الطاقة'],['company','من نحن']].map(([key,title])=><a key={key} href={'#'+key} aria-current={page===key?'page':undefined}>{title}</a>)}</nav>
 <div className="access">{user?<><a href={admin?'/admin':'#home'}>{admin?'لوحة الإدارة':user.name}</a><button onClick={logout}>خروج</button></>:<a href="/login"><UserRound size={17}/>تسجيل الدخول</a>}</div>
 </div></header>
 {page.startsWith('catalog')?<SolutionsSection key={page} onQuoteRequest={quote}/>:page==='estimate'?<main className="max-w-6xl mx-auto py-12 px-4"><SolarCalculator onQuoteRequest={d=>quote(d.systemType+' · '+d.panelsCount+' لوح · '+d.batteryKwh+' kWh')}/></main>:page==='company'?<AboutSection/>:page==='rfq'?<RfqSection initialSystemType={type||undefined}/>:<main>
 <section className="intro"><div><span className="eyebrow">سكاي بيتا بايت &nbsp; / &nbsp; الحديدة، اليمن</span>
 <h1>طاقة شمسية وشبكات<br/><em>تناسب احتياجك</em></h1>
 <p>من حساب استهلاك منزلك إلى تجهيز شبكة شركتك، نساعدك في اختيار المعدات وتركيبها وصيانتها.</p>
 <div className="actions"><button className="sun" onClick={()=>quote()}>اطلب عرض سعر <ArrowLeft size={18}/></button><a href="#estimate"><Calculator size={19}/>احسب احتياجك</a></div></div>
 <svg viewBox="0 0 500 390" role="img" aria-label="ألواح طاقة شمسية عند الغروب">
 <defs><linearGradient id="disk" x2="0" y2="1"><stop stopColor="#ffe99f"/><stop offset="1" stopColor="#fb7627"/></linearGradient>
 <pattern id="cells" width="36" height="32" patternUnits="userSpaceOnUse"><rect width="36" height="32" fill="#204b77"/><rect x="1" y="1" width="34" height="30" rx="3" fill="#112d55" stroke="#77badd"/><path d="M12 2V30M24 2V30" stroke="#356899"/></pattern></defs>
 <circle cx="257" cy="158" r="141" fill="none" stroke="#30455b" strokeDasharray="3 7"/><circle cx="257" cy="158" r="115" fill="url(#disk)"/>
 <path d="M0 259L125 167L300 255L410 170L500 237V345H0Z" fill="#163952"/><path d="M0 283L120 213L331 296L500 230V370H0Z" fill="#0c253e"/>
 <g stroke="#679abe" strokeWidth="7"><path d="M112 275V344M330 275V344M50 345H399"/></g>
 <g transform="translate(137 165) skewX(-26)"><rect width="324" height="160" fill="url(#cells)" stroke="#bce6fa" strokeWidth="4"/><path d="M108 0V160M216 0V160" stroke="#bce6fa" strokeWidth="4"/></g>
 </svg></section>
 <div className="choices">{[[Sun,'الطاقة الشمسية'],[ShieldCheck,'كاميرات المراقبة'],[Network,'الشبكات والاتصالات']].map(([Icon,label]:any,i)=><a key={label} href={'#catalog-'+i}><Icon/>{label}<ArrowLeft size={18}/></a>)}</div>
 </main>}
 {page!=='home'&&page!=='rfq'&&<div className="text-center py-8"><button className="sun" onClick={()=>quote()}>اطلب عرض سعر</button></div>}
 </div>
}
export const App=()=> <AuthProvider><Site/></AuthProvider>;
export default App;

