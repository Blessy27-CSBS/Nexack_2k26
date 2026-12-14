import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UserPlus,
  Users,
  Trophy,
  Code2,
  Send,
  Star,
  Presentation,
  Flag,
  Calendar,
  Clock,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const STAGE_META = [
  {
    shortTitle: 'Registration',
    icon: UserPlus,
    to: '/register',
    ctaLabel: 'Register Your Squad',
    highlights: [
      'Complete online team & leader registration',
      'Select challenge track and upload payment proof'
    ]
  },
  {
    shortTitle: 'Team Formation & Check-in',
    icon: Users,
    to: '/my-team',
    ctaLabel: 'View Team Portal',
    highlights: [
      'Verify squad roster & QR pass at the check-in desk',
      'Receive participant kits, table allocation & Wi-Fi access'
    ]
  },
  {
    shortTitle: 'Hackathon Commencement',
    icon: Trophy,
    to: '/tracks',
    ctaLabel: 'Explore Tracks',
    highlights: [
      'Attend the opening keynote & problem statement briefing',
      'Review judging rubrics and technical constraints'
    ]
  },
  {
    shortTitle: 'Development Sprint',
    icon: Code2,
    to: '/mentors',
    ctaLabel: 'Meet Mentors',
    highlights: [
      '24-hour continuous build marathon across all labs',
      'Architect frontend, backend, AI, and live prototypes'
    ]
  },
  {
    shortTitle: 'Mentorship Checkpoints',
    icon: Send,
    to: '/mentors',
    ctaLabel: 'Mentor Guidelines',
    highlights: [
      'Round 1 & Round 2 architectural desk reviews',
      'Validate feasibility, UX clarity, and technical edge cases'
    ]
  },
  {
    shortTitle: 'Submission Lockdown',
    icon: Star,
    to: '/submit',
    ctaLabel: 'Submission Portal',
    highlights: [
      'Push final commits & verify GitHub repository access',
      'Submit live demo URL, pitch deck, and system summary'
    ]
  },
  {
    shortTitle: 'Grand Jury Evaluation',
    icon: Presentation,
    to: '/rules',
    ctaLabel: 'Judging Rules',
    highlights: [
      'Deliver live product demonstration before industry jury',
      'Defend system design, scalability, and business impact'
    ]
  },
  {
    shortTitle: 'Results & Valedictory',
    icon: Flag,
    to: '/results',
    ctaLabel: 'View Results',
    highlights: [
      'Official podium announcement & cash prize awards',
      'Distribution of trophies, certificates, and honors'
    ]
  }
];

