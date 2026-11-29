'use client';
import React, { useEffect, useState } from 'react';
import { supabase } from '../../src/supabaseClient';
import PublicHeader from '../../components/PublicHeader';

export default function ResetPassword() {
  const [ready, setReady] = useState(false), [password, setPassword] = useState(''), [confirm, setConfirm] = useState(''), [busy, setBusy] = useState(false), [message, setMessage] = useState('');
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => { if (event === 'PASSWORD_RECOVERY' || session) setReady(true); });
    void supabase.auth.getSession().then(({ data }) => { if (data.session) setReady(true); });
    return () => subscription.unsubscribe();
  }, []);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (password.length < 8 || password !== confirm) { setMessage('Use at least 8 characters and make sure both passwords match.'); return; }
    setBusy(true); setMessage('');
    const { error } = await supabase.auth.updateUser({ password });
    if (error) { setMessage(error.message); setBusy(false); return; }
    await supabase.auth.signOut(); setReady(false); setBusy(false); setMessage('Your password is updated. Return to the MobileDoc app to sign in.');
  }
  return <div className="min-h-screen bg-[#faf9f6]">
    <PublicHeader />
    <main className="flex min-h-[calc(100vh-76px)] items-center justify-center px-5 py-12 sm:px-8"><div className="w-full max-w-md space-y-6 border border-[#e5e3db] bg-white p-6 sm:p-8"><p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Account security</p><h1 className="font-serif text-3xl tracking-[-.04em] text-[#1c2b23]">A fresh start.</h1>{ready ? <form onSubmit={submit} className="space-y-5"><label className="block text-sm font-semibold text-[#38463c]">New password<input className="mt-2 block w-full rounded-lg border border-[#d9dcd4] bg-[#faf9f6] p-3 outline-none focus:border-[#52715d]" type="password" autoComplete="new-password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} required /></label><label className="block text-sm font-semibold text-[#38463c]">Confirm new password<input className="mt-2 block w-full rounded-lg border border-[#d9dcd4] bg-[#faf9f6] p-3 outline-none focus:border-[#52715d]" type="password" autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} required /></label><button className="w-full rounded-full bg-[#1d503b] p-4 font-bold text-white transition-colors hover:bg-[#143d2d] disabled:opacity-50" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</button></form> : <p className="text-sm leading-6 text-[#616960]">Open the password recovery link from your email to choose a new password. If it has expired, request another link from the app’s sign-in screen.</p>}{message && <p role="status" className="border border-[#e5e3db] bg-[#f2f0e9] p-3 text-sm leading-6 text-[#424d44]">{message}</p>}</div></main>
  </div>;
}
