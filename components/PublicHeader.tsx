'use client';

import React, { useState } from 'react';

interface PublicHeaderProps {
  activePage?: 'about' | 'careers';
}

export default function PublicHeader({ activePage }: PublicHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClass = (page?: 'about' | 'careers') =>
    `transition-colors hover:text-[#26704b] ${activePage === page ? 'text-[#26704b]' : 'text-[#46524b]'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#e9e7df] bg-[#faf9f6]/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="/" className="flex items-center gap-2.5" aria-label="MobileDoc home">
          <img src="/mobiledoclogo.jpeg" alt="" className="h-10 w-10 rounded-full object-contain" />
          <span className="text-[19px] font-extrabold tracking-[-.045em] text-[#19372d]">MobileDoc</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 text-[13px] font-semibold md:flex">
          <a href="/about" aria-current={activePage === 'about' ? 'page' : undefined} className={linkClass('about')}>About</a>
          <a href="/careers" aria-current={activePage === 'careers' ? 'page' : undefined} className={linkClass('careers')}>Careers</a>
          <a href="/about#contact" className={linkClass()}>Contact</a>
        </nav>

        <a href="/" className="hidden rounded-full bg-[#1d503b] px-5 py-3 text-[13px] font-bold text-white transition-colors hover:bg-[#143d2d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d503b] md:inline-flex">
          Open MobileDoc <span aria-hidden="true" className="ml-1.5">↗</span>
        </a>

        <button
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="public-mobile-navigation"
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
        <nav id="public-mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 top-full border-b border-[#e9e7df] bg-[#faf9f6] px-5 pb-5 pt-2 shadow-lg shadow-black/5 md:hidden">
          <a href="/about" onClick={() => setIsMenuOpen(false)} className="block border-b border-[#e9e7df] py-3.5 text-sm font-semibold">About</a>
          <a href="/careers" onClick={() => setIsMenuOpen(false)} className="block border-b border-[#e9e7df] py-3.5 text-sm font-semibold">Careers</a>
          <a href="/about#contact" onClick={() => setIsMenuOpen(false)} className="block border-b border-[#e9e7df] py-3.5 text-sm font-semibold">Contact</a>
          <a href="/" onClick={() => setIsMenuOpen(false)} className="mt-4 block rounded-full bg-[#1d503b] px-5 py-3 text-center text-sm font-bold text-white">Open MobileDoc</a>
        </nav>
      )}
    </header>
  );
}