const defaultTimelineItems = [
  {
    step: '01',
    phase: 'REGISTRATION PORTAL LAUNCH',
    stageLabel: 'Registration',
    title: 'Participant Intake & Team Registration',
    time: 'Day 01 — 09:00 AM',
    date: 'March 27, 2026',
    desc: 'Registration officially opens for collegiate teams nationwide. Submit team profiles, select preferred challenge domains, and complete verification.',
    status: 'COMPLETED'
  },
  {
    step: '02',
    phase: 'TEAM FORMATION & CHECK-IN',
    stageLabel: 'Team Formation & Check-in',
    title: 'Venue Arrival, Kit Issuance & QR Verification',
    time: 'Day 01 — 10:30 AM',
    date: 'March 27, 2026',
    desc: 'Campus arrival, physical desk verification, developer lanyard kit distribution, Wi-Fi credentials issuance, and desk allocation.',
    status: 'ACTIVE'
  },
  {
    step: '03',
    phase: 'HACKATHON COMMENCEMENT',
    stageLabel: 'Hackathon Commencement',
    title: 'Opening Keynote & Problem Statement Release',
    time: 'Day 01 — 11:30 AM',
    date: 'March 27, 2026',
    desc: 'Inaugural address by department leadership and industry guests. Detailed challenge parameters and evaluation rubrics unlocked.',
    status: 'UPCOMING'
  },
  {
    step: '04',
    phase: 'SPRINT DEVELOPMENT',
    stageLabel: 'Development Sprint',
    title: '24-Hour Code Marathon & Architecture Sprint',
    time: 'Day 01 — 12:00 PM',
    date: 'March 27, 2026',
    desc: 'Non-stop hacking begins across all halls. High-speed network connectivity, continuous refreshments, and late-night development sprint.',
    status: 'UPCOMING'
  },
  {
    step: '05',
    phase: 'MENTORSHIP CHECKPOINTS',
    stageLabel: 'Mentorship Checkpoints',
    title: 'Round 1 & Round 2 Technical Review Desks',
    time: 'Day 01 — 06:00 PM & 11:00 PM',
    date: 'March 27, 2026',
    desc: 'Technical architects and industry experts conduct direct desk reviews, stress-test logic, and advise on optimization paths.',
    status: 'UPCOMING'
  },
  {
    step: '06',
    phase: 'SUBMISSION LOCKDOWN',
    stageLabel: 'Submission Lockdown',
    title: 'GitHub Commit Freeze & Submission Portals Lock',
    time: 'Day 02 — 12:00 PM',
    date: 'March 28, 2026',
    desc: 'All code commits finalized on GitHub repositories. System architecture documents, demo video links, and deployment endpoints locked.',
    status: 'UPCOMING'
  },
  {
    step: '07',
    phase: 'GRAND JURY EVALUATION',
    stageLabel: 'Grand Jury Evaluation',
    title: 'Auditorium Pitch Defense & Working Demos',
    time: 'Day 02 — 01:30 PM',
    date: 'March 28, 2026',
    desc: 'Shortlisted finalist teams present live product demonstrations and defend technical architectures in front of distinguished jury panels.',
    status: 'UPCOMING'
  },
  {
    step: '08',
    phase: 'RESULTS & VALEDICTORY',
    stageLabel: 'Results & Valedictory',
    title: 'Podium Honors, Cash Prize Awards & Closure',
    time: 'Day 02 — 04:30 PM',
    date: 'March 28, 2026',
    desc: 'Grand announcement of winners, trophy distribution, cash awards, certificates of merit, and closing ceremonies.',
    status: 'UPCOMING'
  }
];

const getStatusBadgeStyle = (status) => {
  const s = (status || 'UPCOMING').toUpperCase();
  if (s === 'COMPLETED') {
    return {
      wrapper: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
      dot: 'bg-emerald-400'
    };
  }
  if (s === 'ACTIVE') {
    return {
      wrapper: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
      dot: 'bg-amber-400 animate-ping'
    };
  }
  return {
    wrapper: 'bg-purple-500/15 border-purple-500/35 text-purple-300',
    dot: 'bg-purple-400'
  };
};

