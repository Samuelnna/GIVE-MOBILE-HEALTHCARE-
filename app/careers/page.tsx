'use client';

import React, { FormEvent, useState } from 'react';
import Footer from '../../components/Footer';
import PublicHeader from '../../components/PublicHeader';
import { supabase } from '../../src/supabaseClient';

const specialties = ['Medical Doctor', 'Nurse', 'Pharmacist', 'Lab Scientist'];

const roleDetails = [
  {
    role: 'Medical Doctor',
    description: 'Provide online consultations, assess symptoms, explain care options, and guide patients to hospitals or laboratories when in-person care is needed.',
  },
  {
    role: 'Nurse',
    description: 'Support patient education, follow-up, health monitoring, and care navigation while helping patients feel heard throughout their care journey.',
  },
  {
    role: 'Pharmacist',
    description: 'Support safe medication use, answer medicine-related questions, review prescriptions, and help patients understand adherence and refills.',
  },
  {
    role: 'Lab Scientist',
    description: 'Help patients access the right tests, support digital result workflows, and contribute reliable laboratory insight to coordinated clinical care.',
  },
];

export default function CareersPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: '',
    hospital: '',
    digitalHealthcareExperience: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    const { error: insertError } = await supabase.from('career_applications').insert({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      specialty: form.specialty,
      hospital: form.hospital.trim() || null,
      experienced_in_digital_healthcare: form.digitalHealthcareExperience === 'Yes',
    });

    if (insertError) {
      setError('We could not submit your application right now. Please try again or contact support.');
    } else {
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', specialty: '', hospital: '', digitalHealthcareExperience: '' });
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#18271f]">
      <PublicHeader activePage="careers" />

      <main>
        <section className="border-b border-[#e8e5dc] bg-[#f2f0e9]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Careers at MobileDoc</p>
            <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] tracking-[-.055em] text-[#1c2b23] sm:text-7xl">Help make quality care easier to reach.</h1>
            <p className="mt-6 max-w-2xl text-base font-medium leading-7 text-[#616960] sm:text-lg sm:leading-8">
              Join a growing digital healthcare network where qualified professionals can consult patients online and help people get the right care, wherever they are.
            </p>
            <a href="#application" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d503b] px-6 text-sm font-bold text-white transition-colors hover:bg-[#143d2d]">Apply to join</a>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
          <div className="lg:pt-8">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">A better way to practise</p>
            <h2 className="font-serif text-3xl leading-tight tracking-[-.04em] text-[#1c2b23] sm:text-4xl">Bring your expertise to patients who need it.</h2>
            <p className="mt-5 leading-relaxed text-[#616960]">MobileDoc connects patients with healthcare professionals through secure digital consultations, messaging, referrals, and coordinated follow-up.</p>
            <div className="mt-8 space-y-3">
              {roleDetails.map((item) => (
                <article key={item.role} className="border border-[#e5e3db] bg-white p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e9eee5] text-sm font-bold text-[#26704b]">+</span>
                    <h3 className="font-bold text-[#25342b]">{item.role}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#616960]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div id="application" className="scroll-mt-24 border border-[#e5e3db] bg-white p-5 sm:p-8 lg:p-9">
            <div className="mb-7">
              <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Professional application</p>
              <h2 className="mt-2 font-serif text-2xl tracking-[-.035em] text-[#1c2b23]">Tell us about yourself</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#747a72]">We will review your details and contact you about the next step.</p>
            </div>

            {submitted ? (
              <div className="border border-[#d6e5d7] bg-[#f1f7ef] p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#26704b] text-2xl font-bold text-white">✓</div>
                <h3 className="mt-4 text-xl font-bold text-[#1c2b23]">Application received</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3d6149]">Thank you for your interest in MobileDoc. Our team will review your application and be in touch.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="mt-5 text-sm font-bold text-[#26704b] underline underline-offset-4">Submit another application</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block"><span className="mb-2 block text-sm font-semibold text-[#38463c]">Full name</span><input required value={form.name} onChange={(e) => updateField('name', e.target.value)} className="w-full rounded-lg border border-[#d9dcd4] bg-[#faf9f6] px-4 py-3 outline-none transition focus:border-[#52715d] focus:bg-white" placeholder="Your full name" /></label>
                  <label className="block"><span className="mb-2 block text-sm font-semibold text-[#38463c]">Email address</span><input required type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} className="w-full rounded-lg border border-[#d9dcd4] bg-[#faf9f6] px-4 py-3 outline-none transition focus:border-[#52715d] focus:bg-white" placeholder="you@example.com" /></label>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block"><span className="mb-2 block text-sm font-semibold text-[#38463c]">Contact phone number</span><input required type="tel" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} className="w-full rounded-lg border border-[#d9dcd4] bg-[#faf9f6] px-4 py-3 outline-none transition focus:border-[#52715d] focus:bg-white" placeholder="0800 000 0000" /></label>
                  <label className="block"><span className="mb-2 block text-sm font-semibold text-[#38463c]">Specialty</span><select required value={form.specialty} onChange={(e) => updateField('specialty', e.target.value)} className="w-full rounded-lg border border-[#d9dcd4] bg-[#faf9f6] px-4 py-3 outline-none transition focus:border-[#52715d] focus:bg-white"><option value="">Select your role</option>{specialties.map((specialty) => <option key={specialty}>{specialty}</option>)}</select></label>
                </div>
                <label className="block"><span className="mb-2 block text-sm font-semibold text-[#38463c]">Hospital or organisation <span className="font-normal text-[#858980]">(optional)</span></span><input value={form.hospital} onChange={(e) => updateField('hospital', e.target.value)} className="w-full rounded-lg border border-[#d9dcd4] bg-[#faf9f6] px-4 py-3 outline-none transition focus:border-[#52715d] focus:bg-white" placeholder="Where do you currently practise?" /></label>
                <fieldset><legend className="mb-3 text-sm font-semibold text-[#38463c]">Are you experienced in digital healthcare?</legend><div className="flex gap-3"><label className={`flex flex-1 cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm font-semibold transition ${form.digitalHealthcareExperience === 'Yes' ? 'border-[#7eaa86] bg-[#f1f7ef] text-[#26704b]' : 'border-[#d9dcd4] bg-[#faf9f6] text-[#616960]'}`}><input required type="radio" name="digitalHealthcareExperience" value="Yes" checked={form.digitalHealthcareExperience === 'Yes'} onChange={(e) => updateField('digitalHealthcareExperience', e.target.value)} className="accent-[#26704b]" />Yes</label><label className={`flex flex-1 cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm font-semibold transition ${form.digitalHealthcareExperience === 'No' ? 'border-[#7eaa86] bg-[#f1f7ef] text-[#26704b]' : 'border-[#d9dcd4] bg-[#faf9f6] text-[#616960]'}`}><input required type="radio" name="digitalHealthcareExperience" value="No" checked={form.digitalHealthcareExperience === 'No'} onChange={(e) => updateField('digitalHealthcareExperience', e.target.value)} className="accent-[#26704b]" />No</label></div></fieldset>
                {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
                <button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-[#1d503b] px-5 py-4 text-sm font-bold tracking-wide text-white transition hover:bg-[#143d2d] disabled:cursor-not-allowed disabled:opacity-60">{isSubmitting ? 'Sending application...' : 'Send application'}</button>
                <p className="text-center text-xs leading-relaxed text-[#858980]">By submitting, you agree that MobileDoc may contact you about this opportunity.</p>
              </form>
            )}
          </div>
        </section>

        <section className="border-y border-[#e8e5dc] bg-[#f2f0e9]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-20">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">After you apply</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-[-.04em] text-[#1c2b23] sm:text-4xl">A simple, respectful review process.</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-[#616960]">Your application helps us understand your background and the kind of care you can provide. We review every submission and contact suitable applicants about the next step.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="border border-[#e5e3db] bg-[#faf9f6] p-5">
                <span className="text-sm font-bold text-[#26704b]">01</span>
                <h3 className="mt-3 font-bold text-[#25342b]">Application review</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#616960]">Our team checks your professional details and preferred role.</p>
              </div>
              <div className="border border-[#e5e3db] bg-[#faf9f6] p-5">
                <span className="text-sm font-bold text-[#26704b]">02</span>
                <h3 className="mt-3 font-bold text-[#25342b]">Introductory contact</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#616960]">We reach out by email or phone to learn more about your availability.</p>
              </div>
              <div className="border border-[#e5e3db] bg-[#faf9f6] p-5">
                <span className="text-sm font-bold text-[#26704b]">03</span>
                <h3 className="mt-3 font-bold text-[#25342b]">Onboarding</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#616960]">Selected professionals continue through verification and platform orientation.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="bg-[#1d382d] px-6 py-10 text-[#f9f8f2] sm:px-10">
            <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#b8cdbb]">Before you submit</p>
            <div className="mt-4 grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="font-serif text-2xl tracking-[-.03em]">Come as you are, practise with care.</h2>
                <p className="mt-3 leading-relaxed text-white/75">You do not need previous digital-health experience to express interest. We value sound professional judgment, clear communication, patient respect, and a willingness to learn.</p>
              </div>
              <div className="space-y-3 text-sm font-semibold text-white/90">
                <p><span className="mr-2 text-[#b8cdbb]">✓</span>Use accurate contact details so our team can reach you.</p>
                <p><span className="mr-2 text-[#b8cdbb]">✓</span>Select the role that best matches your professional background.</p>
                <p><span className="mr-2 text-[#b8cdbb]">✓</span>Keep your professional credentials available for the verification stage.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
