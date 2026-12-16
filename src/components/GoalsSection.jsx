import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Target,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  Circle,
  Clock,
  Zap,
  Rocket,
  Compass,
  X,
  Check,
} from 'lucide-react';

const GOAL_CATEGORIES = [
  {
    key: 'short',
    label: 'Short-Term Goals',
    subtitle: 'Target jangka dekat',
    icon: Zap,
    accent: 'text-sky-300 bg-sky-500/15 ring-sky-400/35',
  },
  {
    key: 'mid',
    label: 'Mid-Term Goals',
    subtitle: 'Pendidikan & pengembangan skill',
    icon: Compass,
    accent: 'text-[#5b8ef7] bg-[#2c67ed]/20 ring-[#2c67ed]/45',
  },
  {
    key: 'long',
    label: 'Long-Term Goals',
    subtitle: 'Karier & masa depan',
    icon: Rocket,
    accent: 'text-indigo-300 bg-indigo-500/20 ring-indigo-400/40',
  },
];

const PRIORITY_STYLES = {
  High: 'border-rose-400/35 bg-rose-500/15 text-rose-200',
  Medium: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
  Low: 'border-slate-500/35 bg-slate-700/30 text-slate-300',
};

const EMPTY_GOAL = {
  category: 'short',
  title: '',
  description: '',
  timeframe: '',
  priority: 'High',
  completed: false,
};

export default function GoalsSection({ goals, onUpdateGoals }) {
  const [activeTab, setActiveTab] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_GOAL);

  const visibleCategories =
    activeTab === 'all'
      ? GOAL_CATEGORIES
      : GOAL_CATEGORIES.filter((cat) => cat.key === activeTab);

  const handleToggleGoal = (goalId) => {
    onUpdateGoals(
      goals.map((g) => (g.id === goalId ? { ...g, completed: !g.completed } : g))
    );
  };

  const handleDeleteGoal = (goalId) => {
    onUpdateGoals(goals.filter((g) => g.id !== goalId));
  };

  const openAddModal = (defaultCategory = 'short') => {
    setEditingId(null);
    setForm({ ...EMPTY_GOAL, category: defaultCategory });
    setModalOpen(true);
  };

  const openEditModal = (goal) => {
    setEditingId(goal.id);
    setForm({ ...goal });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    if (editingId) {
      onUpdateGoals(goals.map((g) => (g.id === editingId ? { ...form, id: editingId } : g)));
    } else {
      onUpdateGoals([...goals, { ...form, id: `goal-${Date.now()}` }]);
    }
    setModalOpen(false);
  };

  return (
    <section id="goals" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#5b8ef7]">
              <Target className="h-3.5 w-3.5" />
              Strategic Targets
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              My <span className="neon-text-gradient">Goals</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Kelola target jangka pendek, menengah, dan panjang agar setiap langkah harian tetap terhubung dengan visi besar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-blue-500/20 bg-[#090f24]/80 p-1 backdrop-blur-md">
              {[
                { key: 'all', label: 'Semua' },
                { key: 'short', label: 'Short-Term' },
                { key: 'mid', label: 'Mid-Term' },
                { key: 'long', label: 'Long-Term' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    activeTab === tab.key
                      ? 'bg-[#2c67ed] text-white shadow-[0_0_15px_rgba(44,103,237,0.45)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => openAddModal(activeTab === 'all' ? 'short' : activeTab)}
              className="electric-btn text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Tambah Goal</span>
            </button>
          </div>
        </motion.div>

        {/* Columns by Horizon */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((cat, idx) => {
            const Icon = cat.icon;
            const catGoals = goals.filter((g) => g.category === cat.key);
            const doneCount = catGoals.filter((g) => g.completed).length;

            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card flex flex-col rounded-3xl p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3 border-b border-blue-500/15 pb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${cat.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{cat.label}</h3>
                      <p className="text-xs text-slate-400">{cat.subtitle}</p>
                    </div>
                  </div>
                  <span className="rounded-lg bg-[#050816]/80 px-2.5 py-1 font-mono text-xs text-blue-300 ring-1 ring-blue-500/20">
                    {doneCount}/{catGoals.length}
                  </span>
                </div>

                {/* Goal Cards List */}
                <div className="mt-4 flex-1 space-y-3">
                  <AnimatePresence mode="popLayout">
                    {catGoals.map((goal) => (
                      <motion.div
                        key={goal.id}
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        whileHover={{ y: -2 }}
                        className={`rounded-2xl border p-4 transition-all ${
                          goal.completed
                            ? 'border-emerald-400/30 bg-emerald-950/15'
                            : 'border-blue-500/20 bg-[#050816]/65 hover:border-[#2c67ed]/55 hover:shadow-[0_0_20px_rgba(44,103,237,0.18)]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <button
                            type="button"
                            onClick={() => handleToggleGoal(goal.id)}
                            aria-label={`Tandai ${goal.title}`}
                            className="mt-0.5 shrink-0 transition-transform hover:scale-110"
                          >
                            {goal.completed ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                            ) : (
                              <Circle className="h-5 w-5 text-slate-500 hover:text-[#5b8ef7]" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <h4
                              className={`font-display text-sm font-semibold sm:text-base ${
                                goal.completed
                                  ? 'text-slate-400 line-through decoration-emerald-400/50'
                                  : 'text-white'
                              }`}
                            >
                              {goal.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-slate-400">
                              {goal.description}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="inline-flex items-center gap-1 rounded-lg border border-blue-500/20 bg-[#090f24] px-2 py-0.5 font-mono text-[11px] text-blue-200">
                                  <Clock className="h-3 w-3 text-[#5b8ef7]" />
                                  {goal.timeframe || 'Fleksibel'}
                                </span>
                                <span
                                  className={`rounded-lg border px-2 py-0.5 text-[11px] font-medium ${
                                    PRIORITY_STYLES[goal.priority] || PRIORITY_STYLES.Medium
                                  }`}
                                >
                                  {goal.priority}
                                </span>
                              </div>

                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditModal(goal)}
                                  title="Edit Goal"
                                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-blue-950/60 hover:text-blue-200"
                                >
                                  <Edit3 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteGoal(goal.id)}
                                  title="Hapus Goal"
                                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-950/50 hover:text-rose-300"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {catGoals.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-blue-500/20 p-6 text-center text-xs text-slate-400">
                      Belum ada target di kategori ini.
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openAddModal(cat.key)}
                  className="ghost-btn mt-4 w-full justify-center py-2 text-xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah {cat.label}</span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Add / Edit Goal Modal */}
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
              className="glass-card w-full max-w-lg rounded-3xl border-[#2c67ed]/45 p-6 shadow-[0_0_50px_rgba(44,103,237,0.35)] sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-blue-500/20 pb-4">
                <h3 className="font-display text-xl font-bold text-white">
                  {editingId ? 'Edit Goal' : 'Tambah Goal Baru'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-blue-950/60 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Kategori Horizon
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                  >
                    <option value="short">Short-Term Goals</option>
                    <option value="mid">Mid-Term Goals</option>
                    <option value="long">Long-Term Goals</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Judul Target
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Menguasai TypeScript & Next.js"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Deskripsi
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Langkah spesifik untuk mencapai target ini..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Target Waktu
                    </label>
                    <input
                      type="text"
                      placeholder="3 Bulan / 2026"
                      value={form.timeframe}
                      onChange={(e) => setForm({ ...form, timeframe: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Prioritas
                    </label>
                    <select
                      value={form.priority}
                      onChange={(e) => setForm({ ...form, priority: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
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
                    <span>Simpan Goal</span>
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
