'use client';
import React,{useEffect,useState} from 'react';
import {supabase} from '../../src/supabaseClient';
import WhatsAppSupportInbox from '../../components/WhatsAppSupportInbox';
import PublicHeader from '../../components/PublicHeader';

export default function SupportPage(){
  const [name,setName]=useState(''),[email,setEmail]=useState(''),[password,setPassword]=useState('');
  const [error,setError]=useState(''),[busy,setBusy]=useState(false),[checking,setChecking]=useState(true);
  async function check(){
    const {data:{session}}=await supabase.auth.getSession();
    if(!session){setName('');return;}
    const response=await fetch('/api/whatsapp/support?access=true',{headers:{Authorization:`Bearer ${session.access_token}`},cache:'no-store'});
    const result=await response.json();
    if(!response.ok){setName('');throw Error(result.error||'Support access could not be checked.');}
    setName(result.staff.name);
  }
  useEffect(()=>{void check().catch(e=>setError(e.message)).finally(()=>setChecking(false));
    const {data:{subscription}}=supabase.auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT'){setName('');setPassword('');}});
    return()=>subscription.unsubscribe();
  },[]);
  async function login(e:React.FormEvent){e.preventDefault();setBusy(true);setError('');try{
    const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;
    setPassword('');await check();
  }catch(e){setError(e instanceof Error?e.message:'Sign in failed');}finally{setBusy(false)}}
  async function logout(){setName('');setPassword('');setError('');await supabase.auth.signOut();localStorage.removeItem('currentUser');}
  return <div className="min-h-screen bg-[#faf9f6]">
    <PublicHeader />
    <main className="px-5 py-12 sm:px-8 sm:py-16"><div className={`mx-auto ${name?'max-w-6xl':'max-w-md'}`}>
      <header className="mb-8"><p className="mb-3 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">MobileDoc</p><h1 className="font-serif text-3xl tracking-[-.04em] text-[#1c2b23] sm:text-4xl">Support workspace</h1><p className="mt-3 text-sm leading-6 text-[#616960]">Help patients with bookings, payments and using our services.</p></header>
      {error&&<p role="alert" className="mb-4 border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">{error}</p>}
      {checking?<p className="text-sm text-[#616960]">Checking support access...</p>:name?<><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-[#46524b]">Signed in as <strong>{name}</strong></p><button onClick={()=>void logout()} className="rounded-full border border-[#d6d9d0] bg-white px-4 py-2 text-sm font-semibold text-[#2c3b31]">Sign out</button></div><WhatsAppSupportInbox/></>:<div className="border border-[#e5e3db] bg-white p-6 sm:p-8"><form onSubmit={login} className="space-y-4"><p className="text-sm leading-6 text-[#616960]">Use your authorised support staff account. Admin accounts do not have access.</p><label className="block text-sm font-semibold text-[#38463c]">Work email<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-[#d9dcd4] bg-[#faf9f6] p-3 outline-none focus:border-[#52715d]"/></label><label className="block text-sm font-semibold text-[#38463c]">Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-[#d9dcd4] bg-[#faf9f6] p-3 outline-none focus:border-[#52715d]"/></label><button disabled={busy} className="w-full rounded-full bg-[#1d503b] p-3 font-semibold text-white transition-colors hover:bg-[#143d2d] disabled:opacity-50">{busy?'Signing in...':'Sign in to support'}</button></form><p className="mt-4 text-sm leading-6 text-[#747a72]">Access is invitation only. Contact the MobileDoc owner if you need a support account.</p><button onClick={()=>void logout()} className="mt-3 text-sm font-semibold text-[#26704b] underline underline-offset-4">Clear current sign-in</button><p className="mt-3 text-sm text-[#747a72]">For a password reset, contact the MobileDoc owner.</p></div>}
    </div></main>
  </div>;
}
