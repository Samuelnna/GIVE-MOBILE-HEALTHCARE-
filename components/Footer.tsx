import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 sm:gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src="/mobiledoclogo.jpeg" alt="MobileDoc Logo" className="h-14 w-14 rounded-2xl object-contain bg-white" />
              <span className="font-black text-2xl tracking-tight text-white">MobileDoc</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md font-medium">
              MobileDoc is the digital healthcare product of Mobile Healthcare International LTD — secure consults, triage, and medication access across Nigeria.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-3">Company</p>
            <ul className="space-y-2 text-sm font-semibold">
              <li><a href="/about" className="text-slate-300 hover:text-white">About</a></li>
              <li><a href="/careers" className="text-slate-300 hover:text-white">Careers</a></li>
              <li><a href="/about#contact" className="text-slate-300 hover:text-white">Contact</a></li>
              <li><a href="/privacy-policy" className="text-slate-300 hover:text-white">Privacy policy</a></li>
              <li><a href="/data-use" className="text-slate-300 hover:text-white">Data use</a></li>
              <li><a href="/delete-account" className="text-slate-300 hover:text-white">Delete account</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-3">Support</p>
            <a href="tel:+2349015581259" className="text-slate-300 text-sm font-semibold hover:text-white">09015581259</a>
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-500 mt-5 mb-3">HQ</p>
            <p className="text-slate-300 text-sm font-medium leading-relaxed">
              No 5 Amechi Awkunanaw<br />Enugu State, Nigeria
            </p>
          </div>
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-3">Follow us</p>
            <ul className="space-y-3 text-sm font-semibold">
              <li>
                <a href="https://www.instagram.com/mobilehealthcareinitiative?cnvx=bnF4OHo4cmN4YTc1" target="_blank" rel="noopener noreferrer" aria-label="Mobile Healthcare Initiative on Instagram" className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/profile.php?id=61576653209558" target="_blank" rel="noopener noreferrer" aria-label="Mobile Healthcare Initiative on Facebook" className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" /></svg>
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/mobile-healthcare-initiative/" target="_blank" rel="noopener noreferrer" aria-label="Mobile Healthcare Initiative on LinkedIn" className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M5.2 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM3.6 8.5h3.2v12H3.6v-12Zm5.2 0h3.1v1.6h.1c.4-.8 1.5-2 3.3-2 3.5 0 4.1 2.3 4.1 5.2v7.2h-3.2v-6.4c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2v6.5H8.8v-12Z" /></svg>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-6 text-center text-slate-500 text-xs sm:text-sm">
          <p>© {currentYear} MobileDoc. Powered by Mobile Healthcare International LTD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
