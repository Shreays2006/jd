import React, { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  Upload,
  FileText,
  X,
  Building2,
  AlertCircle,
  Send,
  Sparkles,
} from 'lucide-react';

export type EntityName = 'JD Ferrocast' | 'Lotus Engineering' | 'Hitech Engineering';

export interface JobOpening {
  id: string;
  title: string;
  company: EntityName;
  department: string;
  location: string;
  experience: string;
  employmentType: 'Full-Time' | 'Contract' | 'Apprenticeship';
  summary: string;
  requirements: string[];
  isOpen: boolean;
}

/**
 * ============================================================================
 * OWNER-EDITABLE JOB OPENINGS LIST
 * ----------------------------------------------------------------------------
 * To add a new role: copy any object below and give it a unique `id`.
 * To pause/close a role without deleting it: set `isOpen: false`.
 * ============================================================================
 */
export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'jf-foundry-prod-eng',
    title: 'Foundry Production Engineer',
    company: 'JD Ferrocast',
    department: 'Foundry Operations',
    location: 'Belagavi, Karnataka',
    experience: '3–6 Years',
    employmentType: 'Full-Time',
    summary:
      'Lead shift-wise automated No-Bake / CO₂ moulding, 500 kW induction furnace melting schedules, and casting yield optimization for heavy SG & Grey Iron components.',
    requirements: [
      'B.E. / Diploma in Metallurgy or Mechanical Engineering',
      'Hands-on experience in Ductile (SG) & Grey Iron foundry operations (40 kg – 1 Ton)',
      'Familiarity with induction melting chemistry & defect root-cause analysis',
    ],
    isOpen: true,
  },
  {
    id: 'le-cnc-programmer',
    title: 'CNC Machine Operator / Programmer',
    company: 'Lotus Engineering',
    department: 'CNC Machining Park',
    location: 'Belagavi, Karnataka',
    experience: '2–5 Years',
    employmentType: 'Full-Time',
    summary:
      'Set up, program, and run 4-Axis Vertical Machining Centers (VMC), VTLs, and HMCs for precision earthmoving, tractor, and automotive castings.',
    requirements: [
      'Proficiency in Fanuc / Siemens CNC controllers & Mastercam programming',
      'Experience reading GD&T engineering blueprints and holding micron tolerances',
      'Strong tooling selection and cycle-time optimization skills',
    ],
    isOpen: true,
  },
  {
    id: 'jf-qa-cmm-engineer',
    title: 'Quality Assurance Engineer (CMM & Lab)',
    company: 'JD Ferrocast',
    department: 'Quality & Metrology',
    location: 'Belagavi, Karnataka',
    experience: '3–7 Years',
    employmentType: 'Full-Time',
    summary:
      'Oversee 3D Coordinate Measuring Machine (CMM) dimensional audits, optical spectrometer verification, UTM testing, and Digital Sand Testing Lab protocols.',
    requirements: [
      'Experience operating 3D CMM, spectrometer, UTM & metallurgical image analyzers',
      'Strong knowledge of IATF / ISO quality systems, PPAP, and 8D corrective reports',
      'Experience with OEM quality audits for Tata Hitachi, Kobelco, or TAFE',
    ],
    isOpen: true,
  },
  {
    id: 'he-elevator-assembly',
    title: 'Elevator Assembly Technician',
    company: 'Hitech Engineering',
    department: 'Traction & Motor Assembly',
    location: 'Belagavi, Karnataka',
    experience: '2–5 Years',
    employmentType: 'Full-Time',
    summary:
      'Assemble, align, and test indigenous gearless elevator traction motors, electromagnetic dual brakes, Heidenhain encoders, and OSG safety kits.',
    requirements: [
      'ITI / Diploma in Electrical or Mechanical Engineering',
      'Experience in precision motor assembly, dynamic balancing & brake calibration',
      'Commitment to OTIS, Schindler & TKE safety and cleanliness standards',
    ],
    isOpen: true,
  },
  {
    id: 'le-vtl-hmc-setter',
    title: 'VTL & HMC Machining Setter',
    company: 'Lotus Engineering',
    department: 'Heavy Machining',
    location: 'Belagavi, Karnataka',
    experience: '3–6 Years',
    employmentType: 'Full-Time',
    summary:
      'Manage heavy-duty Vertical Turning Lathes (VTL) and twin-pallet Horizontal Machining Centres for large sheaves, axle housings, and slew frames.',
    requirements: [
      'Proven experience on VTLs handling Ø 200 mm – Ø 1200 mm pulleys & housings',
      'Fixture alignment, bore gauge inspection & SPM cell coordination',
      'Ability to work across rotational plant shifts in Udyambagh, Belagavi',
    ],
    isOpen: true,
  },
  {
    id: 'jf-sand-lab-metallurgist',
    title: 'Metallurgist & Digital Sand Lab Specialist',
    company: 'JD Ferrocast',
    department: 'Metallurgy Lab',
    location: 'Belagavi, Karnataka',
    experience: '2–5 Years',
    employmentType: 'Full-Time',
    summary:
      'Monitor resin-bonded sand permeability, AFS grain fineness, core hardness, and microstructure nodularity across daily foundry melts.',
    requirements: [
      'Degree / Diploma in Metallurgical Engineering or Foundry Technology',
      'Hands-on control of Universal Strength Machine, Permeability Meter & Sieve Shaker',
      'Spectro-chemistry inoculation & SG treatment monitoring experience',
    ],
    isOpen: true,
  },
];