const TimelineSection = ({ timeline = [] }) => {
  const displayItems = useMemo(() => {
    if (timeline && timeline.length >= 4) {
      return timeline.map((item, idx) => {
        const fallbackMeta = STAGE_META[idx % STAGE_META.length];
        return {
          step: String(idx + 1).padStart(2, '0'),
          phase: `PHASE_${String(idx + 1).padStart(2, '0')}`,
          stageLabel: item.title,
          title: item.title,
          time: item.time || `Phase ${idx + 1}`,
          date: item.date || 'Event Day',
          desc: item.description || '',
          status: idx === 0 ? 'COMPLETED' : idx === 1 ? 'ACTIVE' : 'UPCOMING',
          meta: fallbackMeta
        };
      });
    }

    return defaultTimelineItems.map((item, idx) => ({
      ...item,
      meta: STAGE_META[idx % STAGE_META.length]
    }));
  }, [timeline]);

  const [activeIdx, setActiveIdx] = useState(0);
  const desktopItemRefs = useRef([]);
  const mobileItemRefs = useRef([]);
  const isHoveringRef = useRef(false);
  const hoverCooldownUntilRef = useRef(0);
  const lastInteractionScrollYRef = useRef(null);

  useEffect(() => {
    if (activeIdx >= displayItems.length) {
      setActiveIdx(0);
    }
  }, [displayItems.length, activeIdx]);

  // Automatic Scroll Detection via IntersectionObserver (Desktop & Mobile)
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const visibleSet = new Set();

    const updateClosestVisible = () => {
      if (isHoveringRef.current) return;
      if (Date.now() < hoverCooldownUntilRef.current) return;
      if (
        lastInteractionScrollYRef.current !== null &&
        Math.abs(window.scrollY - lastInteractionScrollYRef.current) < 12
      ) {
        return;
      }

      if (visibleSet.size === 0) return;

      const isDesktop = window.innerWidth >= 1024;
      const refs = isDesktop ? desktopItemRefs.current : mobileItemRefs.current;
      const targetLine = window.innerHeight * (isDesktop ? 0.45 : 0.38);

      let bestIdx = null;
      let minDist = Infinity;

      visibleSet.forEach((idx) => {
        const el = refs[idx];
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.height === 0) return;
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetLine);
        if (dist < minDist) {
          minDist = dist;
          bestIdx = idx;
        }
      });

      if (bestIdx !== null) {
        setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx));
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-milestone-idx'));
          if (Number.isNaN(idx)) return;
          if (entry.isIntersecting) {
            visibleSet.add(idx);
          } else {
            visibleSet.delete(idx);
          }
        });
        updateClosestVisible();
      },
      {
        root: null,
        rootMargin: '-18% 0px -28% 0px',
        threshold: [0.15, 0.4, 0.75]
      }
    );

    const observeAll = () => {
      observer.disconnect();
      visibleSet.clear();
      const isDesktop = window.innerWidth >= 1024;
      const refs = isDesktop ? desktopItemRefs.current : mobileItemRefs.current;
      refs.forEach((el) => {
        if (el) observer.observe(el);
      });
    };

    observeAll();

    const handleScroll = () => {
      if (isHoveringRef.current) return;
      if (
        lastInteractionScrollYRef.current === null ||
        Math.abs(window.scrollY - lastInteractionScrollYRef.current) >= 12
      ) {
        hoverCooldownUntilRef.current = 0;
        lastInteractionScrollYRef.current = null;
        updateClosestVisible();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', observeAll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', observeAll);
    };
  }, [displayItems.length]);

  const activateMilestone = (idx, isHover = false) => {
    if (isHover) {
      isHoveringRef.current = true;
    }
    hoverCooldownUntilRef.current = Date.now() + 900;
    lastInteractionScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : null;
    setActiveIdx(idx);
  };

  const handleListMouseLeave = () => {
    isHoveringRef.current = false;
    hoverCooldownUntilRef.current = Date.now() + 500;
    lastInteractionScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : null;
  };

  const handlePrev = () => {
    activateMilestone(activeIdx > 0 ? activeIdx - 1 : displayItems.length - 1);
  };

  const handleNext = () => {
    activateMilestone(activeIdx < displayItems.length - 1 ? activeIdx + 1 : 0);
  };

  const totalCount = displayItems.length;
  const activeItem = displayItems[activeIdx] || displayItems[0];
  const activeMeta = activeItem?.meta || STAGE_META[0];
  const ActiveIcon = activeMeta.icon;
  const progressRatio = totalCount > 1 ? (activeIdx / (totalCount - 1)) * 100 : 100;
  const stepBarPercent = totalCount > 0 ? ((activeIdx + 1) / totalCount) * 100 : 100;
  const formattedStep = String(activeIdx + 1).padStart(2, '0');
  const formattedTotal = String(totalCount).padStart(2, '0');
  const statusStyles = getStatusBadgeStyle(activeItem?.status);

  return (
    <section
      id="event-timeline"
      aria-label="Event Timeline and Milestones"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/[0.08] overflow-hidden"
    >
      {/* Subtle On-Brand Ambient Glows (Emerald & Amber) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-0 w-[480px] h-[480px] bg-emerald-500/[0.04] rounded-full blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 right-0 w-[480px] h-[480px] bg-amber-500/[0.035] rounded-full blur-[160px]"
      />

      {/* Editorial Section Top Tag (Matches all other sections on site) */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-12 sm:mb-16 border-b border-white/[0.08] pb-6 relative z-10">
        <div className="flex items-center space-x-3">
          <span className="font-mono text-xs font-bold text-emerald-400 tracking-widest uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            // 05 CHRONOLOGY
          </span>
          <span className="text-zinc-600 font-mono text-xs hidden sm:inline">——</span>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest hidden sm:inline">
            EVENT TIMELINE & MILESTONES
          </span>
        </div>

        <Link
          to="/timeline"
          className="text-xs font-mono uppercase tracking-widest text-emerald-400 hover:text-emerald-300 flex items-center space-x-1.5 group transition-colors"
        >
          <span>VIEW FULL SCHEDULE</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Editorial Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="max-w-3xl mb-12 sm:mb-14 relative z-10"
      >
        <h2 className="font-heading font-black text-4xl sm:text-6xl text-white tracking-tight leading-[0.95] uppercase mb-4">
          THE HACKATHON <span className="text-gradient">TIMELINE</span>
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-sans">
          Synchronized milestones from registration to podium closure. Hover, click, or scroll through each phase to inspect live timings and actions.
        </p>
      </motion.div>

      {/* ================================================================
          DESKTOP LAYOUT (lg+): Aligned Equal-Height Split View
         ================================================================ */}
      <div className="hidden lg:grid grid-cols-12 gap-6 xl:gap-8 items-stretch relative z-10">
        {/* LEFT COLUMN: 8 Aligned Interactive Milestones */}
        <div
          className="col-span-5 rounded-3xl border border-white/[0.08] bg-zinc-950/75 p-4 xl:p-5 flex flex-col justify-between"
          onMouseLeave={handleListMouseLeave}
        >
          <div className="relative flex-1 flex flex-col justify-between">
            {/* Vertical Line aligned precisely through the 32px node column center (1px border + 16px = 17px) */}
            <div
              aria-hidden="true"
              className="absolute left-[16px] top-[28px] bottom-[28px] w-[2px] bg-white/[0.08] rounded-full overflow-hidden"
            >
              <motion.div
                className="w-full rounded-full bg-gradient-to-b from-emerald-400 via-emerald-500 to-amber-400 shadow-[0_0_10px_rgba(16,185,129,0.6)]"
                initial={{ height: '0%' }}
                animate={{ height: `${progressRatio}%` }}
                transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              />
            </div>

            <div className="flex-1 flex flex-col justify-between gap-1.5 relative z-10">
              {displayItems.map((item, idx) => {
                const Icon = item.meta.icon;
                const isActive = idx === activeIdx;
                const isVisited = idx < activeIdx;

                return (
                  <button
                    key={item.step}
                    type="button"
                    ref={(el) => {
                      desktopItemRefs.current[idx] = el;
                    }}
                    data-milestone-idx={idx}
                    onMouseEnter={() => activateMilestone(idx, true)}
                    onFocus={() => activateMilestone(idx, true)}
                    onClick={() => activateMilestone(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full text-left flex items-center gap-3 pr-3 py-2.5 rounded-2xl transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      isActive
                        ? 'bg-gradient-to-r from-emerald-500/[0.14] via-emerald-500/[0.06] to-transparent border border-emerald-500/35 shadow-[0_0_24px_rgba(16,185,129,0.1)]'
                        : 'border border-transparent hover:bg-white/[0.03] hover:border-white/[0.06]'
                    }`}
                  >
                    {/* Fixed 32px Node Column centered over left-[15px] track */}
                    <span className="w-8 flex items-center justify-center flex-shrink-0">
                      {isActive ? (
                        <motion.span
                          layoutId="timeline-active-node"
                          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                          className="w-6 h-6 rounded-full border-2 border-emerald-400 bg-zinc-950 shadow-[0_0_14px_rgba(16,185,129,0.7)] flex items-center justify-center"
                        >
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </motion.span>
                      ) : (
                        <span
                          className={`w-2.5 h-2.5 rounded-full transition-colors ${
                            isVisited
                              ? 'bg-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.5)]'
                              : 'bg-zinc-900 border-2 border-zinc-600'
                          }`}
                        />
                      )}
                    </span>

                    {/* Step Number */}
                    <span
                      className={`font-mono text-xs font-bold w-5 flex-shrink-0 transition-colors ${
                        isActive
                          ? 'text-emerald-400'
                          : isVisited
                          ? 'text-emerald-400/75'
                          : 'text-zinc-500'
                      }`}
                    >
                      {item.step}
                    </span>

                    {/* Icon Box */}
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                        isActive
                          ? 'bg-emerald-500 text-black shadow-neon-emerald'
                          : 'bg-white/[0.04] border border-white/[0.08] text-zinc-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>

                    {/* Label & Schedule Summary */}
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block font-heading font-bold text-sm leading-tight truncate transition-colors ${
                          isActive ? 'text-white' : 'text-zinc-300'
                        }`}
                      >
                        {item.stageLabel}
                      </span>
                      <span className="block text-[11px] font-mono text-zinc-500 truncate mt-0.5">
                        {item.time}
                      </span>
                    </span>

                    {/* Subtle Active Arrow Indicator */}
                    <ChevronRight
                      className={`w-4 h-4 flex-shrink-0 transition-all ${
                        isActive ? 'text-emerald-400 translate-x-0.5' : 'text-zinc-700'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Aligned Dynamic Milestone Detail Panel */}
        <div className="col-span-7 flex flex-col">
          <div className="flex-1 rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-zinc-900/90 via-zinc-950 to-[#07080a] p-7 xl:p-9 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            {/* Soft Inner Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/[0.07] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-amber-500/[0.05] blur-3xl"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="relative z-10 flex-1 flex flex-col justify-between space-y-6"
              >
                {/* Top Metadata Row */}
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                    <div className="flex items-center space-x-3">
                      <span className="px-3 py-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold tracking-wider uppercase">
                        PHASE {activeItem.step}
                      </span>
                      <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider hidden xl:inline">
                        // {activeItem.phase}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-[11px] font-mono font-bold uppercase tracking-wider ${statusStyles.wrapper}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${statusStyles.dot}`} />
                      <span>{activeItem.status}</span>
                    </span>
                  </div>

                  {/* Title & Icon Block */}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.15)]">
                      <ActiveIcon className="w-7 h-7" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading font-black text-2xl xl:text-3xl text-white tracking-tight leading-tight uppercase">
                        {activeItem.stageLabel}
                      </h3>
                      <p className="text-xs sm:text-sm font-mono text-emerald-400/90 mt-1">
                        {activeItem.title}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
                    {activeItem.desc}
                  </p>

                  {/* Aligned 2-Column Date & Time Telemetry */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                          Event Date
                        </span>
                        <span className="block font-mono text-xs sm:text-sm font-bold text-white truncate mt-0.5">
                          {activeItem.date}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-4 h-4 text-amber-400" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                          Schedule Window
                        </span>
                        <span className="block font-mono text-xs sm:text-sm font-bold text-amber-300 truncate mt-0.5">
                          {activeItem.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Stage Key Highlights */}
                  <div className="p-4 rounded-2xl bg-zinc-900/70 border border-white/[0.06] space-y-2.5">
                    <span className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                      // KEY MILESTONE ACTIONS
                    </span>
                    <div className="space-y-2">
                      {activeMeta.highlights.map((line, hIdx) => (
                        <div key={hIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-zinc-300 font-sans">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Aligned Panel Footer: Primary CTA + Stepper Controls */}
                <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to={activeMeta.to}
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 hover:from-emerald-400 hover:to-amber-300 text-black font-heading font-black text-xs uppercase tracking-wider shadow-neon-emerald hover:scale-[1.02] transition-transform group"
                  >
                    <span>{activeMeta.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 text-black transition-transform group-hover:translate-x-1" />
                  </Link>

                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous milestone"
                      className="w-9 h-9 rounded-xl border border-white/10 bg-white/[0.03] hover:border-emerald-500/40 hover:bg-emerald-500/10 text-zinc-400 hover:text-emerald-400 flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center space-x-2 px-2">
                      <span className="font-mono text-xs font-bold whitespace-nowrap">
                        <span className="text-emerald-400">{formattedStep}</span>
                        <span className="text-zinc-600 mx-1">/</span>
                        <span className="text-zinc-400">{formattedTotal}</span>
                      </span>
                      <div className="w-16 h-1.5 bg-white/[0.08] rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-emerald-400 to-amber-400 rounded-full"
                          animate={{ width: `${stepBarPercent}%` }}
                          transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next milestone"
                      className="w-9 h-9 rounded-xl border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ================================================================
          MOBILE & TABLET LAYOUT (< lg): Quick Jump Pills + Scroll Timeline
         ================================================================ */}
      <div className="lg:hidden relative z-10 space-y-6">
        {/* Quick Horizontal Phase Selector for Effortless Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {displayItems.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => activateMilestone(idx)}
                className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold whitespace-nowrap border transition-all flex items-center space-x-2 flex-shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 shadow-[0_0_14px_rgba(16,185,129,0.2)]'
                    : 'bg-zinc-950/70 border-white/[0.08] text-zinc-400 hover:border-white/20'
                }`}
              >
                <span className={isActive ? 'text-emerald-400' : 'text-zinc-500'}>{item.step}</span>
                <span>{item.stageLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Vertical Scroll-Triggered Timeline */}
        <div className="relative pl-8 space-y-4">
          {/* Vertical Track centered exactly inside left 24px node column (12px center) */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-white/[0.08] rounded-full overflow-hidden"
          >
            <motion.div
              className="w-full rounded-full bg-gradient-to-b from-emerald-400 via-emerald-500 to-amber-400"
              animate={{ height: `${progressRatio}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            />
          </div>

          {displayItems.map((item, idx) => {
            const Icon = item.meta.icon;
            const isActive = idx === activeIdx;
            const isVisited = idx < activeIdx;
            const itemStatusStyle = getStatusBadgeStyle(item.status);

            return (
              <motion.div
                key={item.step}
                ref={(el) => {
                  mobileItemRefs.current[idx] = el;
                }}
                data-milestone-idx={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                onClick={() => activateMilestone(idx)}
                className="relative"
              >
                {/* Node aligned on vertical track */}
                <div className="absolute -left-8 top-5 w-6 h-6 flex items-center justify-center">
                  {isActive ? (
                    <span className="w-5 h-5 rounded-full border-2 border-emerald-400 bg-zinc-950 shadow-[0_0_12px_rgba(16,185,129,0.7)] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </span>
                  ) : (
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isVisited
                          ? 'bg-emerald-400'
                          : 'bg-zinc-900 border-2 border-zinc-600'
                      }`}
                    />
                  )}
                </div>

                <div
                  className={`rounded-2xl border p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-zinc-900/90 border-emerald-500/45 shadow-xl shadow-emerald-500/10'
                      : 'bg-zinc-950/70 border-white/[0.08]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isActive
                            ? 'bg-emerald-500 text-black'
                            : 'bg-white/[0.04] border border-white/[0.08] text-zinc-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-xs font-bold ${
                              isActive ? 'text-emerald-400' : 'text-zinc-500'
                            }`}
                          >
                            {item.step}
                          </span>
                          <h3 className="font-heading font-bold text-sm sm:text-base text-white truncate">
                            {item.stageLabel}
                          </h3>
                        </div>
                        <p className="text-[11px] font-mono text-zinc-400 truncate">
                          {item.date} • {item.time}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full border text-[9px] font-mono uppercase tracking-wider flex-shrink-0 ${itemStatusStyle.wrapper}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${itemStatusStyle.dot}`} />
                      <span>{item.status}</span>
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-white/[0.08] space-y-3">
                          <p className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                            // {item.title}
                          </p>
                          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                            {item.desc}
                          </p>
                          <div className="space-y-1.5">
                            {item.meta.highlights.map((line, hIdx) => (
                              <div key={hIdx} className="flex items-center space-x-2 text-xs text-zinc-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                                <span>{line}</span>
                              </div>
                            ))}
                          </div>
                          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-4 text-[11px] font-mono text-zinc-300">
                              <span className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                                {item.date}
                              </span>
                              <span className="flex items-center gap-1.5 text-amber-300">
                                <Clock className="w-3.5 h-3.5 text-amber-400" />
                                {item.time}
                              </span>
                            </div>

                            <Link
                              to={item.meta.to}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 text-black font-heading font-black text-xs uppercase"
                            >
                              <span>{item.meta.ctaLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-black" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
