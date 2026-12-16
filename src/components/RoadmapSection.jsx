import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Map,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  Circle,
  Clock,
  Target,
  Sparkles,
  X,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const STATUS_STYLES = {
  'Not Started': {
    badge: 'border-slate-500/35 bg-slate-800/60 text-slate-300',
    dot: 'bg-slate-400',
    node: 'border-slate-500/60 bg-slate-900 text-slate-300',
  },
  'In Progress': {
    badge: 'border-[#2c67ed]/60 bg-[#2c67ed]/20 text-blue-200 shadow-[0_0_15px_rgba(44,103,237,0.3)]',
    dot: 'bg-[#2c67ed] shadow-[0_0_10px_#2c67ed]',
    node: 'border-[#2c67ed] bg-[#0b173d] text-blue-300 shadow-[0_0_22px_rgba(44,103,237,0.55)]',
  },
  Completed: {
    badge: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.25)]',
    dot: 'bg-emerald-400 shadow-[0_0_10px_#34d399]',
    node: 'border-emerald-400 bg-emerald-950/80 text-emerald-300 shadow-[0_0_22px_rgba(52,211,153,0.45)]',
  },
};

function computeStageProgress(stage) {
  if (!stage.checklist || stage.checklist.length === 0) {
    return stage.status === 'Completed' ? 100 : stage.status === 'In Progress' ? 50 : 0;
  }
  const done = stage.checklist.filter((item) => item.completed).length;
  return Math.round((done / stage.checklist.length) * 100);
}

const EMPTY_STAGE = {
  stageNumber: '',
  title: '',
  timeframe: '',
  target: '',
  description: '',
  status: 'Not Started',
  skills: [],
  checklist: [],
};

