import React,{createContext,useState,useContext,useEffect} from 'react';
type Account={id:string;name:string;email:string;role:string};
type Auth={user:Account|null;loading:boolean;enter:(register:boolean,data:FormData)=>Promise<Account>;logout:()=>Promise<void>};
const Context=createContext<Auth|null>(null);
export const useAuth=()=>useContext(Context)!;
export function AuthProvider({children}:{children:React.ReactNode}){
 const [user,set]=useState<Account|null>(null),[loading,wait]=useState(true);
 useEffect(()=>{
   localStorage.removeItem('sky_admin_token');localStorage.removeItem('sky_admin_user');
   let live=true;
   const check=()=>fetch('/api/auth/me').then(r=>r.json()).then(d=>{if(live)set(d.user)}).catch(()=>{if(live)set(null)}).finally(()=>{if(live)wait(false)});
   check();window.addEventListener('focus',check);
   return ()=>{live=false;window.removeEventListener('focus',check)};
 },[]);
 async function enter(register:boolean,data:FormData){
   const r=await fetch('/api/auth/'+(register?'register':'login'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(data))});
   const result=await r.json();
   if(!r.ok||!result.user)throw Error(result.error||'تعذر تسجيل الدخول');
   return result.user;
 }
 async function logout(){
   try{const r=await fetch('/api/auth/logout',{method:'POST'});if(!r.ok)throw Error();set(null);location.replace('/')}
   catch{alert('تعذر إنهاء الجلسة. تحقق من الاتصال وأعد المحاولة.')}
 }
 return <Context.Provider value={{user,loading,enter,logout}}>{children}</Context.Provider>
}
