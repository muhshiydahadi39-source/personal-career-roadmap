export const STORAGE_KEYS = {
  PROFILE: 'career_roadmap_profile_v1',
  STAGES: 'career_roadmap_stages_v1',
  GOALS: 'career_roadmap_goals_v1',
  COURSES: 'career_roadmap_courses_v1',
};

export const defaultProfile = {
  fullName: 'Muh Muhshiy Dahadi',
  roleTitle: 'Aspiring Full-Stack Engineer & Tech Explorer',
  heroDescription:
    'Merancang perjalanan pengembangan diri dari fondasi awal hingga mencapai puncak karier profesional di industri teknologi dengan strategi yang terukur.',
  education: 'S1 Teknik Informatika — Semester 4',
  fieldOfInterest: 'Software Engineering, Web Architecture & AI Product',
  avatarUrl: '',
  interestsAndSkills: [
    'React.js & TypeScript',
    'Tailwind CSS & UI Motion',
    'Problem Solving',
    'System Design',
    'English Communication',
    'Project Management',
  ],
  vision:
    'Menjadi software engineer yang kompeten, adaptif, dan berdampak luas dalam menciptakan solusi digital modern yang bermanfaat bagi masyarakat.',
  mission:
    'Mengasah keahlian teknis dan soft skills secara konsisten, membangun portofolio berstandar industri, aktif berkolaborasi, dan terus belajar sepanjang hayat.',
  contact: {
    email: 'rakapratama.dev@gmail.com',
    instagram: '@rakapratama.dev',
    instagramUrl: 'https://instagram.com/rakapratama.dev',
    linkedin: 'linkedin.com/in/rakapratama',
    linkedinUrl: 'https://linkedin.com/in/rakapratama',
    github: 'github.com/rakapratama',
    githubUrl: 'https://github.com/rakapratama',
  },
};

export const defaultRoadmapStages = [
  {
    id: 'stage-1',
    stageNumber: 'Stage 01',
    title: 'Self Discovery',
    timeframe: '2024 – 2025',
    target: 'Menemukan arah karier yang jelas sesuai potensi dan minat pribadi.',
    description:
      'Tahap awal untuk memetakan kepribadian, ketertarikan bidang teknologi, tujuan pendidikan, serta mengidentifikasi kompetensi utama yang perlu dibangun.',
    status: 'Completed',
    skills: [
      { id: 's1-1', name: 'Self-Assessment', learned: true },
      { id: 's1-2', name: 'Career Mapping', learned: true },
      { id: 's1-3', name: 'SMART Goal Setting', learned: true },
      { id: 's1-4', name: 'Time Management', learned: true },
    ],
    checklist: [
      { id: 'c1-1', text: 'Mengenali minat dan potensi diri.', completed: true },
      { id: 'c1-2', text: 'Menentukan tujuan pendidikan dan karier.', completed: true },
      { id: 'c1-3', text: 'Mengidentifikasi kemampuan yang perlu dikembangkan.', completed: true },
    ],
  },
  {
    id: 'stage-2',
    stageNumber: 'Stage 02',
    title: 'Learning & Development',
    timeframe: '2025 – 2026',
    target: 'Menguasai dasar akademik, kursus terstruktur, dan kelancaran komunikasi.',
    description:
      'Fokus pada penguatan landasan teori akademik, mengikuti kursus relevan, mempelajari skill baru, dan meningkatkan kefasihan bahasa Inggris.',
    status: 'In Progress',
    skills: [
      { id: 's2-1', name: 'JavaScript ES6+', learned: true },
      { id: 's2-2', name: 'React.js Fundamentals', learned: true },
      { id: 's2-3', name: 'English Speaking & Writing', learned: false },
      { id: 's2-4', name: 'Git & Clean Code', learned: true },
    ],
    checklist: [
      { id: 'c2-1', text: 'Mengembangkan kemampuan akademik.', completed: true },
      { id: 'c2-2', text: 'Mengikuti kursus dan pelatihan.', completed: true },
      { id: 'c2-3', text: 'Mempelajari keterampilan baru.', completed: false },
      { id: 'c2-4', text: 'Meningkatkan kemampuan komunikasi dan bahasa Inggris.', completed: false },
    ],
  },
  {
    id: 'stage-3',
    stageNumber: 'Stage 03',
    title: 'Skill Building',
    timeframe: '2026 – 2027',
    target: 'Memiliki portofolio project pribadi yang kuat dan rekam jejak organisasi.',
    description:
      'Mengaplikasikan pengetahuan ke dalam proyek nyata, aktif berorganisasi untuk melatih leadership, dan menyusun portofolio profesional.',
    status: 'Not Started',
    skills: [
      { id: 's3-1', name: 'Full-Stack Web Apps', learned: false },
      { id: 's3-2', name: 'UI/UX & Motion Design', learned: false },
      { id: 's3-3', name: 'Team Collaboration', learned: false },
      { id: 's3-4', name: 'Technical Documentation', learned: false },
    ],
    checklist: [
      { id: 'c3-1', text: 'Mengembangkan kemampuan teknis dan soft skills.', completed: false },
      { id: 'c3-2', text: 'Mengerjakan project pribadi.', completed: false },
      { id: 'c3-3', text: 'Mengikuti kegiatan organisasi dan pengalaman praktis.', completed: false },
      { id: 'c3-4', text: 'Membangun portofolio pencapaian.', completed: false },
    ],
  },
  {
    id: 'stage-4',
    stageNumber: 'Stage 04',
    title: 'Professional Experience',
    timeframe: '2027 – 2028',
    target: 'Menyelesaikan program magang dan membangun jaringan profesional industri.',
    description:
      'Mengalami standar kerja industri sesungguhnya melalui magang atau proyek profesional, memperluas koneksi, dan mengasah spesialisasi karier.',
    status: 'Not Started',
    skills: [
      { id: 's4-1', name: 'Agile & Scrum Workflow', learned: false },
      { id: 's4-2', name: 'Testing & Deployment', learned: false },
      { id: 's4-3', name: 'Professional Networking', learned: false },
      { id: 's4-4', name: 'System Architecture', learned: false },
    ],
    checklist: [
      { id: 'c4-1', text: 'Mengikuti program magang.', completed: false },
      { id: 'c4-2', text: 'Mencari pengalaman kerja.', completed: false },
      { id: 'c4-3', text: 'Memperluas relasi profesional.', completed: false },
      { id: 'c4-4', text: 'Mengembangkan kemampuan sesuai bidang karier.', completed: false },
    ],
  },
  {
    id: 'stage-5',
    stageNumber: 'Stage 05',
    title: 'Career Achievement',
    timeframe: '2028+',
    target: 'Berkarier di bidang impian, kompeten secara profesional, dan mandiri finansial.',
    description:
      'Mencapai posisi profesional yang ditargetkan, menjaga kinerja unggul, mencapai stabilitas finansial, dan terus bertumbuh mengikuti perkembangan zaman.',
    status: 'Not Started',
    skills: [
      { id: 's5-1', name: 'Product Ownership', learned: false },
      { id: 's5-2', name: 'Financial Management', learned: false },
      { id: 's5-3', name: 'Mentorship & Leadership', learned: false },
      { id: 's5-4', name: 'Continuous Innovation', learned: false },
    ],
    checklist: [
      { id: 'c5-1', text: 'Mendapatkan pekerjaan sesuai bidang yang diminati.', completed: false },
      { id: 'c5-2', text: 'Menjadi profesional yang kompeten.', completed: false },
      { id: 'c5-3', text: 'Mencapai kemandirian finansial.', completed: false },
      { id: 'c5-4', text: 'Terus belajar dan berkembang.', completed: false },
    ],
  },
];

