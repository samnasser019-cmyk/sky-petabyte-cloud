import React,{useState} from 'react';
import {useAuth} from '../../context/AuthContext';
export function AdminLogin(){
 const {enter}=useAuth();
 const [register,toggle]=useState(false),[error,fail]=useState(''),[busy,wait]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();wait(true);fail('');
  try{
   const user=await enter(register,new FormData(e.currentTarget));
   location.replace(user.role==='ADMIN'?'/admin':'/');
  }catch(err){fail(err instanceof Error && !(err instanceof TypeError || err instanceof SyntaxError)?err.message:'تعذر الاتصال بالخادم. حاول لاحقًا.');wait(false)}
 }
 return <main className="account"><form onSubmit={submit} key={String(register)}>
 <a href="/">← العودة إلى سكاي بيتا بايت</a>
 <h1>{register?'إنشاء حساب':'تسجيل الدخول'}</h1>
 {register&&<label>الاسم<input required name="name" autoComplete="name" minLength={2} maxLength={60}/></label>}
 <label>البريد الإلكتروني<input type="email" name="email" required autoComplete="email" dir="ltr" maxLength={254}/></label>
 <label>كلمة المرور<input type="password" dir="ltr" name="password" autoComplete={register?'new-password':'current-password'} required minLength={register?10:1}/></label>
 {register&&<small>استخدم 10 أحرف على الأقل.</small>}
 {error&&<p role="alert" className="text-red-300">{error}</p>}
 <button className="sun" disabled={busy}>{busy?'يرجى الانتظار…':register?'إنشاء حساب':'دخول'}</button>
 <button type="button" disabled={busy} onClick={()=>{toggle(!register);fail('')}}>{register?'لديك حساب؟ سجّل الدخول':'جديد هنا؟ أنشئ حسابًا'}</button>
 </form></main>
}
