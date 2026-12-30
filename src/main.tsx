/// <reference types="vite/client" />
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    {import.meta.env.VITE_SKY_DEMO === 'true' && (
      <aside dir="rtl" style={{position:'fixed',bottom:8,left:8,zIndex:1000,background:'#14233a',color:'#fff',padding:'6px 12px',borderRadius:10,fontSize:12,maxWidth:'85vw'}}>
        نسخة تجريبية · تُحذف البيانات عند إعادة تشغيل الخادم. استخدم بيانات وهمية.
        <button aria-label="إغلاق" style={{marginRight:12}} onClick={e=>e.currentTarget.parentElement?.remove()}>×</button>
      </aside>
    )}
  </React.StrictMode>,
);