export default function RoadmapSection({ stages, onUpdateStages }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [collapsedIds, setCollapsedIds] = useState({});
  const [quickTaskText, setQuickTaskText] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStageId, setEditingStageId] = useState(null);
  const [form, setForm] = useState(EMPTY_STAGE);
  const [newSkillInput, setNewSkillInput] = useState('');
  const [newChecklistInput, setNewChecklistInput] = useState('');

  const filteredStages = stages.filter((stage) =>
    statusFilter === 'All' ? true : stage.status === statusFilter
  );

  const toggleCollapse = (id) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleChecklist = (stageId, itemId) => {
    const updated = stages.map((stage) => {
      if (stage.id !== stageId) return stage;
      const nextChecklist = stage.checklist.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      );
      const doneCount = nextChecklist.filter((c) => c.completed).length;
      let nextStatus = stage.status;
      if (nextChecklist.length > 0) {
        if (doneCount === nextChecklist.length) nextStatus = 'Completed';
        else if (doneCount > 0) nextStatus = 'In Progress';
        else nextStatus = 'Not Started';
      }
      return { ...stage, checklist: nextChecklist, status: nextStatus };
    });
    onUpdateStages(updated);
  };

  const handleToggleSkill = (stageId, skillId) => {
    const updated = stages.map((stage) => {
      if (stage.id !== stageId) return stage;
      return {
        ...stage,
        skills: stage.skills.map((skill) =>
          skill.id === skillId ? { ...skill, learned: !skill.learned } : skill
        ),
      };
    });
    onUpdateStages(updated);
  };

  const handleStatusChange = (stageId, newStatus) => {
    const updated = stages.map((stage) =>
      stage.id === stageId ? { ...stage, status: newStatus } : stage
    );
    onUpdateStages(updated);
  };

  const handleQuickAddChecklist = (e, stageId) => {
    e.preventDefault();
    const text = (quickTaskText[stageId] || '').trim();
    if (!text) return;

    const updated = stages.map((stage) => {
      if (stage.id !== stageId) return stage;
      const nextChecklist = [
        ...stage.checklist,
        { id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, text, completed: false },
      ];
      const doneCount = nextChecklist.filter((c) => c.completed).length;
      const nextStatus =
        doneCount === nextChecklist.length
          ? 'Completed'
          : doneCount > 0
            ? 'In Progress'
            : 'Not Started';
      return { ...stage, checklist: nextChecklist, status: nextStatus };
    });

    onUpdateStages(updated);
    setQuickTaskText((prev) => ({ ...prev, [stageId]: '' }));
  };

  const openAddModal = () => {
    const nextNum = String(stages.length + 1).padStart(2, '0');
    setEditingStageId(null);
    setForm({
      ...EMPTY_STAGE,
      stageNumber: `Stage ${nextNum}`,
      timeframe: '2029+',
      skills: [{ id: `sk-${Date.now()}`, name: 'Core Competency', learned: false }],
      checklist: [{ id: `cl-${Date.now()}`, text: 'Menyusun rencana aksi utama.', completed: false }],
    });
    setNewSkillInput('');
    setNewChecklistInput('');
    setModalOpen(true);
  };

  const openEditModal = (stage) => {
    setEditingStageId(stage.id);
    setForm({
      ...stage,
      skills: stage.skills.map((s) => ({ ...s })),
      checklist: stage.checklist.map((c) => ({ ...c })),
    });
    setNewSkillInput('');
    setNewChecklistInput('');
    setModalOpen(true);
  };

  const handleDeleteStage = (stageId) => {
    onUpdateStages(stages.filter((s) => s.id !== stageId));
  };

  const addModalSkill = () => {
    const name = newSkillInput.trim();
    if (!name) return;
    setForm((prev) => ({
      ...prev,
      skills: [...prev.skills, { id: `sk-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`, name, learned: false }],
    }));
    setNewSkillInput('');
  };

  const addModalChecklist = () => {
    const text = newChecklistInput.trim();
    if (!text) return;
    setForm((prev) => ({
      ...prev,
      checklist: [
        ...prev.checklist,
        { id: `cl-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`, text, completed: false },
      ],
    }));
    setNewChecklistInput('');
  };

  const handleSaveStage = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    if (editingStageId) {
      onUpdateStages(
        stages.map((s) => (s.id === editingStageId ? { ...form, id: editingStageId } : s))
      );
    } else {
      const newStage = {
        ...form,
        id: `stage-${Date.now()}`,
      };
      onUpdateStages([...stages, newStage]);
    }
    setModalOpen(false);
  };

  return (
    <section id="roadmap" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#5b8ef7]">
              <Map className="h-3.5 w-3.5" />
              Interactive Timeline
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              My Career <span className="neon-text-gradient">Roadmap</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Pantau progres dari tahun ke tahun. Klik checklist aktivitas untuk memperbarui progress bar secara otomatis, atau klik skill untuk menandai kompetensi yang sudah dikuasai.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter */}
            <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-blue-500/20 bg-[#090f24]/80 p-1 backdrop-blur-md">
              {['All', 'Not Started', 'In Progress', 'Completed'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    statusFilter === status
                      ? 'bg-[#2c67ed] text-white shadow-[0_0_15px_rgba(44,103,237,0.45)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <button type="button" onClick={openAddModal} className="electric-btn text-sm">
              <Plus className="h-4 w-4" />
              <span>Tambah Tahapan</span>
            </button>
          </div>
        </motion.div>

        {/* Vertical Interactive Timeline */}
        <div className="relative mt-12">
          {/* Glowing Spine Line */}
          <div className="absolute top-0 bottom-0 left-5 w-0.5 bg-gradient-to-b from-[#2c67ed] via-blue-500/40 to-transparent md:left-8" />

          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredStages.map((stage, index) => {
                const progress = computeStageProgress(stage);
                const style = STATUS_STYLES[stage.status] || STATUS_STYLES['Not Started'];
                const isCollapsed = !!collapsedIds[stage.id];
                const completedItems = stage.checklist.filter((c) => c.completed).length;

                return (
                  <motion.div
                    key={stage.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: index * 0.04 }}
                    className="relative pl-14 md:pl-20"
                  >
                    {/* Timeline Orbital Node */}
                    <div
                      className={`absolute top-7 left-0 flex h-10 w-10 items-center justify-center rounded-2xl border-2 font-mono text-xs font-bold transition-all md:left-2 md:h-12 md:w-12 md:text-sm ${style.node}`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    {/* Stage Glass Card */}
                    <div className="glass-card glass-card-hover rounded-3xl p-5 sm:p-7">
                      {/* Card Header */}
                      <div className="flex flex-col justify-between gap-4 border-b border-blue-500/15 pb-5 lg:flex-row lg:items-center">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="rounded-lg bg-[#2c67ed]/20 px-2.5 py-1 font-mono text-xs font-semibold text-[#5b8ef7] ring-1 ring-[#2c67ed]/40">
                              {stage.stageNumber}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/20 bg-[#050816]/60 px-2.5 py-1 font-mono text-xs text-slate-300">
                              <Clock className="h-3.5 w-3.5 text-[#5b8ef7]" />
                              {stage.timeframe}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${style.badge}`}
                            >
                              <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                              {stage.status}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                            {stage.stageNumber} – {stage.title}
                          </h3>
                        </div>

                        {/* Actions & Status Selector */}
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            aria-label={`Status untuk ${stage.title}`}
                            value={stage.status}
                            onChange={(e) => handleStatusChange(stage.id, e.target.value)}
                            className="rounded-xl border border-blue-500/30 bg-[#050816]/90 px-3 py-2 text-xs font-medium text-blue-100 focus:border-[#2c67ed] focus:outline-none"
                          >
                            <option value="Not Started">Not Started</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => openEditModal(stage)}
                            title="Edit Tahapan"
                            className="rounded-xl border border-blue-500/25 bg-blue-950/35 p-2 text-blue-200 transition hover:border-[#2c67ed] hover:bg-[#2c67ed]/25 hover:text-white"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>

                          {stages.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleDeleteStage(stage.id)}
                              title="Hapus Tahapan"
                              className="rounded-xl border border-rose-500/25 bg-rose-950/25 p-2 text-rose-300 transition hover:border-rose-400 hover:bg-rose-500/20"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleCollapse(stage.id)}
                            title={isCollapsed ? 'Tampilkan Detail' : 'Sembunyikan Detail'}
                            className="rounded-xl border border-blue-500/20 bg-[#050816]/60 p-2 text-slate-300 transition hover:text-white"
                          >
                            {isCollapsed ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronUp className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Progress Bar (Always Visible) */}
                      <div className="mt-4">
                        <div className="mb-1.5 flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-300">
                            Progress Aktivitas ({completedItems}/{stage.checklist.length} selesai)
                          </span>
                          <span className="font-mono font-semibold text-[#5b8ef7]">
                            {progress}%
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-900/90 ring-1 ring-blue-500/20">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.55, ease: 'easeOut' }}
                            className={`h-full rounded-full ${
                              progress === 100
                                ? 'bg-gradient-to-r from-[#2c67ed] via-sky-400 to-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.6)]'
                                : 'bg-gradient-to-r from-[#1d4ed8] via-[#2c67ed] to-sky-400 shadow-[0_0_14px_rgba(44,103,237,0.75)]'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Collapsible Details */}
                      <AnimatePresence initial={false}>
                        {!isCollapsed && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                              {/* Target, Description & Skills */}
                              <div className="space-y-4 lg:col-span-5">
                                <div className="rounded-2xl border border-blue-500/15 bg-[#050816]/55 p-4">
                                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5b8ef7]">
                                    <Target className="h-4 w-4" />
                                    <span>Target Stage</span>
                                  </div>
                                  <p className="mt-1.5 text-sm font-medium text-white">
                                    {stage.target}
                                  </p>
                                  <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                                    {stage.description}
                                  </p>
                                </div>

                                {/* Skills Required */}
                                <div className="rounded-2xl border border-blue-500/15 bg-[#050816]/55 p-4">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
                                      <Sparkles className="h-4 w-4" />
                                      <span>Skills yang Dikuasai</span>
                                    </div>
                                    <span className="font-mono text-[11px] text-slate-400">
                                      Klik untuk toggle
                                    </span>
                                  </div>
                                  <div className="mt-3 flex flex-wrap gap-2">
                                    {stage.skills.map((skill) => (
                                      <button
                                        key={skill.id}
                                        type="button"
                                        onClick={() => handleToggleSkill(stage.id, skill.id)}
                                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                                          skill.learned
                                            ? 'border-[#2c67ed]/70 bg-[#2c67ed]/25 text-white shadow-[0_0_12px_rgba(44,103,237,0.3)]'
                                            : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-blue-500/40 hover:text-white'
                                        }`}
                                      >
                                        {skill.learned ? (
                                          <CheckCircle2 className="h-3.5 w-3.5 text-sky-300" />
                                        ) : (
                                          <Circle className="h-3.5 w-3.5 text-slate-500" />
                                        )}
                                        <span>{skill.name}</span>
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Interactive Checklist */}
                              <div className="rounded-2xl border border-blue-500/15 bg-[#050816]/55 p-4 lg:col-span-7">
                                <div className="mb-3 flex items-center justify-between">
                                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                                    Checklist Aktivitas
                                  </span>
                                  <span className="font-mono text-xs text-blue-300">
                                    {completedItems}/{stage.checklist.length} Done
                                  </span>
                                </div>

                                <div className="space-y-2">
                                  {stage.checklist.map((item) => (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => handleToggleChecklist(stage.id, item.id)}
                                      className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                                        item.completed
                                          ? 'border-[#2c67ed]/40 bg-[#2c67ed]/12 text-slate-200'
                                          : 'border-blue-500/10 bg-[#090f24]/65 text-slate-300 hover:border-blue-500/35 hover:bg-[#0d1736]'
                                      }`}
                                    >
                                      {item.completed ? (
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5b8ef7]" />
                                      ) : (
                                        <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                                      )}
                                      <span
                                        className={`text-sm ${
                                          item.completed ? 'text-blue-100 line-through decoration-blue-400/60' : ''
                                        }`}
                                      >
                                        {item.text}
                                      </span>
                                    </button>
                                  ))}
                                </div>

                                {/* Quick Add Checklist Item */}
                                <form
                                  onSubmit={(e) => handleQuickAddChecklist(e, stage.id)}
                                  className="mt-3 flex gap-2"
                                >
                                  <input
                                    type="text"
                                    placeholder="Tambah aktivitas baru di stage ini..."
                                    value={quickTaskText[stage.id] || ''}
                                    onChange={(e) =>
                                      setQuickTaskText((prev) => ({
                                        ...prev,
                                        [stage.id]: e.target.value,
                                      }))
                                    }
                                    className="flex-1 rounded-xl border border-blue-500/20 bg-[#050816]/80 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#2c67ed] focus:outline-none sm:text-sm"
                                  />
                                  <button type="submit" className="ghost-btn px-3 py-2 text-xs">
                                    <Plus className="h-4 w-4" />
                                    <span className="hidden sm:inline">Tambah</span>
                                  </button>
                                </form>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {filteredStages.length === 0 && (
              <div className="glass-card rounded-3xl p-10 text-center">
                <p className="text-slate-300">
                  Tidak ada tahapan roadmap dengan status <span className="font-semibold text-white">{statusFilter}</span>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add / Edit Stage Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              className="glass-card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-[#2c67ed]/45 p-6 shadow-[0_0_50px_rgba(44,103,237,0.35)] sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-blue-500/20 pb-4">
                <h3 className="font-display text-xl font-bold text-white">
                  {editingStageId ? 'Edit Tahapan Roadmap' : 'Tambah Tahapan Roadmap'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-blue-950/60 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSaveStage} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Label Stage
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Stage 06"
                      value={form.stageNumber}
                      onChange={(e) => setForm({ ...form, stageNumber: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Judul Tahapan
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Misal: Leadership & Impact"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Target Waktu
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="2026 – 2027"
                      value={form.timeframe}
                      onChange={(e) => setForm({ ...form, timeframe: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Status
                    </label>
                    <select
                      value={form.status}
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    >
                      <option value="Not Started">Not Started</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Target Utama
                  </label>
                  <input
                    type="text"
                    required
                    value={form.target}
                    onChange={(e) => setForm({ ...form, target: e.target.value })}
                    className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Deskripsi
                  </label>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                  />
                </div>

                {/* Modal Skills Editor */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Skills yang Harus Dikuasai
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Tambah skill..."
                      value={newSkillInput}
                      onChange={(e) => setNewSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addModalSkill();
                        }
                      }}
                      className="flex-1 rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                    <button type="button" onClick={addModalSkill} className="ghost-btn px-3 py-2">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {form.skills.map((skill) => (
                      <span
                        key={skill.id}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#2c67ed]/20 px-2.5 py-1 text-xs text-blue-200 ring-1 ring-[#2c67ed]/40"
                      >
                        {skill.name}
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              skills: prev.skills.filter((s) => s.id !== skill.id),
                            }))
                          }
                          className="text-blue-300 hover:text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Checklist Editor */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Checklist Aktivitas
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Tambah aktivitas checklist..."
                      value={newChecklistInput}
                      onChange={(e) => setNewChecklistInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addModalChecklist();
                        }
                      }}
                      className="flex-1 rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={addModalChecklist}
                      className="ghost-btn px-3 py-2"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {form.checklist.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-blue-500/15 bg-[#050816]/60 px-3 py-2 text-xs text-slate-200"
                      >
                        <span>{item.text}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              checklist: prev.checklist.filter((c) => c.id !== item.id),
                            }))
                          }
                          className="text-rose-400 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="ghost-btn"
                  >
                    Batal
                  </button>
                  <button type="submit" className="electric-btn">
                    <Check className="h-4 w-4" />
                    <span>Simpan Tahapan</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
