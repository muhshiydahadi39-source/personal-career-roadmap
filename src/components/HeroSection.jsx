import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Sparkles, Orbit, CheckCircle2 } from 'lucide-react';

const TYPING_PHRASES = [
  'Dream Big, Start Small',
  'Learn, Grow, Achieve',
  'Building My Future',
];

export default function HeroSection({ profile, stats }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];
    let timeout;

    if (!isDeleting && displayText === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
    } else {
      const speed = isDeleting ? 42 : 78;
      timeout = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentPhrase.slice(0, prev.length - 1)
            : currentPhrase.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16 md:pt-32 md:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#2c67ed]/40 bg-[#2c67ed]/10 px-4 py-1.5 text-xs font-medium tracking-wider text-blue-300 backdrop-blur-md shadow-[0_0_20px_rgba(44,103,237,0.2)]">
            <Sparkles className="h-3.5 w-3.5 text-[#5b8ef7]" />
            <span>PERSONAL CAREER COMMAND CENTER</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[64px] xl:leading-[1.08]">
            <span className="neon-text-gradient">MY PERSONAL</span>
            <br />
            <span className="relative inline-block text-white">
              ROADMAP
              <span className="absolute -bottom-2 left-0 h-1 w-2/3 rounded-full bg-gradient-to-r from-[#2c67ed] via-sky-400 to-transparent shadow-[0_0_16px_#2c67ed]" />
            </span>
          </h1>

          {/* Owner Name & Role */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5 rounded-xl border border-blue-500/25 bg-[#0a1026]/80 px-4 py-2 backdrop-blur-md">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2c67ed] shadow-[0_0_10px_#2c67ed]" />
              <span className="font-display text-base font-semibold text-white sm:text-lg">
                {profile.fullName}
              </span>
            </div>
            <span className="text-sm text-blue-300/80">{profile.roleTitle}</span>
          </div>

          {/* Typing Animation */}
          <div className="mt-5 flex min-h-[38px] items-center font-mono text-lg font-medium text-[#5b8ef7] sm:text-xl">
            <span className="mr-2 text-slate-500">&gt;</span>
            <span>{displayText}</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.85, repeat: Infinity }}
              className="ml-1 inline-block h-6 w-0.5 bg-[#2c67ed] shadow-[0_0_8px_#2c67ed]"
            />
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('roadmap')}
              className="electric-btn px-6 py-3.5 text-sm font-semibold sm:text-base"
            >
              <span>Explore My Journey</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="ghost-btn px-5 py-3.5 text-sm sm:text-base"
            >
              <Compass className="h-4 w-4 text-[#5b8ef7]" />
              <span>Profil &amp; Visi Misi</span>
            </button>
          </div>

          {/* Quick Telemetry Metrics */}
          <div className="mt-10 grid grid-cols-3 gap-3 sm:max-w-lg sm:gap-4">
            <div className="glass-card rounded-2xl p-3.5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Overall Progress
              </p>
              <p className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                {stats.overallProgress}%
              </p>
            </div>
            <div className="glass-card rounded-2xl p-3.5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Active Stages
              </p>
              <p className="mt-1 font-display text-xl font-bold text-blue-300 sm:text-2xl">
                {stats.completedStages}/{stats.totalStages}
              </p>
            </div>
            <div className="glass-card rounded-2xl p-3.5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Goals Done
              </p>
              <p className="mt-1 font-display text-xl font-bold text-sky-300 sm:text-2xl">
                {stats.completedGoals}/{stats.totalGoals}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Futuristic Planet & Orbital Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[420px] sm:w-[420px]">
            {/* Outer Orbital Glow */}
            <div className="absolute inset-4 rounded-full bg-[#2c67ed]/15 blur-3xl animate-pulse-glow" />

            {/* Outer Dashed Orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2 rounded-full border border-dashed border-blue-400/30"
            >
              <div className="absolute -top-2 left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-sky-300 shadow-[0_0_16px_#38bdf8]">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </div>
            </motion.div>

            {/* Middle Tilted Orbital Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-10 rounded-full border border-[#2c67ed]/45 shadow-[0_0_24px_rgba(44,103,237,0.2)]"
            >
              <div className="absolute top-1/2 -right-2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#2c67ed] shadow-[0_0_18px_#2c67ed]" />
            </motion.div>

            {/* Inner Elliptical Satellites Ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[190px] w-[350px] -rotate-[22deg] rounded-full border border-sky-400/25 shadow-[0_0_25px_rgba(56,189,248,0.15)] sm:h-[220px] sm:w-[410px]" />
            </div>

            {/* Central Futuristic Planet */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex h-44 w-44 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-sky-300/80 via-[#2c67ed] to-[#060b23] shadow-[inset_-18px_-24px_45px_rgba(2,6,23,0.9),0_0_60px_rgba(44,103,237,0.6)] ring-1 ring-blue-300/40 sm:h-52 sm:w-52"
            >
              {/* Planet atmospheric bands & craters */}
              <div className="absolute -top-8 -left-8 h-32 w-32 rounded-full bg-sky-200/25 blur-xl" />
              <div className="absolute top-10 -right-10 h-12 w-48 -rotate-12 rounded-full bg-blue-950/35 blur-sm" />
              <div className="absolute bottom-8 -left-6 h-10 w-44 -rotate-12 rounded-full bg-sky-300/15 blur-sm" />
              <div className="absolute inset-3 rounded-full border border-white/10" />

              {/* Center Hologram Core */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <Orbit className="h-8 w-8 text-blue-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]" />
                <span className="mt-1.5 font-mono text-[11px] font-semibold tracking-widest text-blue-100/90">
                  STAGE {stats.currentStageNumber}
                </span>
                <span className="mt-0.5 text-xs font-medium text-sky-200">
                  {stats.overallProgress}% SYNC
                </span>
              </div>
            </motion.div>

            {/* Floating Telemetry Card 1 */}
            <motion.div
              animate={{ y: [-5, 7, -5] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="glass-card absolute top-6 -left-2 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:left-0"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2c67ed]/25 text-sky-300">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Skills Mastered
                </p>
                <p className="font-display text-sm font-semibold text-white">
                  {stats.totalSkillsLearned} Skills
                </p>
              </div>
            </motion.div>

            {/* Floating Telemetry Card 2 */}
            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="glass-card absolute right-0 bottom-8 z-20 rounded-2xl px-3.5 py-2.5"
            >
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Mission Trajectory
              </p>
              <div className="mt-1 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span className="font-mono text-xs font-medium text-blue-100">
                  ON TRACK • {stats.totalCoursesCompleted} COURSES
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
