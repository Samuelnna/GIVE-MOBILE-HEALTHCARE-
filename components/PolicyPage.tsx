import React from 'react';
import Footer from './Footer';
import PublicHeader from './PublicHeader';

export default function PolicyPage({ title, children, updated='20 October 2026' }: { title: string; children: React.ReactNode;updated?:string }) {
  return <div className="min-h-screen bg-[#faf9f6] text-[#424d44]">
    <PublicHeader />
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="mb-3 font-serif text-4xl tracking-[-.045em] text-[#1c2b23] sm:text-5xl">{title}</h1>
      <p className="mb-8 text-sm text-[#747a72]">Mobile Healthcare International LTD · Updated {updated}</p>
      <nav aria-label="Privacy and account" className="mb-10 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-[#26704b] underline underline-offset-4">
        <a href="/privacy-policy">Privacy policy</a><a href="/data-use">Data use</a><a href="/delete-account">Delete account</a>
      </nav>
      <div className="space-y-7 leading-relaxed [&_h2]:mb-2 [&_h2]:font-semibold [&_h2]:text-xl [&_h2]:text-[#24362b] [&_a]:text-[#26704b] [&_a]:underline [&_a]:underline-offset-4">{children}</div>
    </main><Footer />
  </div>;
}