const ENTITY_FILTERS: Array<'All Openings' | EntityName> = [
  'All Openings',
  'JD Ferrocast',
  'Lotus Engineering',
  'Hitech Engineering',
];

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

export const CareersPage: React.FC = () => {
  // 3-Second Careers Intro Preloader State
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [preloaderFading, setPreloaderFading] = useState(false);

  // Filter & Form State
  const [activeFilter, setActiveFilter] = useState<'All Openings' | EntityName>('All Openings');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<EntityName>('JD Ferrocast');
  const [selectedRole, setSelectedRole] = useState<string>(
    JOB_OPENINGS.find((j) => j.isOpen)?.title ?? 'General Application / Other'
  );
  const [experienceYears, setExperienceYears] = useState('');
  const [currentCity, setCurrentCity] = useState('');
  const [coverMessage, setCoverMessage] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ role: string; company: string; name: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formSectionRef = useRef<HTMLElement | null>(null);

  const activeJobs = JOB_OPENINGS.filter((job) => job.isOpen);
  const filteredJobs =
    activeFilter === 'All Openings'
      ? activeJobs
      : activeJobs.filter((job) => job.company === activeFilter);

  // 3-second (3000ms) Careers Intro Preloader with scroll lock
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const fadeTimer = window.setTimeout(() => {
      setPreloaderFading(true);
    }, 3000);

    const hideTimer = window.setTimeout(() => {
      setPreloaderVisible(false);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }, 3500);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, []);

  const handleApplyForRole = (job: JobOpening) => {
    setSelectedCompany(job.company);
    setSelectedRole(job.title);
    setConfirmation(null);
    setFormError(null);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validateAndAttachFile = (file: File | undefined) => {
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    const validExt = ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setFormError('Invalid resume format. Please upload a .PDF, .DOC, or .DOCX file.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFormError('Resume exceeds 5 MB limit. Please upload a smaller file.');
      return;
    }
    setFormError(null);
    setResumeFile(file);
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setFormError('Please fill in Full Name, Email Address, and Phone / WhatsApp Number.');
      return;
    }
    if (!resumeFile) {
      setFormError('Please attach your Resume / CV (.pdf, .doc, or .docx, max 5 MB).');
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('email', email.trim());
      formData.append('phone', phone.trim());
      formData.append('company', selectedCompany);
      formData.append('role', selectedRole);
      formData.append('experience', experienceYears.trim());
      formData.append('city', currentCity.trim());
      formData.append('coverNote', coverMessage.trim());
      formData.append('resume', resumeFile);

      const response = await fetch('/api/applications', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.error ||
            'Unable to submit application right now. Please retry or email marketing@jdgroupindia.com.'
        );
      }

      setConfirmation({
        role: selectedRole,
        company: selectedCompany,
        name: fullName.trim(),
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Network error while submitting. Please retry or email marketing@jdgroupindia.com.';
      setFormError(`${msg} (You can also email your resume directly to marketing@jdgroupindia.com.)`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="editorial-subpage-theme">
      <style>{`
        @keyframes careers-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes careers-progress-fill {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes careers-fade-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .careers-ring-spin {
          animation: careers-spin 1.1s linear infinite;
        }
        .careers-bar-fill {
          animation: careers-progress-fill 3000ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .careers-fade-up {
          animation: careers-fade-up 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* 3-Second Careers Intro Preloader (Editorial Alabaster & Deep Emerald) */}
      {preloaderVisible && (
        <div
          role="status"
          aria-label="Loading JD Group Careers"
          className={`fixed inset-0 w-screen h-screen z-[99990] bg-[#F7F6F2] flex flex-col items-center justify-center px-6 transition-opacity duration-500 ${
            preloaderFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-65"
            style={{
              backgroundSize: '48px 48px',
              backgroundImage:
                'linear-gradient(to right, rgba(13, 36, 30, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 36, 30, 0.04) 1px, transparent 1px)',
            }}
          />

          <div className="relative flex flex-col items-center text-center max-w-md w-full">
            {/* 1. Centered Circular Logo Badge + Spinning Executive Emerald Ring */}
            <div className="relative w-[132px] h-[132px] flex items-center justify-center mb-7">
              <div
                aria-hidden="true"
                className="careers-ring-spin absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#0F5132]"
              />
              <div
                className="relative w-[118px] h-[118px] rounded-full bg-white flex items-center justify-center p-4 border border-[#E2DFD7]"
                style={{ boxShadow: '0 8px 24px rgba(13, 36, 30, 0.08)' }}
              >
                <img
                  src="/images/jd-logo.jpg"
                  alt="JD Group India Logo"
                  className="w-full h-full object-contain block"
                />
              </div>
            </div>

            {/* 2. Bold Uppercase Headline */}
            <h2 className="careers-fade-up font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.15em] text-[#0D241E]">
              WANT TO WORK WITH US
            </h2>

            {/* 3. Subtext */}
            <p className="careers-fade-up text-xs sm:text-sm font-mono-tech text-[#3F4643] mt-2.5">
              Careers at JD Ferrocast • Lotus Engineering • Hitech Engineering
            </p>

            {/* 4. Thin 3-Second Horizontal Progress Line (Emerald + Muted Brass Tip) */}
            <div className="w-56 sm:w-64 h-[3px] bg-[#E2DFD7] rounded-full overflow-hidden mt-6">
              <div
                className="careers-bar-fill h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #0F5132 0%, #0F5132 82%, #B59449 100%)',
                  boxShadow: '0 0 8px rgba(181, 148, 73, 0.45)',
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Careers Page Content */}
      <div className="pt-20 lg:pt-28">
        {/* 1. Page Hero Header */}
        <section className="relative py-16 sm:py-24 bg-[#F7F6F2] border-b border-[#E2DFD7] overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-65"
            style={{
              backgroundSize: '48px 48px',
              backgroundImage:
                'linear-gradient(to right, rgba(13, 36, 30, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 36, 30, 0.035) 1px, transparent 1px)',
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="subpage-eyebrow inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono-tech font-semibold tracking-[0.18em] uppercase mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#B59449]" />
                CAREERS AT JD GROUP • BELAGAVI, INDIA
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0D241E] tracking-tight leading-[1.08]">
                Build Your Engineering{' '}
                <span className="text-[#0F5132]">Career With Us</span>
              </h1>

              <p className="text-base sm:text-lg text-[#3F4643] mt-5 leading-relaxed max-w-2xl">
                Explore open opportunities across{' '}
                <span className="text-[#0D241E] font-semibold">JD Ferrocast</span>,{' '}
                <span className="text-[#0D241E] font-semibold">Lotus Engineering</span>, and{' '}
                <span className="text-[#0D241E] font-semibold">Hitech Engineering</span>. Join a 37-year Belagavi
                manufacturing powerhouse trusted by global OEMs.
              </p>

              <div className="flex flex-wrap items-center gap-6 mt-8 pt-6 border-t border-[#E2DFD7] text-xs font-mono-tech text-[#3F4643]">
                <span>
                  <strong className="text-[#0D241E] text-sm">{activeJobs.length}</strong> ACTIVE ROLES
                </span>
                <span>•</span>
                <span>
                  <strong className="text-[#0D241E] text-sm">3</strong> MANUFACTURING PLANTS
                </span>
                <span>•</span>
                <span>BELAGAVI, KARNATAKA</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Company Filter Bar & 3. Dynamic Job Openings Grid */}
        <section className="relative py-16 sm:py-24 bg-[#F7F6F2] border-b border-[#E2DFD7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold mb-2">
                  <Briefcase className="w-4 h-4" />
                  Open Positions
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D241E]">
                  Current Engineering &amp; Plant Openings
                </h2>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter openings by company">
                {ENTITY_FILTERS.map((entity) => {
                  const isActive = activeFilter === entity;
                  const count =
                    entity === 'All Openings'
                      ? activeJobs.length
                      : activeJobs.filter((j) => j.company === entity).length;
                  return (
                    <button
                      key={entity}
                      type="button"
                      onClick={() => setActiveFilter(entity)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#0F5132] text-white border-[#0F5132] shadow-sm'
                          : 'bg-white text-[#0D241E] border-[#D6D2C7] hover:border-[#0F5132]'
                      }`}
                    >
                      {entity}{' '}
                      <span className={`ml-1 font-mono-tech text-[10px] ${isActive ? 'text-white/85' : 'text-[#3F4643]'}`}>
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Job Cards Grid */}
            {filteredJobs.length === 0 ? (
              <div className="p-10 rounded-2xl bg-white border border-[#E2DFD7] text-center space-y-3">
                <p className="font-display text-lg font-bold text-[#0D241E]">
                  No open roles currently listed for {activeFilter}.
                </p>
                <p className="text-sm text-[#3F4643]">
                  You can still submit a General Application below for upcoming openings.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                  <article
                    key={job.id}
                    className="subpage-card p-6 rounded-2xl flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F7F6F2] border border-[#D8D2C5] text-[11px] font-mono-tech font-semibold text-[#B59449]">
                          <Building2 className="w-3 h-3" />
                          {job.company}
                        </span>
                        <span className="text-[11px] font-mono-tech text-[#3F4643] font-medium">
                          {job.employmentType}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl font-bold text-[#0D241E] leading-snug">
                          {job.title}
                        </h3>
                        <div className="text-xs font-mono-tech text-[#0F5132] font-semibold mt-1">
                          {job.department}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 text-xs text-[#3F4643]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#0F5132]" />
                          {job.experience}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#0F5132]" />
                          {job.location}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#3F4643] leading-relaxed">{job.summary}</p>

                      <div className="pt-2 space-y-2 border-t border-[#E2DFD7]">
                        <div className="text-[10px] font-mono-tech uppercase tracking-wider text-[#B59449] font-semibold">
                          Key Requirements
                        </div>
                        {job.requirements.map((req) => (
                          <div key={req} className="flex items-start gap-2 text-xs text-[#0D241E]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0F5132] shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleApplyForRole(job)}
                      className="btn-emerald w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-xs cursor-pointer"
                    >
                      Apply Now →
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4. Candidate Application Form (with Resume Upload) */}
        <section id="careers-apply-form" ref={formSectionRef} className="relative py-16 sm:py-24 bg-[#F7F6F2]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#B59449] font-semibold mb-2">
                <FileText className="w-4 h-4" />
                Candidate Application
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0D241E] tracking-tight">
                Submit Your Application &amp; Resume
              </h2>
              <p className="text-sm text-[#3F4643] mt-2">
                Apply directly to our Belagavi HR &amp; plant engineering leadership. Your application and resume are
                submitted securely to our recruitment database.
              </p>
            </div>

            {confirmation ? (
              <div className="p-8 rounded-3xl bg-white border-2 border-[#0F5132] shadow-lg space-y-5">
                <div className="w-12 h-12 rounded-2xl bg-[#0F5132] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono-tech uppercase tracking-wider text-[#B59449] font-semibold">
                    Application Submitted
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0D241E]">
                    Thank you, {confirmation.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[#3F4643] leading-relaxed">
                    Application received for <strong className="text-[#0D241E]">{confirmation.role}</strong> at{' '}
                    <strong className="text-[#0D241E]">{confirmation.company}</strong>. Our HR team will review your
                    resume and contact you shortly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setResumeFile(null);
                    setFullName('');
                    setEmail('');
                    setPhone('');
                    setExperienceYears('');
                    setCurrentCity('');
                    setCoverMessage('');
                  }}
                  className="btn-emerald-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Submit Another Application
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitApplication}
                className="p-6 sm:p-10 rounded-3xl bg-white border border-[#E2DFD7] shadow-md space-y-5"
              >
                {formError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-300 flex items-center gap-2.5 text-xs font-medium text-red-900">
                    <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                      FULL NAME *
                    </label>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Siddharth Patil"
                      className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="candidate@email.com"
                      className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                      PHONE / WHATSAPP NUMBER *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                      SELECT COMPANY *
                    </label>
                    <select
                      value={selectedCompany}
                      onChange={(e) => setSelectedCompany(e.target.value as EntityName)}
                      className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                    >
                      <option value="JD Ferrocast">JD Ferrocast</option>
                      <option value="Lotus Engineering">Lotus Engineering</option>
                      <option value="Hitech Engineering">Hitech Engineering</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                      ROLE APPLYING FOR *
                    </label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                    >
                      {activeJobs.map((job) => (
                        <option key={job.id} value={job.title}>
                          {job.title} ({job.company})
                        </option>
                      ))}
                      <option value="General Application / Other">General Application / Other</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                        TOTAL EXPERIENCE
                      </label>
                      <input
                        type="text"
                        value={experienceYears}
                        onChange={(e) => setExperienceYears(e.target.value)}
                        placeholder="e.g. 4 Years"
                        className="subpage-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                        CURRENT CITY
                      </label>
                      <input
                        type="text"
                        value={currentCity}
                        onChange={(e) => setCurrentCity(e.target.value)}
                        placeholder="Belagavi"
                        className="subpage-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                    BRIEF NOTE / COVER MESSAGE (OPTIONAL)
                  </label>
                  <textarea
                    rows={3}
                    value={coverMessage}
                    onChange={(e) => setCoverMessage(e.target.value)}
                    placeholder="Share key skills (e.g. No-Bake foundry, VMC/VTL programming, CMM inspection, or elevator motor assembly)..."
                    className="subpage-input w-full px-4 py-2.5 rounded-xl text-sm"
                  />
                </div>

                {/* Resume / CV Drag-and-Drop & Picker */}
                <div>
                  <label className="block text-[11px] font-mono-tech text-[#3F4643] font-semibold mb-1.5">
                    RESUME / CV ATTACHMENT (.PDF, .DOC, .DOCX — MAX 5 MB) *
                  </label>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => validateAndAttachFile(e.target.files?.[0])}
                    className="hidden"
                  />

                  {resumeFile ? (
                    <div className="p-4 rounded-2xl bg-[#F7F6F2] border border-[#0F5132] flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2.5 rounded-xl bg-[#0F5132]/10 text-[#0F5132] shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#0D241E] truncate">{resumeFile.name}</div>
                          <div className="text-[11px] font-mono-tech text-[#3F4643]">
                            {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="btn-emerald-outline px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          Change
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setResumeFile(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          aria-label="Remove attached resume"
                          className="p-1.5 rounded-lg text-[#3F4643] hover:text-[#0D241E] hover:bg-[#E2DFD7]/50 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        validateAndAttachFile(e.dataTransfer.files?.[0]);
                      }}
                      className={`p-6 rounded-2xl border-2 border-dashed transition-all text-center cursor-pointer ${
                        isDragging
                          ? 'border-[#0F5132] bg-[#0F5132]/5'
                          : 'border-[#D6D2C7] bg-[#F7F6F2]/60 hover:border-[#B59449]'
                      }`}
                    >
                      <Upload className="w-6 h-6 text-[#0F5132] mx-auto mb-2" />
                      <div className="text-sm font-semibold text-[#0D241E]">
                        Drag &amp; drop your resume here, or{' '}
                        <span className="text-[#0F5132] underline underline-offset-2">browse file</span>
                      </div>
                      <div className="text-xs font-mono-tech text-[#3F4643] mt-1">
                        Accepted formats: PDF, DOC, DOCX • Max 5 MB
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-emerald w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? 'Submitting...' : 'Submit Application →'}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
