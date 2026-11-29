import React from 'react';
import Footer from '../../components/Footer';
import PublicHeader from '../../components/PublicHeader';

export const metadata = {
  title: 'About MobileDoc | Mobile Healthcare International',
  description:
    'MobileDoc is the digital healthcare product of Mobile Healthcare International LTD — connecting patients across Nigeria to verified clinicians through teleconsultation, AI triage, and prescription care.',
};

const capabilities = [
  {
    title: 'Two-way teleconsultation',
    body: 'Patients connect with verified practitioners over high-definition video, audio, or in-platform messaging — so a consult can happen without a missed hospital visit.',
  },
  {
    title: 'AI-driven clinical triage',
    body: 'An intelligent first pass reads logged symptoms and routes the patient toward the right specialist — for example matching diabetic parameters with endocrinology — before a consult is booked.',
  },
  {
    title: 'Multilingual access',
    body: 'A translation layer helps patients describe symptoms in regional dialects with confidence, so language is not a barrier to being understood by a clinician.',
  },
  {
    title: 'Prescription adherence',
    body: 'Digital prescriptions can be received, purchased, and tracked, with automated reminders so treatment does not drop off after the consult ends.',
  },
];

const leaders = [
  {
    name: 'Dr Nnaji Samuel Ebube',
    role: 'Founder / President',
    org: 'Mobile Healthcare International',
    copy: 'Sets the institutional direction for Mobile Healthcare International and the MobileDoc product: expanding clinical access across Africa through secure digital care pipelines.',
  },
  {
    name: 'Dr Benjamin Odusanya',
    role: 'Chief Executive & Clinical Officer (CECO)',
    org: 'Clinical governance',
    copy: 'Heads state medical board credentialing, clinician verification, and the legal bounds of telemedicine workflow — so every practitioner on the network is accountable and every consult stays within professional rules.',
  },
  {
    name: 'Mukadaz Taofeeq',
    role: 'Software Engineer',
    org: 'Engineering',
    copy: 'Builds and maintains the MobileDoc platform, developing digital tools that connect patients with healthcare professionals and support care delivery.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] font-sans text-[#18271f]">
      <PublicHeader activePage="about" />

      <main>
        <section className="border-b border-[#e8e5dc] bg-[#f2f0e9]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">A product of Mobile Healthcare International LTD</p>
            <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] tracking-[-.055em] text-[#1c2b23] sm:text-7xl">
              Healthcare everywhere you go.
            </h1>
            <p className="mt-6 max-w-2xl text-base font-medium leading-7 text-[#616960] sm:text-lg sm:leading-8">
              MobileDoc is the clinical product of Mobile Healthcare International LTD. We replace geographic and language barriers with secure, instantaneous digital healthcare pipelines — from first triage to medication in hand.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d503b] px-6 text-sm font-bold text-white transition-colors hover:bg-[#143d2d]">
                Enter MobileDoc
              </a>
              <a href="#contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#d6d9d0] px-6 text-sm font-bold text-[#2c3b31] transition-colors hover:bg-white">
                Contact the team
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">The mission</p>
            <h2 className="font-serif text-3xl leading-tight tracking-[-.04em] text-[#1c2b23] sm:text-4xl">Democratize clinical access across Africa.</h2>
            <p className="mt-4 font-medium leading-relaxed text-[#616960]">
              Too many people still wait on distance, language, and overcrowded outpatient queues. MobileDoc is built so a patient in Enugu, Lagos, Abuja, or a rural cell can reach a verified clinician, understand the advice, and complete treatment — without the journey becoming the barrier.
            </p>
          </div>
          <div className="border border-[#e5e3db] bg-white p-6 sm:p-8">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">The why</p>
            <p className="font-medium leading-relaxed text-[#3d4b41]">
              Nigeria faces a critical healthcare gap: a roughly <span className="font-bold text-[#1c2b23]">1:2,000 doctor-to-patient</span> deficit, and about <span className="font-bold text-[#1c2b23]">75% of individuals miss physical hospital appointments</span>. Missed visits stall diagnosis, break medication plans, and deepen healthcare poverty.
            </p>
            <p className="mt-4 font-medium leading-relaxed text-[#616960]">
              MobileDoc is the bridge: virtual consultations, labs, hospital scheduling, and medication delivery in one verified network — so care is completed, not abandoned.
            </p>
          </div>
        </section>

        <section className="border-y border-[#e8e5dc] bg-[#f2f0e9] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">What MobileDoc does</p>
            <h2 className="mb-10 font-serif text-3xl tracking-[-.04em] text-[#1c2b23] sm:text-4xl">The care pipeline, end to end.</h2>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {capabilities.map((item) => (
                <article key={item.title} className="border border-[#e5e3db] bg-[#faf9f6] p-6 sm:p-7">
                  <h3 className="mb-3 text-lg font-bold text-[#25342b] sm:text-xl">{item.title}</h3>
                  <p className="font-medium leading-relaxed text-[#616960]">{item.body}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 max-w-3xl text-sm font-medium leading-6 text-[#70766e]">
              Around that core, patients can book hospitals and labs, keep records, and pay securely. Practitioners are credentialed before they practise on the platform. That is how MobileDoc stays a clinical product, not a generic chat app.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Leadership</p>
          <h2 className="mb-10 font-serif text-3xl tracking-[-.04em] text-[#1c2b23] sm:text-4xl">The people accountable for the network.</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {leaders.map((person) => (
              <article key={person.name} className="flex flex-col border border-[#e5e3db] bg-white p-6 sm:p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#e9eee5] text-base font-bold text-[#34714f]">
                  {person.name.split(' ').filter((p) => p !== 'Dr').map((p) => p[0]).slice(0, 2).join('')}
                </div>
                <h3 className="text-lg font-bold text-[#25342b]">{person.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[#26704b]">{person.role}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#858980]">{person.org}</p>
                <p className="mt-4 text-sm font-medium leading-relaxed text-[#616960]">{person.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#1d382d] py-16 text-[#f9f8f2] sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[.19em] text-[#b8cdbb]">Where we operate</p>
              <h2 className="mb-6 font-serif text-3xl tracking-[-.04em] sm:text-4xl">Nigeria first, digital hubs nationwide.</h2>
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#b8cdbb]">Primary corporate HQ</p>
                  <p className="mt-1 text-lg font-semibold">No 5 Amechi Awkunanaw, Enugu State, Nigeria</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#b8cdbb]">Regional operational cells</p>
                  <p className="mt-1 text-lg font-semibold">Lagos and Abuja Digital Logistics Hubs, Nigeria</p>
                </div>
              </div>
            </div>
            <div id="contact" className="scroll-mt-24 border border-white/15 bg-white/[.04] p-6 sm:p-8">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[.19em] text-[#b8cdbb]">Reach us</p>
              <ul className="space-y-4 text-sm font-medium">
                <li>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/55">Initiative</p>
                  <a className="break-all text-white transition-colors hover:text-[#b8cdbb]" href="mailto:mobilehealthcareinitiative@gmail.com">mobilehealthcareinitiative@gmail.com</a>
                </li>
                <li>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/55">Administration</p>
                  <a className="break-all text-white transition-colors hover:text-[#b8cdbb]" href="mailto:mobilehealthadmin@gmail.com">mobilehealthadmin@gmail.com</a>
                </li>
                <li>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/55">Support line</p>
                  <a className="text-white transition-colors hover:text-[#b8cdbb]" href="tel:+2349015581259">09015581259</a>
                </li>
                <li>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/55">Web</p>
                  <a className="text-white transition-colors hover:text-[#b8cdbb]" href="https://mobiledoc247.com" target="_blank" rel="noreferrer">mobiledoc247.com</a>
                </li>
              </ul>
              <p className="mt-8 text-sm leading-relaxed text-white/65">
                For clinician onboarding and credentialing questions, write the administration desk. For partnerships and community outreach, write the initiative desk.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
