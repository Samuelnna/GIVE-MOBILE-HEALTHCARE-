import React, { useState, useEffect } from 'react';
import { supabase } from '../src/supabaseClient';
import { loadProfessionalPractice } from '../src/appData';
import { Appointment } from '../types';
import { CalendarIcon, CheckCircleIcon, HospitalIcon, PillIcon, CreditCardIcon, InformationCircleIcon, DoctorProfileIcon } from '../components/IconComponents';
import ReferralModal from '../components/ReferralModal';
import PrescribeModal from '../components/PrescribeModal';
import { useNotification } from '../contexts/NotificationContext';
import { FEATURES } from '../src/features';

const ProfessionalDashboard: React.FC<{ user: any; appointments: Appointment[]; setActiveSection: (s: any) => void; onLogout: () => void; onMessagePatient: (patient: { id: string; name: string }) => void }> = ({ user, appointments, setActiveSection, onLogout, onMessagePatient }) => {
  const seedAppts = (appointments || []).map((a: any) => ({
    ...a,
    patient_id: a.patient?.id || a.patient_id,
    patient: { full_name: a.patient?.name || a.patient?.full_name, email: a.patient?.email },
    reason_for_visit: a.reasonForVisit || a.reason_for_visit,
  }));
  const [realAppts, setRealAppts] = useState<any[]>(seedAppts);
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'financials' | 'referrals'>('overview');
  const [stats, setRealStats] = useState({ total: 0, pending: 0, upcoming: 0, completed: 0 });
  const [referralDoctors, setReferralDoctors] = useState<{ id: string; name: string; specialty?: string }[]>([]);
  const [referringPatient, setReferringPatient] = useState<{id: string, name: string} | null>(null);
  const [prescribingPatient, setPrescribingPatient] = useState<{id: string, name: string} | null>(null);
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [referrals, setReferrals] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [dynamicRates, setDynamicRates] = useState<any>(null);
  const { addNotification } = useNotification();

  const fetchAppts = async () => {
    if (!user?.id) return;

    const { data, error } = await supabase
        .from('appointments')
        .select('*, patient:profiles!appointments_patient_id_fkey(full_name, email)')
        .eq('doctor_id', user.id)
        .order('date', { ascending: true });
    
    if (!error && data) {
        setRealAppts(data);
        const pending = data.filter(a => a.status === 'Pending').length;
        const upcoming = data.filter(a => a.status === 'Upcoming').length;
        const completed = data.filter(a => a.status === 'Completed').length;
        setRealStats({ total: data.length, pending, upcoming, completed });
    }
  };

  const fetchPrescriptions = async () => {
    if (!user?.id) return;
    const { data } = await supabase
        .from('prescriptions')
        .select('*, patient:profiles!prescriptions_patient_id_fkey(full_name), medication:medications(name), pharmacy:pharmacies(name)')
        .eq('doctor_id', user.id)
        .order('created_at', { ascending: false });
    if (data) setPrescriptions(data);
  };

  const fetchEarnings = async () => {
    if (!user?.id) return;
    
    const { data: settings } = await supabase.from('platform_settings').select('*').eq('id', 'commission_rates').single();
    const rates = settings?.data || { doctor_share: 0.7 };
    setDynamicRates(rates);

    // 1. Get all appointments to know which patients belong to this doctor
    const { data: myAppts } = await supabase
        .from('appointments')
        .select('*, patient:profiles!appointments_patient_id_fkey(full_name)')
        .eq('doctor_id', user.id);

    const myPaymentIds = new Set((myAppts || []).map(a => a.payment_id).filter(Boolean));

    // 2. Fetch all successful consultation payments
    const { data: candidatePayments } = await supabase
        .from('payments')
        .select('*, patient:profiles!payments_user_id_fkey(full_name)')
        .in('payment_type', ['doctor_consultation', 'professional_consultation'])
        .in('status', ['successful', 'completed']);

    if (candidatePayments) {
        const enriched = candidatePayments.filter(p => {
            const details = (p.details as any) || {};
            const isTargetedToMe = details.professional_id === user.id || details.doctor_id === user.id;
            return isTargetedToMe || myPaymentIds.has(p.id);
        }).map(p => {
            // Robust name resolution
            const patientName = p.patient?.full_name || 
                               myAppts?.find(a => a.patient_id === p.user_id)?.patient?.full_name ||
                               (p.details as any)?.patient_name || 
                               'GIVE Patient';
            return {
                ...p,
                display_patient_name: patientName
            };
        });
        
        setPayments(enriched);
    }
  };

  const applyPractice = (bundle: Awaited<ReturnType<typeof loadProfessionalPractice>>) => {
    setRealAppts(bundle.appointments);
    const pending = bundle.appointments.filter((a: any) => a.status === 'Pending').length;
    const upcoming = bundle.appointments.filter((a: any) => a.status === 'Upcoming').length;
    const completed = bundle.appointments.filter((a: any) => a.status === 'Completed').length;
    setRealStats({ total: bundle.appointments.length, pending, upcoming, completed });
    setPrescriptions(bundle.prescriptions);
    setReferrals(bundle.referrals);
    setDynamicRates(bundle.rates);
    setPayments(bundle.payments);
    setReferralDoctors(bundle.referralDoctors);
  };

  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;

    if (appointments?.length) {
      const mapped = appointments.map((a: any) => ({
        ...a,
        patient_id: a.patient?.id || a.patient_id,
        patient: { full_name: a.patient?.name || a.patient?.full_name, email: a.patient?.email },
        reason_for_visit: a.reasonForVisit || a.reason_for_visit,
      }));
      setRealAppts(mapped);
      setRealStats({
        total: mapped.length,
        pending: mapped.filter((a) => a.status === 'Pending').length,
        upcoming: mapped.filter((a) => a.status === 'Upcoming').length,
        completed: mapped.filter((a) => a.status === 'Completed').length,
      });
    }

    loadProfessionalPractice(user.id).then((bundle) => {
      if (!cancelled) applyPractice(bundle);
    });

    const reload = () => {
      loadProfessionalPractice(user.id).then((bundle) => {
        if (!cancelled) applyPractice(bundle);
      });
    };

    const channel = supabase.channel(`prof_db_sync_${user.id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'appointments' }, reload)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'referrals' }, reload)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'prescriptions' }, reload)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'payments' }, reload)
      .subscribe();

    const onWake = () => reload();
    window.addEventListener('focus', onWake);

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
      window.removeEventListener('focus', onWake);
    };
  }, [user?.id]);

  const updateStatus = async (id: string, status: string) => {
    const { data, error } = await supabase.from('appointments').update({ status }).eq('id', id).eq('doctor_id', user.id).select('id');
    if (error || !data?.length) {
      addNotification('Booking update failed', error?.message || 'You do not have permission to update this appointment.', 'error');
      return;
    }
    await fetchAppts();
    addNotification('Booking updated', status === 'Upcoming' ? 'Booking accepted. You can now open the patient chat.' : `Appointment marked ${status.toLowerCase()}.`, 'success');
  };

  const handleRefer = async (details: { referredDoctorId: string; reason: string }) => {
    if (!FEATURES.doctorReferrals || details.referredDoctorId === user.id) return;
    if (!referringPatient) return;
    
    const { error } = await supabase.from('referrals').insert([{
        patient_id: referringPatient.id,
        doctor_id: user.id,
        referred_doctor_id: details.referredDoctorId,
        reason: details.reason,
        status: 'pending'
    }]);

    if (!error) {
        const targetName = referralDoctors.find(doctor => doctor.id === details.referredDoctorId)?.name || 'the selected doctor';

        addNotification('Referral Sent', `Patient referred to ${targetName}`, 'success');
        setReferringPatient(null);
        loadProfessionalPractice(user.id).then(applyPractice);
    } else {
        addNotification('Error', `Failed to send referral: ${error.message}`, 'error');
    }
  };

  const today = new Date().toLocaleDateString('en-CA'); // Force YYYY-MM-DD in local time
  const todaysAppointments = realAppts.filter(a => a.date === today && (a.status === 'Upcoming' || a.status === 'Pending'));

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8 animate-fade-in">
      <div className="flex flex-col justify-between gap-6 border-b border-[#e8e5dc] pb-6 sm:pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Your practice</p>
            <h1 className="text-center font-serif text-3xl tracking-[-.045em] text-[#1c2b23] sm:text-4xl md:text-left">Professional Dashboard</h1>
            <p className="mt-2 truncate text-center text-sm font-medium text-[#69736b] sm:text-base md:text-left">Welcome back, {user.name}.</p>
            {user.hospitalName && (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#d6e5d7] bg-[#f1f7ef] px-3 py-1 text-sm font-semibold text-[#26704b]">
                <HospitalIcon className="h-4 w-4" />
                {user.hospitalName}
              </p>
            )}
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto rounded-full border border-[#e5e3db] bg-[#f2f0e9] p-1 scrollbar-hide no-scrollbar">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'appointments', label: 'Appointments' },
                { id: 'financials', label: 'Financials' },
                ...(FEATURES.doctorReferrals ? [{ id: 'referrals', label: 'Referrals' }] : [])
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    activeTab === tab.id 
                      ? 'bg-[#1d503b] text-white shadow-sm' 
                      : 'text-[#616960] hover:text-[#1d503b]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
          </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex flex-col items-center border border-[#e5e3db] bg-white p-4 text-center shadow-[0_3px_14px_rgba(29,56,45,0.035)] sm:items-start sm:p-6 sm:text-left">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#69736b] sm:text-sm">Total</p>
                <h3 className="text-xl font-bold text-[#25342b] sm:text-3xl">{stats.total}</h3>
            </div>
            <div className="flex flex-col items-center border border-[#eadfca] bg-[#fbf6ea] p-4 text-center sm:items-start sm:p-6 sm:text-left">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#98733c] sm:text-sm">Pending</p>
                <h3 className="text-xl font-bold text-[#795e32] sm:text-3xl">{stats.pending}</h3>
            </div>
            <div className="flex flex-col items-center border border-[#dce5e0] bg-[#f1f6f3] p-4 text-center sm:items-start sm:p-6 sm:text-left">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#52715d] sm:text-sm">Upcoming</p>
                <h3 className="text-xl font-bold text-[#315843] sm:text-3xl">{stats.upcoming}</h3>
            </div>
            <div className="flex flex-col items-center border border-[#d6e5d7] bg-[#f1f7ef] p-4 text-center sm:items-start sm:p-6 sm:text-left">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#52715d] sm:text-sm">Share</p>
                <h3 className="text-xl font-bold text-[#26704b] sm:text-3xl">{(dynamicRates?.doctor_share * 100).toFixed(0)}%</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <div className="overflow-hidden border border-[#e5e3db] bg-white shadow-[0_3px_14px_rgba(29,56,45,0.035)]">
                    <div className="flex items-center justify-between border-b border-[#efede6] bg-white p-5 sm:p-6">
                        <h3 className="font-serif text-xl tracking-[-.025em] text-[#25342b]">Today's Schedule</h3>
                        <button onClick={() => setActiveTab('appointments')} className="text-xs font-semibold text-[#26704b] hover:underline">View All</button>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {todaysAppointments.slice(0, 5).map(appt => (
                            <div key={appt.id} className="flex items-center justify-between p-5 transition-colors hover:bg-[#faf9f6] sm:p-6">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9eee5] font-bold text-[#26704b]">{appt.patient?.full_name?.charAt(0)}</div>
                                    <div>
                                        <p className="font-semibold text-[#25342b]">{appt.patient?.full_name}</p>
                                        <p className="text-xs text-[#69736b]">{appt.time} • {appt.type}</p>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full ${
                                    appt.status === 'Pending' ? 'bg-[#fbf6ea] text-[#795e32]' : 'bg-[#f1f7ef] text-[#26704b]'
                                }`}>
                                    {appt.status}
                                </span>
                            </div>
                        ))}
                        {todaysAppointments.length === 0 && (
                <div className="p-12 text-center text-slate-400 italic">No appointments scheduled for today.</div>
            )}
        </div>
    </div>

