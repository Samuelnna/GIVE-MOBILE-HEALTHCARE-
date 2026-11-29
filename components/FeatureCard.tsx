
import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, onClick }) => {
  return (
    <div 
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick();
        }
      }}
      className="group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-[1.25rem] border border-[#e5e3db] bg-white p-4 text-center shadow-[0_3px_14px_rgba(29,56,45,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd8cc] hover:shadow-[0_12px_30px_rgba(29,56,45,0.09)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26704b] sm:p-7"
    >
      <div className="absolute -right-16 -top-16 h-32 w-32 rounded-bl-full bg-[#f1f4ed] transition-colors duration-300 group-hover:bg-[#e9eee5]"></div>
      
      <div className="relative z-10 mb-4 rounded-2xl bg-[#f2f0e9] p-4 text-[#52715d] shadow-sm transition-all duration-300 group-hover:bg-[#1d503b] group-hover:text-white sm:mb-5 sm:p-5">
        {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { className: 'h-10 w-10' }) : icon}
      </div>
      <h3 className="relative z-10 mb-2 text-sm font-bold leading-tight text-[#25342b] transition-colors group-hover:text-[#26704b] sm:mb-3 sm:text-lg">{title}</h3>
      <p className="relative z-10 hidden text-xs font-medium leading-relaxed text-[#69736b] sm:block sm:text-sm">{description}</p>
      
      <div className="relative z-10 mt-4 flex items-center text-sm font-semibold text-[#26704b] transition-all group-hover:gap-2 sm:mt-5">
        <span>Explore Now</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 group-hover:ml-2 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
};

export default FeatureCard;