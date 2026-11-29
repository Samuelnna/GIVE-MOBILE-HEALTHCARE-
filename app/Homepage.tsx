'use client';

import React, { useState } from 'react';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';

interface HomepageProps {
  onGetStarted: () => void;
}

const WHATSAPP_URL = 'https://wa.me/2349015581259?text=Hello%20MobileDoc';
const APP_URL = '/downloads/mobiledoc.apk';

const appFeatures = [
  {
    title: 'AI triage',
    detail: 'Understand your next step before booking care.',
  },
  {
    title: 'Audio and video consultations',
    detail: 'Speak with healthcare professionals remotely.',
  },
  {
    title: 'Prescriptions and pharmacy',
    detail: 'Move from clinical advice to medication access.',
  },
  {
    title: 'Health news & articles',
    detail: 'Explore current health headlines and practical wellness reading.',
  },
];

const sponsors = [
  { name: 'Federal Ministry of Education', src: '/sponsors/fed min edu transparentbg.png', showLabel: true },
  { name: 'Federal Ministry of Youth and Development', src: '/sponsors/federal min youth.jpg', showLabel: false },
  { name: 'NESRI', src: '/sponsors/NESRI_Main_Logo_1774276786184-B-9OPLIi.png', showLabel: false },
  { name: 'NigComSat', src: '/sponsors/nigcomsat transparentbg.png', showLabel: false },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
      <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
      <path d="M10 2.75v9m0 0 3.25-3.25M10 11.75 6.75 8.5M4 14.5v2h12v-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12.04 2a9.92 9.92 0 0 0-8.5 15.03L2.2 21.8l4.88-1.28A9.93 9.93 0 1 0 12.04 2Zm0 18.06a8.08 8.08 0 0 1-4.1-1.12l-.3-.18-2.99.78.8-2.91-.2-.3a8.1 8.1 0 1 1 6.79 3.73Zm4.44-6.07c-.24-.12-1.43-.7-1.65-.78-.22-.08-.39-.12-.55.12-.16.24-.63.78-.77.94-.14.16-.28.18-.52.06-.23-.12-.98-.36-1.86-1.15-.69-.61-1.15-1.37-1.29-1.6-.13-.24-.01-.37.11-.49.1-.1.23-.27.35-.41.11-.14.15-.24.23-.4.08-.15.04-.29-.02-.4-.06-.12-.55-1.33-.75-1.82-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.63.3-.22.23-.83.8-.83 1.96s.85 2.28.97 2.44c.12.16 1.67 2.54 4.04 3.56.56.24 1 .39 1.34.5.56.17 1.07.15 1.47.09.45-.07 1.43-.59 1.63-1.15.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

export default function Homepage({ onGetStarted }: HomepageProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#faf9f6] text-[#18271f]">
      <header className="sticky top-0 z-40 border-b border-[#e9e7df] bg-[#faf9f6]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="/" className="flex items-center gap-2.5" aria-label="MobileDoc home">
            <img src="/mobiledoclogo.jpeg" alt="" className="h-10 w-10 rounded-full object-contain" />
            <span className="text-[19px] font-extrabold tracking-[-.045em] text-[#19372d]">MobileDoc</span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-[13px] font-semibold text-[#46524b] md:flex">
            <a href="#care" className="transition-colors hover:text-[#16724f]">Care with us</a>
            <a href="#features" className="transition-colors hover:text-[#16724f]">App features</a>
            <a href="#projects" className="transition-colors hover:text-[#16724f]">Our work</a>
            <a href="#partners" className="transition-colors hover:text-[#16724f]">Partners</a>
            <a href="/about" className="transition-colors hover:text-[#16724f]">About</a>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#287250] transition-colors hover:text-[#174832]">
              <WhatsAppIcon /> WhatsApp
            </a>
            <button onClick={onGetStarted} className="rounded-full bg-[#1d503b] px-5 py-3 text-[13px] font-bold text-white transition-colors hover:bg-[#143d2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d503b]">
              Get started <span aria-hidden="true" className="ml-1.5">↗</span>
            </button>
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dcded6] text-[#233b30] md:hidden"
          >
            {isMenuOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            )}
          </button>
        </div>

        {isMenuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 top-full border-b border-[#e9e7df] bg-[#faf9f6] px-5 pb-5 pt-2 shadow-lg shadow-black/5 md:hidden">
            <a href="#care" onClick={closeMenu} className="block border-b border-[#e9e7df] py-3.5 text-sm font-semibold">Care with us</a>
            <a href="#features" onClick={closeMenu} className="block border-b border-[#e9e7df] py-3.5 text-sm font-semibold">App features</a>
            <a href="#projects" onClick={closeMenu} className="block border-b border-[#e9e7df] py-3.5 text-sm font-semibold">Our work</a>
            <a href="#partners" onClick={closeMenu} className="block border-b border-[#e9e7df] py-3.5 text-sm font-semibold">Partners</a>
            <a href="/about" onClick={closeMenu} className="block border-b border-[#e9e7df] py-3.5 text-sm font-semibold">About</a>
            <div className="flex items-center gap-3 pt-4">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#d7dfd8] py-3 text-sm font-semibold text-[#287250]">
                <WhatsAppIcon /> WhatsApp
              </a>
              <button onClick={() => { closeMenu(); onGetStarted(); }} className="flex-1 rounded-full bg-[#1d503b] py-3 text-sm font-bold text-white">
                Get started
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[.94fr_1.06fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <div className="max-w-[570px]">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">
              <span className="h-px w-8 bg-[#a7b49f]" />
              A more connected kind of care
            </p>
            <h1 className="mt-6 font-serif text-[clamp(3.35rem,7vw,5.75rem)] leading-[.99] tracking-[-.065em] text-[#1c2b23]">
              Good care,<br />
              <span className="italic text-[#317453]">closer to you.</span>
            </h1>
            <p className="mt-6 max-w-[470px] text-base leading-7 text-[#616960] sm:text-lg sm:leading-8">
              From a first question to a conversation with a doctor, MobileDoc makes it easier to find your next step in healthcare.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={onGetStarted} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#1d503b] px-7 text-sm font-bold text-white transition-colors hover:bg-[#143d2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d503b]">
                Find care <ArrowIcon />
              </button>
              <a href={APP_URL} download className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-[#d6d9d0] px-6 text-sm font-bold text-[#2c3b31] transition-colors hover:border-[#1d503b] hover:bg-white">
                <DownloadIcon /> Get the Android app
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#e6e4dc] pt-5 text-xs font-medium text-[#687168]">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#498561]" /> Online doctor consultations</span>
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#498561]" /> Support on web, app and WhatsApp</span>
            </div>
          </div>

          <div className="lg:pl-3">
            <div className="relative overflow-hidden bg-[#e5e4dd]">
              <img
                src="/slid3.jpg"
                alt="Healthcare professionals working together to support a patient"
                fetchPriority="high"
                className="aspect-[1.13] w-full object-cover object-[center_38%] sm:aspect-[1.35] lg:aspect-[1.08]"
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-5 border-t border-[#dcded5] pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#647266]">Healthcare, made more human</p>
              <p className="max-w-56 text-right text-xs leading-5 text-[#747a72]">Here for the small questions and the important moments.</p>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-24 border-y border-[#e8e5dc] bg-[#f2f0e9]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-[.86fr_1.14fr] lg:items-end lg:gap-14">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">The care network</p>
                <h2 className="mt-4 max-w-xl font-serif text-4xl leading-[1.07] tracking-[-.045em] text-[#1c2b23] sm:text-5xl">
                  Everything you need to keep care moving.
                </h2>
              </div>
              <p className="max-w-xl pb-1 text-[15px] leading-7 text-[#616960]">
                MobileDoc connects patients with healthcare professionals, helping important steps stay connected from consultation to follow-up.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 xl:grid-cols-4">
              {appFeatures.map((feature, index) => (
                <article key={feature.title} className="min-h-48 border border-[#e2e0d7] bg-[#faf9f6] p-6 transition-colors hover:border-[#9eb5a1] sm:p-7">
                  <span className="text-sm font-bold tabular-nums text-[#26704b]">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="mt-8 text-lg font-bold tracking-[-.02em] text-[#25342b]">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#70766e]">{feature.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="care" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Built for real healthcare</p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl leading-[1.08] tracking-[-.045em] text-[#1c2b23] sm:text-5xl">
                A patient should not have to coordinate everything alone.
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#616960]">
                Use one secure platform to find care, communicate with professionals, manage appointments, view health records, and stay connected to the services that support your treatment.
              </p>
              <button onClick={onGetStarted} className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1d503b] px-6 text-sm font-bold text-white transition-colors hover:bg-[#143d2d]">
                Get started <ArrowIcon />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['Start with your need', 'Use triage or browse the care service that fits your situation.'],
                ['Reach the right service', 'Connect with a professional or schedule the next clinical step.'],
                ['Keep your record', 'Keep appointments, reports, referrals, and prescriptions together.'],
                ['Continue care', 'Follow up with less friction and more context.'],
              ].map(([title, detail], index) => (
                <article key={title} className="min-h-40 border border-[#e5e3db] bg-white p-5 sm:p-6">
                  <p className="text-xs font-semibold tabular-nums text-[#829080]">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="mt-5 text-base font-bold text-[#25342b]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#70766e]">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="care-in-life-heading" className="border-y border-[#e8e5dc] bg-[#f2f0e9]">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-14">
            <div className="max-w-md">
              <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Care beyond the screen</p>
              <h2 id="care-in-life-heading" className="mt-4 font-serif text-3xl leading-[1.08] tracking-[-.045em] text-[#1c2b23] sm:text-4xl">
                A little support goes a long way.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#70766e]">
                From speaking with a doctor to managing everyday medicines, MobileDoc helps you stay connected to your care.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              <figure>
                <img src="/pics/doc.jpg" alt="Doctor ready to help a patient" loading="lazy" className="aspect-[1.2] w-full object-cover object-[center_35%]" />
                <figcaption className="mt-2.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#647266]">A conversation with a doctor</figcaption>
              </figure>
              <figure>
                <img src="/pics/drugs.jpg" alt="Medicine tablets representing pharmacy support" loading="lazy" className="aspect-[1.2] w-full object-cover" />
                <figcaption className="mt-2.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#647266]">Support with everyday medication</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section aria-labelledby="whatsapp-assistant-heading" className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16 lg:py-24">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Meet the MobileDoc WhatsApp assistant</p>
            <h2 id="whatsapp-assistant-heading" className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-.045em] text-[#1c2b23] sm:text-5xl">
              A clearer next step, right in WhatsApp.
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-[#616960]">
              Start with a message. The MobileDoc bot can guide you through symptom questions, answer general health questions, or help you find a doctor and book a consultation.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-7 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#25734b] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1b5b3a]">
              <WhatsAppIcon /> Chat with MobileDoc
            </a>
            <p className="mt-5 max-w-lg text-xs leading-5 text-[#858980]">AI guidance is not a diagnosis or an emergency service.</p>
          </div>

          <div className="border-y border-[#dedfd5] py-2">
            <p className="px-1 pb-3 pt-4 text-[10px] font-bold uppercase tracking-[.17em] text-[#7d8c7c]">What you can do on WhatsApp</p>
            {[
              ['Check symptoms', 'A few focused questions, then a clearer next step.'],
              ['Ask a health question', 'Get a brief explanation and links to care.'],
              ['Find or book a doctor', 'Continue to a healthcare professional on MobileDoc.'],
              ['Talk to our team', 'Get help with a booking or one of our services.'],
            ].map(([title, detail], index) => (
              <div key={title} className="grid grid-cols-[34px_1fr] gap-3 border-t border-[#dedfd5] py-4 sm:grid-cols-[42px_1fr] sm:gap-4 sm:py-5">
                <span className="pt-0.5 text-xs font-semibold tabular-nums text-[#7d8c7c]">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-sm font-bold text-[#2a392f] sm:text-[15px]">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#70766e] sm:text-sm">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 bg-[#1d382d] text-[#f9f8f2]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-end lg:gap-16">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#b8cdbb]">Beyond the consultation</p>
                <h2 className="mt-4 max-w-lg font-serif text-4xl leading-[1.08] tracking-[-.045em] sm:text-5xl">Better access starts with people.</h2>
              </div>
              <p className="max-w-xl pb-1 text-[15px] leading-7 text-[#d0d9ce]">
                We&apos;re working on programmes that help address the cost of care and provide ongoing support for people living with chronic conditions.
              </p>
            </div>

            <div className="mt-10 grid border-t border-white/20 md:grid-cols-2">
              <article className="py-7 md:pr-10 md:py-9">
                <p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#b8cdbb]">Flagship project 01 · In development</p>
                <h3 className="mt-5 font-serif text-3xl tracking-[-.03em]">Mobile Healthcare Fund</h3>
                <p className="mt-3 max-w-lg text-sm leading-6 text-[#d0d9ce]">
                  A care-support fund being developed to help patients access essential healthcare and ease the financial barriers that can delay treatment.
                </p>
              </article>
              <article className="border-t border-white/20 py-7 md:border-l md:border-t-0 md:pl-10 md:py-9">
                <p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#b8cdbb]">Flagship project 02 · In development</p>
                <h3 className="mt-5 font-serif text-3xl tracking-[-.03em]">Help HEADS</h3>
                <p className="mt-3 max-w-lg text-sm leading-6 text-[#d0d9ce]">
                  A chronic-care initiative designed to help people stay connected to information, support and the care they need over time.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="partners" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="grid gap-4 sm:grid-cols-[.8fr_1.2fr] sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Working together</p>
              <h2 className="mt-3 font-serif text-3xl tracking-[-.04em] text-[#1c2b23] sm:text-4xl">In good company.</h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-[#747a72] sm:justify-self-end">We&apos;re grateful to the organisations supporting our work to make healthcare more accessible.</p>
          </div>
          <div className="mt-8 grid grid-cols-2 border-l border-t border-[#e5e3db] sm:mt-10 md:grid-cols-4">
            {sponsors.map((sponsor) => (
              <div key={sponsor.name} className="flex min-h-28 items-center justify-center border-b border-r border-[#e5e3db] bg-white px-5 py-6 sm:min-h-32 sm:px-7">
                {sponsor.showLabel ? (
                  <div className="flex w-full items-center justify-center gap-2.5">
                    <img src={sponsor.src} alt="" loading="lazy" className="h-14 w-[68px] shrink-0 object-cover object-left" />
                    <span className="max-w-32 text-xs font-bold leading-snug text-[#35463a] sm:text-sm">{sponsor.name}</span>
                  </div>
                ) : (
                  <img src={sponsor.src} alt={sponsor.name} loading="lazy" className="max-h-16 w-full object-contain" />
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="flex flex-col gap-7 bg-[#e9eee5] px-6 py-9 sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:justify-between lg:px-12">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Whenever you&apos;re ready</p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight tracking-[-.04em] text-[#1c2b23] sm:text-4xl">Your next step starts here.</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-[#616960]">Find care online or take MobileDoc with you on Android.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button onClick={onGetStarted} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1d503b] px-6 text-sm font-bold text-white transition-colors hover:bg-[#143d2d]">
                Get started <ArrowIcon />
              </button>
              <a href={APP_URL} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#cbd3c8] px-5 text-sm font-bold text-[#2c3b31] transition-colors hover:bg-white">
                <DownloadIcon /> Download app
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot onGetStarted={onGetStarted} />
    </div>
  );
}
