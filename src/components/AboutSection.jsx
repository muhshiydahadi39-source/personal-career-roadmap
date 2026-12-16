import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  GraduationCap,
  Compass,
  Sparkles,
  Target,
  Flag,
  Edit3,
  X,
  Plus,
  Upload,
  Check,
} from 'lucide-react';

function DefaultAstronautAvatar({ name }) {
  const initials = (name || 'RP')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0f1c47] via-[#091029] to-[#050816]">
      <svg viewBox="0 0 120 120" className="h-full w-full opacity-90">
        <defs>
          <radialGradient id="visorGrad" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#2c67ed" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#091029" stopOpacity="0.95" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="none" stroke="#2c67ed" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="60" cy="52" r="28" fill="#172554" stroke="#60a5fa" strokeOpacity="0.6" strokeWidth="2" />
        <ellipse cx="60" cy="52" rx="20" ry="15" fill="url(#visorGrad)" />
        <path d="M48 45 Q55 40 66 43" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.8" />
        <path d="M26 106 C28 84 42 78 60 78 C78 78 92 84 94 106" fill="#1e293b" stroke="#3b82f6" strokeOpacity="0.5" strokeWidth="2" />
      </svg>
      <span className="absolute bottom-2.5 rounded-full bg-[#050816]/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-blue-200 ring-1 ring-blue-400/30">
        {initials}
      </span>
    </div>
  );
}

export default function AboutSection({ profile, onUpdateProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const [newSkill, setNewSkill] = useState('');

  const openModal = () => {
    setForm(profile);
    setNewSkill('');
    setIsEditing(true);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, avatarUrl: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (!form.interestsAndSkills.includes(trimmed)) {
      setForm((prev) => ({
        ...prev,
        interestsAndSkills: [...prev.interestsAndSkills, trimmed],
      }));
    }
    setNewSkill('');
  };

  const handleRemoveSkill = (skill) => {
    setForm((prev) => ({
      ...prev,
      interestsAndSkills: prev.interestsAndSkills.filter((s) => s !== skill),
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile(form);
    setIsEditing(false);
  };

  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#5b8ef7]">
              <User className="h-3.5 w-3.5" />
              Identity &amp; Direction
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              About <span className="neon-text-gradient">Me</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Fondasi profil pribadi, latar belakang pendidikan, keahlian, serta kompas visi dan misi karier.
            </p>
          </div>
          <button type="button" onClick={openModal} className="ghost-btn self-start sm:self-auto">
            <Edit3 className="h-4 w-4 text-[#5b8ef7]" />
            <span>Edit Profil</span>
          </button>
        </motion.div>

        {/* Main Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Profile Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-card glass-card-hover flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#2c67ed]/60 shadow-[0_0_25px_rgba(44,103,237,0.35)]">
                  {profile.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <DefaultAstronautAvatar name={profile.fullName} />
                  )}
                </div>
                <div>
                  <span className="inline-block rounded-full bg-[#2c67ed]/15 px-3 py-0.5 font-mono text-[11px] font-medium text-blue-300 ring-1 ring-[#2c67ed]/35">
                    SPACE EXPLORER
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {profile.fullName}
                  </h3>
                  <p className="mt-0.5 text-sm text-blue-300/90">{profile.roleTitle}</p>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                <div className="rounded-2xl border border-blue-500/15 bg-[#050816]/55 p-4">
                  <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-slate-400">
                    <GraduationCap className="h-4 w-4 text-[#5b8ef7]" />
                    <span>Pendidikan Saat Ini</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-slate-100 sm:text-base">
                    {profile.education}
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-500/15 bg-[#050816]/55 p-4">
                  <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-slate-400">
                    <Compass className="h-4 w-4 text-[#5b8ef7]" />
                    <span>Bidang yang Diminati</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-slate-100 sm:text-base">
                    {profile.fieldOfInterest}
                  </p>
                </div>
              </div>
            </div>

            {/* Interests & Skills */}
            <div className="mt-6 border-t border-blue-500/15 pt-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Sparkles className="h-4 w-4 text-[#5b8ef7]" />
                <span>Minat &amp; Keahlian</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.interestsAndSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-blue-400/25 bg-[#2c67ed]/12 px-3 py-1.5 text-xs font-medium text-blue-200 transition hover:border-[#2c67ed]/70 hover:bg-[#2c67ed]/25"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Vision & Mission Cards */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="glass-card glass-card-hover relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#2c67ed]/15 blur-2xl" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#2c67ed]/20 text-[#5b8ef7] ring-1 ring-[#2c67ed]/45 shadow-[0_0_20px_rgba(44,103,237,0.3)]">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#5b8ef7]">
                    North Star
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    Visi Pribadi
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {profile.vision}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="glass-card glass-card-hover relative flex-1 overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              <div className="absolute -bottom-16 -right-16 h-44 w-44 rounded-full bg-sky-400/10 blur-2xl" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/40 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                  <Flag className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-300">
                    Execution Principles
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    Misi Pribadi
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {profile.mission}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditing && (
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
                  Edit Profil &amp; Identitas
                </h3>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-blue-950/60 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="mt-5 space-y-4">
                {/* Photo Upload / URL */}
                <div className="flex flex-col gap-3 rounded-2xl border border-blue-500/20 bg-[#050816]/60 p-4 sm:flex-row sm:items-center">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#2c67ed]/50">
                    {form.avatarUrl ? (
                      <img
                        src={form.avatarUrl}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <DefaultAstronautAvatar name={form.fullName} />
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="block text-xs font-medium text-slate-300">
                      Foto Profil (Upload atau URL Gambar)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <label className="ghost-btn cursor-pointer px-3 py-1.5 text-xs">
                        <Upload className="h-3.5 w-3.5" />
                        <span>Upload Foto</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                      {form.avatarUrl && (
                        <button
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, avatarUrl: '' }))}
                          className="rounded-xl border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/15"
                        >
                          Reset Avatar Default
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Titel / Peran Singkat
                    </label>
                    <input
                      type="text"
                      value={form.roleTitle}
                      onChange={(e) => setForm({ ...form, roleTitle: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Deskripsi Hero
                  </label>
                  <textarea
                    rows={2}
                    value={form.heroDescription}
                    onChange={(e) => setForm({ ...form, heroDescription: e.target.value })}
                    className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Pendidikan Saat Ini
                    </label>
                    <input
                      type="text"
                      value={form.education}
                      onChange={(e) => setForm({ ...form, education: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Bidang yang Diminati
                    </label>
                    <input
                      type="text"
                      value={form.fieldOfInterest}
                      onChange={(e) => setForm({ ...form, fieldOfInterest: e.target.value })}
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Interests & Skills Editor */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Minat &amp; Keahlian
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Tambah minat atau keahlian..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddSkill();
                        }
                      }}
                      className="flex-1 rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                    <button type="button" onClick={handleAddSkill} className="ghost-btn px-3 py-2">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {form.interestsAndSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#2c67ed]/20 px-2.5 py-1 text-xs text-blue-200 ring-1 ring-[#2c67ed]/40"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="text-blue-300 hover:text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Visi Pribadi
                  </label>
                  <textarea
                    rows={2}
                    value={form.vision}
                    onChange={(e) => setForm({ ...form, vision: e.target.value })}
                    className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Misi Pribadi
                  </label>
                  <textarea
                    rows={2}
                    value={form.mission}
                    onChange={(e) => setForm({ ...form, mission: e.target.value })}
                    className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="ghost-btn"
                  >
                    Batal
                  </button>
                  <button type="submit" className="electric-btn">
                    <Check className="h-4 w-4" />
                    <span>Simpan Perubahan</span>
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
