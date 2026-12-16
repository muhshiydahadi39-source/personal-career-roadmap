import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Target,
  Sparkles,
  BookOpen,
  Activity,
  Plus,
  CheckCircle2,
  Circle,
  Trash2,
  Award,
} from 'lucide-react';

function AnimatedCounter({ value, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = displayValue;
    const end = Number(value) || 0;
    if (start === end) return;

    const duration = 650;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

function getCosmicRank(progress) {
  if (progress >= 90) return { title: 'Supernova Commander', badge: 'TIER IV • MASTER' };
  if (progress >= 65) return { title: 'Galaxy Architect', badge: 'TIER III • VOYAGER' };
  if (progress >= 35) return { title: 'Orbit Navigator', badge: 'TIER II • EXPLORER' };
  return { title: 'Starlight Initiate', badge: 'TIER I • LAUNCHPAD' };
}

export default function AchievementsSection({
  stats,
  stages,
  courses,
  onUpdateCourses,
}) {
  const [courseTitle, setCourseTitle] = useState('');
  const [coursePlatform, setCoursePlatform] = useState('');

  const rank = getCosmicRank(stats.overallProgress);

  const metrics = [
    {
      label: 'Total Goals Completed',
      value: stats.completedGoals,
      sub: `dari ${stats.totalGoals} total goals`,
      icon: Target,
      glow: 'from-[#2c67ed]/25 to-sky-500/10 text-sky-300',
    },
    {
      label: 'Total Skills Learned',
      value: stats.totalSkillsLearned,
      sub: `dari ${stats.totalSkills} skills roadmap`,
      icon: Sparkles,
      glow: 'from-indigo-500/25 to-[#2c67ed]/10 text-blue-300',
    },
    {
      label: 'Total Courses Completed',
      value: stats.totalCoursesCompleted,
      sub: `dari ${courses.length} kursus terdaftar`,
      icon: BookOpen,
      glow: 'from-sky-500/25 to-blue-600/10 text-cyan-300',
    },
    {
      label: 'Overall Roadmap Progress',
      value: stats.overallProgress,
      suffix: '%',
      sub: `${stats.completedChecklistItems}/${stats.totalChecklistItems} aktivitas selesai`,
      icon: Activity,
      glow: 'from-emerald-500/20 to-[#2c67ed]/15 text-emerald-300',
    },
  ];

  const handleAddCourse = (e) => {
    e.preventDefault();
    const title = courseTitle.trim();
    if (!title) return;
    onUpdateCourses([
      ...courses,
      {
        id: `course-${Date.now()}`,
        title,
        platform: coursePlatform.trim() || 'Self-Learning',
        completed: true,
      },
    ]);
    setCourseTitle('');
    setCoursePlatform('');
  };

  const handleToggleCourse = (id) => {
    onUpdateCourses(
      courses.map((c) => (c.id === id ? { ...c, completed: !c.completed } : c))
    );
  };

  const handleDeleteCourse = (id) => {
    onUpdateCourses(courses.filter((c) => c.id !== id));
  };

  // SVG Ring Gauge calculations
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (stats.overallProgress / 100) * circumference;

  return (
    <section id="achievements" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#5b8ef7]">
            <Trophy className="h-3.5 w-3.5" />
            Telemetry &amp; Milestones
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Achievements &amp; <span className="neon-text-gradient">Progress</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Ringkasan pencapaian real-time berdasarkan progres roadmap, penguasaan skill, target goals, dan kursus yang telah diselesaikan.
          </p>
        </motion.div>

        {/* 4 Animated Metric Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card glass-card-hover relative overflow-hidden rounded-3xl p-6"
              >
                <div
                  className={`absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br ${m.glow} blur-2xl`}
                />
                <div className="relative flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2c67ed]/20 text-[#5b8ef7] ring-1 ring-[#2c67ed]/45">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    LIVE
                  </span>
                </div>
                <p className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl">
                  <AnimatedCounter value={m.value} suffix={m.suffix || ''} />
                </p>
                <h3 className="mt-1 text-sm font-semibold text-blue-100">{m.label}</h3>
                <p className="mt-1 text-xs text-slate-400">{m.sub}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Visualization & Course Tracker Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Orbital Progress Visualization + Stage Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-col items-center gap-8 sm:flex-row">
              {/* Circular Gauge */}
              <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
                <svg className="h-44 w-44 -rotate-90" viewBox="0 0 180 180">
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="rgba(44,103,237,0.16)"
                    strokeWidth="12"
                  />
                  <motion.circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="url(#electricGaugeGrad)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    whileInView={{ strokeDashoffset }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                  <defs>
                    <linearGradient id="electricGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2c67ed" />
                      <stop offset="50%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute flex flex-col items-center text-center">
                  <span className="font-display text-3xl font-bold text-white">
                    <AnimatedCounter value={stats.overallProgress} suffix="%" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-blue-300">
                    TOTAL PROGRESS
                  </span>
                </div>
              </div>

              {/* Rank & Stage Bars */}
              <div className="w-full flex-1">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#2c67ed]/45 bg-[#2c67ed]/15 px-3 py-1 text-xs font-medium text-blue-200">
                  <Award className="h-3.5 w-3.5 text-sky-300" />
                  <span>{rank.badge}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {rank.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Distribusi progres per tahapan karier:
                </p>

                <div className="mt-4 space-y-3">
                  {stages.map((st) => {
                    const done = st.checklist.filter((c) => c.completed).length;
                    const pct =
                      st.checklist.length > 0
                        ? Math.round((done / st.checklist.length) * 100)
                        : st.status === 'Completed'
                          ? 100
                          : 0;
                    return (
                      <div key={st.id}>
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="truncate font-medium text-slate-200">
                            {st.stageNumber}: {st.title}
                          </span>
                          <span className="ml-2 font-mono text-blue-300">{pct}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-900 ring-1 ring-blue-500/20">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="h-full rounded-full bg-gradient-to-r from-[#2c67ed] to-sky-400"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Courses & Certifications Tracker */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between border-b border-blue-500/15 pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Kursus &amp; Pelatihan
                  </h3>
                  <p className="text-xs text-slate-400">
                    Kelola kursus yang terhubung ke counter pencapaian
                  </p>
                </div>
                <span className="rounded-lg bg-[#2c67ed]/20 px-2.5 py-1 font-mono text-xs text-blue-200 ring-1 ring-[#2c67ed]/40">
                  {stats.totalCoursesCompleted}/{courses.length}
                </span>
              </div>

              <div className="mt-4 max-h-60 space-y-2.5 overflow-y-auto pr-1">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-blue-500/15 bg-[#050816]/65 px-3.5 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleCourse(course.id)}
                      className="flex min-w-0 flex-1 items-start gap-2.5 text-left"
                    >
                      {course.completed ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`truncate text-xs font-medium sm:text-sm ${
                            course.completed ? 'text-white' : 'text-slate-400'
                          }`}
                        >
                          {course.title}
                        </p>
                        <p className="text-[11px] text-slate-500">{course.platform}</p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCourse(course.id)}
                      className="rounded-lg p-1 text-slate-500 hover:text-rose-400"
                      title="Hapus Kursus"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleAddCourse} className="mt-4 space-y-2 border-t border-blue-500/15 pt-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Nama kursus / sertifikasi..."
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  className="flex-1 rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#2c67ed] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Platform"
                  value={coursePlatform}
                  onChange={(e) => setCoursePlatform(e.target.value)}
                  className="w-28 rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#2c67ed] focus:outline-none"
                />
              </div>
              <button type="submit" className="ghost-btn w-full justify-center py-2 text-xs">
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Kursus Selesai</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