export const defaultGoals = [
  {
    id: 'goal-1',
    category: 'short',
    title: 'Selesaikan Sertifikasi React & Modern Frontend',
    description: 'Menyelesaikan kurikulum React, Tailwind CSS, dan state management beserta 2 mini project.',
    timeframe: '3 Bulan',
    priority: 'High',
    completed: true,
  },
  {
    id: 'goal-2',
    category: 'short',
    title: 'Tingkatkan Skor TOEFL / English Speaking',
    description: 'Latihan speaking 30 menit setiap hari dan mengikuti simulasi tes bahasa Inggris.',
    timeframe: '4 Bulan',
    priority: 'High',
    completed: false,
  },
  {
    id: 'goal-3',
    category: 'mid',
    title: 'Bangun 3 Portofolio Full-Stack Unggulan',
    description: 'Merancang, mengembangkan, dan men-deploy 3 aplikasi web dengan dokumentasi lengkap di GitHub.',
    timeframe: '1 Tahun',
    priority: 'High',
    completed: false,
  },
  {
    id: 'goal-4',
    category: 'mid',
    title: 'Diterima Program Magang Software Engineer',
    description: 'Mempersiapkan CV ATS-friendly, latihan algoritma, dan lolos seleksi magang di perusahaan teknologi.',
    timeframe: '1.5 Tahun',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 'goal-5',
    category: 'long',
    title: 'Menjadi Software Engineer Profesional & Kompeten',
    description: 'Bekerja di posisi impian dengan kontribusi nyata pada produk berskala luas.',
    timeframe: '3–4 Tahun',
    priority: 'High',
    completed: false,
  },
  {
    id: 'goal-6',
    category: 'long',
    title: 'Kemandirian Finansial & Dana Investasi Pribadi',
    description: 'Membangun stabilitas keuangan, dana darurat 12 bulan, dan portofolio investasi jangka panjang.',
    timeframe: '5 Tahun',
    priority: 'Medium',
    completed: false,
  },
];

export const defaultCourses = [
  {
    id: 'course-1',
    title: 'Belajar Dasar Pemrograman Web & JavaScript',
    platform: 'Dicoding / Self-Paced',
    completed: true,
  },
  {
    id: 'course-2',
    title: 'React.js & Modern UI Engineering',
    platform: 'Online Bootcamp',
    completed: true,
  },
  {
    id: 'course-3',
    title: 'Git, GitHub & Agile Collaboration',
    platform: 'Coursera',
    completed: true,
  },
  {
    id: 'course-4',
    title: 'Backend API & Cloud Deployment Basics',
    platform: 'Udemy',
    completed: false,
  },
];
