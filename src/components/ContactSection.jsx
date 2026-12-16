import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Instagram,
  Linkedin,
  Github,
  Copy,
  Check,
  ExternalLink,
  Edit3,
  X,
  RotateCcw,
  HardDrive,
  Send,
} from 'lucide-react';

export default function ContactSection({
  profile,
  onUpdateContact,
  onResetAllData,
}) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [editing, setEditing] = useState(false);
  const [contactForm, setContactForm] = useState(profile.contact);
  const [confirmReset, setConfirmReset] = useState(false);

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: Mail,
      accent: 'text-sky-300 bg-sky-500/15 ring-sky-400/35',
    },
    {
      key: 'instagram',
      label: 'Instagram',
      value: profile.contact.instagram,
      href: profile.contact.instagramUrl,
      icon: Instagram,
      accent: 'text-pink-300 bg-pink-500/15 ring-pink-400/35',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: profile.contact.linkedin,
      href: profile.contact.linkedinUrl,
      icon: Linkedin,
      accent: 'text-[#5b8ef7] bg-[#2c67ed]/20 ring-[#2c67ed]/45',
    },
    {
      key: 'github',
      label: 'GitHub',
      value: profile.contact.github,
      href: profile.contact.githubUrl,
      icon: Github,
      accent: 'text-slate-200 bg-slate-500/20 ring-slate-400/35',
    },
  ];

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const openEditModal = () => {
    setContactForm(profile.contact);
    setEditing(true);
  };

  const handleSaveContact = (e) => {
    e.preventDefault();
    onUpdateContact(contactForm);
    setEditing(false);
  };

  return (
    <section id="contact" className="relative pt-20 pb-12 md:pt-28 md:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#5b8ef7]">
              <Send className="h-3.5 w-3.5" />
              Connect &amp; Network
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Contact &amp; <span className="neon-text-gradient">Social Media</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Terhubung untuk kolaborasi proyek, peluang magang, mentorship, dan diskusi teknologi.
            </p>
          </div>
          <button type="button" onClick={openEditModal} className="ghost-btn self-start sm:self-auto">
            <Edit3 className="h-4 w-4 text-[#5b8ef7]" />
            <span>Edit Kontak</span>
          </button>
        </motion.div>

        {/* Contact Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactItems.map((item, idx) => {
            const Icon = item.icon;
            const isCopied = copiedKey === item.key;

            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-3xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.value)}
                      title="Salin"
                      className="rounded-xl border border-blue-500/20 bg-[#050816]/70 p-2 text-slate-400 transition hover:border-[#2c67ed]/60 hover:text-white"
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 truncate font-display text-sm font-semibold text-white sm:text-base">
                    {item.value}
                  </p>
                </div>

                <a
                  href={item.href}
                  target={item.key === 'email' ? undefined : '_blank'}
                  rel={item.key === 'email' ? undefined : 'noreferrer'}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#5b8ef7] transition hover:text-sky-300"
                >
                  <span>Kunjungi {item.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Footer & LocalStorage Control Bar */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-blue-500/20 pt-8 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2c67ed]/20 text-[#5b8ef7]">
              <HardDrive className="h-3.5 w-3.5" />
            </span>
            <span>
              Semua perubahan tersimpan otomatis di <strong className="text-slate-200">LocalStorage</strong> browser Anda.
            </span>
          </div>

          <div className="flex items-center gap-3">
            {confirmReset ? (
              <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-950/30 px-3 py-1.5">
                <span className="text-rose-200">Reset semua data ke default?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAllData();
                    setConfirmReset(false);
                  }}
                  className="rounded-lg bg-rose-600 px-2.5 py-1 font-medium text-white hover:bg-rose-500"
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg px-2 py-1 text-slate-300 hover:text-white"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/20 bg-[#090f24]/70 px-3 py-1.5 text-slate-300 transition hover:border-rose-400/40 hover:text-rose-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Default Data</span>
              </button>
            )}
            <span className="text-slate-500">•</span>
            <span>{profile.fullName}</span>
          </div>
        </footer>
      </div>

      {/* Edit Contact Modal */}
      <AnimatePresence>
        {editing && (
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
                  Edit Kontak &amp; Sosial Media
                </h3>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-blue-950/60 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSaveContact} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">Email</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Instagram Handle
                    </label>
                    <input
                      type="text"
                      value={contactForm.instagram}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, instagram: e.target.value })
                      }
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={contactForm.instagramUrl}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, instagramUrl: e.target.value })
                      }
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      LinkedIn Label
                    </label>
                    <input
                      type="text"
                      value={contactForm.linkedin}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, linkedin: e.target.value })
                      }
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={contactForm.linkedinUrl}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, linkedinUrl: e.target.value })
                      }
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      GitHub Label
                    </label>
                    <input
                      type="text"
                      value={contactForm.github}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, github: e.target.value })
                      }
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={contactForm.githubUrl}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, githubUrl: e.target.value })
                      }
                      className="w-full rounded-xl border border-blue-500/25 bg-[#050816]/80 px-3.5 py-2 text-sm text-white focus:border-[#2c67ed] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setEditing(false)} className="ghost-btn">
                    Batal
                  </button>
                  <button type="submit" className="electric-btn">
                    <Check className="h-4 w-4" />
                    <span>Simpan Kontak</span>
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