</div>

<div className="space-y-6">
                <div className="relative overflow-hidden bg-[#1d382d] p-6 text-white shadow-lg shadow-[#1d382d]/10">
                    <div className="relative z-10">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.19em] text-white/60">Financial Overview</p>
                        <h4 className="text-3xl font-black mb-1">₦{payments.reduce((acc, curr) => acc + Number(curr.amount), 0).toLocaleString()}</h4>
                        <p className="mb-6 text-xs font-medium text-white/65">Total Gross Consultations</p>
                        <button onClick={() => setActiveTab('financials')} className="w-full rounded-full bg-white/10 py-3 text-xs font-semibold text-white transition-all hover:bg-white/20">Wallet Details</button>
                    </div>
                    <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-[#c4d69d]/10 blur-3xl"></div>
                </div>
                
                
            </div>
          </div>
        </div>
      )}

      {activeTab === 'financials' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <CreditCardIcon className="h-6 w-6 text-sky-600" />
                        Recent Consultation Payments
                    </h3>
                    <div className="flex gap-2">
                        <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1">
                            Your Share: {(dynamicRates?.doctor_share * 100).toFixed(0)}%
                        </span>
                        <span className="bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1">
                            <InformationCircleIcon className="h-3 w-3" /> T+1 Settlement
                        </span>
                    </div>
                </div>
                <div className="p-0 sm:p-6">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm min-w-[500px]">
                            <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 tracking-wider border-b">
                                <tr>
                                    <th className="px-4 sm:px-6 py-4">Patient</th>
                                    <th className="px-4 sm:px-6 py-4">Gross Fee</th>
                                    <th className="px-4 sm:px-6 py-4">Date</th>
                                    <th className="px-4 sm:px-6 py-4 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {payments.map(p => (
                                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-slate-700">{p.display_patient_name}</td>
                                        <td className="px-6 py-4 text-slate-500 font-medium">₦{Number(p.amount).toLocaleString()}</td>
                                        <td className="px-6 py-4 text-slate-400 text-xs">{new Date(p.created_at).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold uppercase">Success</span>
                                        </td>
                                    </tr>
                                ))}
                                {payments.length === 0 && (
                                    <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400 italic">No payments recorded yet.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 text-[10px] text-slate-400 italic flex items-center gap-1">
                        <InformationCircleIcon className="h-3 w-3" />
                        Your {(dynamicRates?.doctor_share * 100).toFixed(0)}% share is programmatically routed to your linked bank account within 24 hours of successful payment.
                    </p>
                </div>
            </div>
          </div>
      )}

      {activeTab === 'appointments' && (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800">All Appointment Requests</h3>
            <button onClick={fetchAppts} className="text-sky-600 text-sm font-bold hover:underline">Refresh</button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                    <tr>
                        <th className="px-6 py-3">Patient</th>
                        <th className="px-6 py-3">Date & Time</th>
                        <th className="px-6 py-3">Type</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {realAppts.length === 0 && (
                        <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">No appointment requests found.</td></tr>
                    )}
                    {realAppts.map(appt => (
                        <tr key={`${appt.id}-${appt.status}`} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-4 sm:px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-slate-100 rounded-full flex-shrink-0 flex items-center justify-center text-slate-500 font-bold text-xs">{appt.patient?.full_name?.charAt(0)}</div>
                                    <div className="min-w-0">
                                        <p className="font-bold text-slate-700 text-sm truncate">{appt.patient?.full_name}</p>
                                        <p className="text-[10px] text-slate-400 truncate">{appt.reason_for_visit}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="text-sm">
                                    <div className="flex items-center gap-1.5 text-slate-700 font-medium"><CalendarIcon className="w-4 h-4 text-slate-400"/> {appt.date}</div>
                                    <div className="text-slate-500 text-xs">{appt.time}</div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-slate-600">{appt.type}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    appt.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                                    appt.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                                    appt.status === 'Upcoming' ? 'bg-sky-100 text-sky-700' :
                                    'bg-slate-100 text-slate-700'
                                }`}>{appt.status}</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex justify-end gap-2">
                                    {appt.status === 'Pending' && (
                                        <>
                                            <button onClick={() => updateStatus(appt.id, 'Upcoming')} className="px-3 py-1 bg-teal-500 text-white text-xs font-bold rounded-lg hover:bg-teal-600 transition shadow-sm">Accept</button>
                                            <button onClick={() => updateStatus(appt.id, 'Cancelled')} className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-lg hover:bg-red-100 transition">Decline</button>
                                        </>
                                    )}
                                    {appt.status === 'Upcoming' && (
                                        <>
                                            <button onClick={() => onMessagePatient({ id: appt.patient_id, name: appt.patient?.full_name || 'Patient' })} className="px-3 py-1 bg-sky-50 text-sky-700 text-xs font-bold rounded-lg">Chat</button>
                                            <button onClick={() => updateStatus(appt.id, 'Completed')} className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded" title="Mark Completed"><CheckCircleIcon className="w-5 h-5"/></button>
                                            {FEATURES.doctorReferrals && <button
                                                onClick={() => setReferringPatient({ id: appt.patient_id, name: appt.patient?.full_name })} 
                                                className="p-1.5 text-sky-600 hover:bg-sky-50 rounded" 
                                                title="Refer to another doctor"
                                            >
                                                <DoctorProfileIcon className="w-5 h-5"/>
                                            </button>}
                                            <button 
                                                onClick={() => setPrescribingPatient({ id: appt.patient_id, name: appt.patient?.full_name })} 
                                                className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded" 
                                                title="Prescribe Drug"
                                            >
                                                <PillIcon className="w-5 h-5"/>
                                            </button>
                                            <button onClick={() => updateStatus(appt.id, 'Cancelled')} className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Cancel">✗</button>
                                        </>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
      )}

      {activeTab === 'referrals' && (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Clinical Referrals Issued</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                        <tr>
                            <th className="px-6 py-3">Patient</th>
                            <th className="px-6 py-3">Referred To</th>
                            <th className="px-6 py-3">Reason</th>
                            <th className="px-6 py-3 text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                        {referrals.length === 0 && (
                            <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">No referrals issued yet.</td></tr>
                        )}
                        {referrals.map(r => (
                            <tr key={r.id}>
                                <td className="px-6 py-4 font-bold text-slate-700">{r.patient?.full_name}</td>
                                <td className="px-6 py-4 text-slate-600">
                                    {r.referred_doctor_id === user.id
                                      ? `From ${r.doctor?.full_name || 'another doctor'}`
                                      : `To ${r.referred_doctor?.full_name || 'Doctor'}`}
                                    <span className="ml-2 text-[10px] text-slate-400 uppercase font-bold">
                                        {r.referred_doctor_id === user.id ? '(Received)' : '(Sent)'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500 max-w-xs truncate">{r.reason}</td>
                                <td className="px-6 py-4 text-right">
                                    <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[10px] font-bold uppercase">{r.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Medical Prescriptions History</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                        <tr>
                            <th className="px-6 py-3">Patient</th>
                            <th className="px-6 py-3">Medication</th>
                            <th className="px-6 py-3">Dosage</th>
                            <th className="px-6 py-3">Pharmacy</th>
                            <th className="px-6 py-3 text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                        {prescriptions.length === 0 && (
                            <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">No prescriptions issued yet.</td></tr>
                        )}
                        {prescriptions.map(p => (
                            <tr key={p.id}>
                                <td className="px-6 py-4 font-bold text-slate-700">{p.patient?.full_name}</td>
                                <td className="px-6 py-4 text-slate-600">{p.medication?.name}</td>
                                <td className="px-6 py-4 text-slate-500">{p.dosage}</td>
                                <td className="px-6 py-4 text-slate-500">{p.pharmacy?.name}</td>
                                <td className="px-6 py-4 text-right">
                                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase">{p.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
      )}

      {referringPatient && FEATURES.doctorReferrals && (
          <ReferralModal 
            patient={referringPatient} 
            doctors={referralDoctors}
            onClose={() => setReferringPatient(null)} 
            onRefer={handleRefer}
          />
      )}
      {prescribingPatient && (
          <PrescribeModal 
            patient={prescribingPatient} 
            onClose={() => { setPrescribingPatient(null); fetchPrescriptions(); }}
          />
      )}
    </div>
  );
};

export default ProfessionalDashboard;
