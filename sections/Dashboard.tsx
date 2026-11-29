
import React from 'react';
import type { Section, User } from '../types';
import FeatureCard from '../components/FeatureCard';
import { HospitalIcon, DoctorIcon, LabIcon, PharmacyIcon, CalendarIcon, MessageIcon, HeartPulseIcon, HeartIcon, ClipboardDocumentListIcon, SparklesIcon, CheckCircleIcon, VideoCameraIcon, LightBulbIcon } from '../components/IconComponents';
import HealthTopics from '../components/HealthTopics';
import HeroSlideshow from '../components/HeroSlideshow';
import { FEATURES } from '../src/features';

interface DashboardProps {
  user: User;
  setActiveSection: (section: Section) => void;
  openTriageBot: () => void;
  onOpenCreatePatient?: () => void;
  apiStatus?: string | null;
}

const Dashboard: React.FC<DashboardProps> = ({ user, setActiveSection, openTriageBot, onOpenCreatePatient, apiStatus }) => {

  return (
    <>
      <div className="bg-[#faf9f6]">
        <HeroSlideshow onAppointmentsClick={() => setActiveSection('Appointments')} />
        
        {apiStatus && (
            <div className="container mx-auto px-4 mt-6">
                 <div className="inline-flex items-center gap-2 border border-[#d6e5d7] bg-[#f1f7ef] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#26704b] animate-fade-in">
                    <CheckCircleIcon className="h-4 w-4" />
                    Network Status: {apiStatus}
                </div>
            </div>
        )}
      </div>

      <div id="services-section" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[.19em] text-[#52715d]">Welcome back, {user.name}</p>
          <h2 className="font-serif text-3xl tracking-[-.04em] text-[#1c2b23] sm:text-4xl">Your care, in one place</h2>
          <p className="mx-auto mt-3 max-w-xl px-2 text-sm font-medium leading-relaxed text-[#69736b] sm:text-base">Choose a service and take the next step in your healthcare journey.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
          {user.userType === 'professional' && onOpenCreatePatient && (
            <div className="col-span-2 md:col-span-1">
                <FeatureCard
                    icon={<SparklesIcon className="h-10 w-10 text-emerald-500" />}
                    title="AI Patient Intake"
                    description="Instantly create a new patient record from a description."
                    onClick={onOpenCreatePatient}
                />
            </div>
          )}
          <FeatureCard
            icon={<HeartPulseIcon className="h-10 w-10" />}
            title="AI Triage Assistant"
            description="Get an AI-powered triage, report, and virtual card for your symptoms."
            onClick={openTriageBot}
          />
          <FeatureCard
            icon={<ClipboardDocumentListIcon className="h-10 w-10" />}
            title="Patient Records"
            description="View your triage reports and care records."
            onClick={() => setActiveSection('Patient Records')}
          />
           <FeatureCard
            icon={<MessageIcon className="h-10 w-10" />}
            title="Messaging"
            description="Chat securely with your healthcare providers."
            onClick={() => setActiveSection('Messaging')}
          />
          <FeatureCard
            icon={<CalendarIcon className="h-10 w-10" />}
            title="Appointments"
            description="Manage your upcoming and past appointments."
            onClick={() => setActiveSection('Appointments')}
          />
          {FEATURES.hospitals && (
            <FeatureCard
              icon={<HospitalIcon className="h-10 w-10" />}
              title="Hospitals"
              description="Find accredited hospitals and their services."
              onClick={() => setActiveSection('Hospitals')}
            />
          )}
          <FeatureCard
            icon={<DoctorIcon className="h-10 w-10" />}
            title="Doctors"
            description="Consult with specialists across various fields."
            onClick={() => setActiveSection('Doctors')}
          />
          <FeatureCard
            icon={<VideoCameraIcon className="h-10 w-10" />}
            title="Audio & Video Consultations"
            description="Book a remote consultation with a healthcare professional."
            onClick={() => setActiveSection('Doctors')}
          />
          {FEATURES.labs && (
            <FeatureCard
              icon={<LabIcon className="h-10 w-10" />}
              title="Lab & Tests"
              description="Schedule lab tests and view your reports online."
              onClick={() => setActiveSection('Labs')}
            />
          )}
          <FeatureCard
            icon={<PharmacyIcon className="h-10 w-10" />}
            title="Pharmacy"
            description="Order prescriptions and wellness products."
            onClick={() => setActiveSection('Pharmacy')}
          />
          {user.userType === 'patient' && (
            <FeatureCard
              icon={<LightBulbIcon className="h-10 w-10" />}
              title="Health News & Articles"
              description="Browse recent health news and practical wellness articles."
              onClick={() => setActiveSection('Health Articles')}
            />
          )}
        </div>

        <a
          href="/about"
          className="mt-8 block border border-[#315843] bg-[#1d382d] p-6 text-white transition-colors hover:bg-[#254836] sm:mt-12 sm:p-10"
        >
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[.19em] text-[#b8cdbb]">Mobile Healthcare International</p>
          <h3 className="font-serif text-2xl tracking-[-.035em] sm:text-3xl">About MobileDoc</h3>
          <p className="mt-3 max-w-2xl font-medium leading-relaxed text-white/75">
            Learn who built the platform, how clinicians are verified, and how we bring care to Enugu, Lagos, Abuja, and rural cells.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#c5d8bd]">
            Read the story
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </a>
      </div>

      <HealthTopics />
    </>
  );
};

export default Dashboard;
