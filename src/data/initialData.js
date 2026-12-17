export const STORAGE_KEYS = {
  PROFILE: 'career_roadmap_profile_v2',
  STAGES: 'career_roadmap_stages_v2',
  GOALS: 'career_roadmap_goals_v2',
};

export const defaultProfile = {
  fullName: 'Muh Muhshiy Dahadi',
  roleTitle: 'Pendidikan Bahasa Inggris • Visual & Video Creator',
  heroDescription:
    'Merancang perjalanan pengembangan diri dari bangku perkuliahan menuju target akademik S2 luar negeri, PPG, tes PAPK, serta karier impian.',
  education: 'Lulusan Pendidikan Bahasa Inggris',
  fieldOfInterest: 'Pasukan PBB, Penerbang AU, Desain Visual, dan Video Editor',
  avatarUrl: '',
  interestsAndSkills: [
    'English Communication',
    'Desain Canva',
    'Cinematic Video',
  ],
  contact: {
    email: 'muhshiydahadi08@gmail.com',
    instagram: '@muhshiy22',
    instagramUrl: 'https://instagram.com/muhshiy22',
    linkedin: 'Muhshiy Dahadi',
    linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=muhshiy%20dahadi',
  },
};

export const defaultRoadmapStages = [
  {
    id: 'stage-now',
    stageNumber: 'Stage 01',
    title: 'Now',
    timeframe: 'Now',
    target:
      'Memaksimalkan peran sebagai Fifth-Semester Student dengan penguatan Bahasa Inggris, organisasi, dan persiapan TOEFL.',
    description:
      'Fokus pengembangan diri saat ini melalui keaktifan organisasi kampus, peningkatan komunikasi bahasa Inggris, dan belajar TOEFL secara mandiri.',
    status: 'In Progress',
    skills: [
      { id: 's1-1', name: 'English Communication', learned: true },
      { id: 's1-2', name: 'TOEFL Otodidak', learned: false },
      { id: 's1-3', name: 'Organisasi Universitas', learned: true },
    ],
    checklist: [
      { id: 'c1-1', text: 'FIFTH-SEMESTER STUDENT', completed: true },
      {
        id: 'c1-2',
        text: 'Mengembangkan kemampuan komunikasi dalam Bahasa Inggris',
        completed: false,
      },
      {
        id: 'c1-3',
        text: 'Mengikuti kegiatan organisasi lingkup universitas',
        completed: true,
      },
      {
        id: 'c1-4',
        text: 'Belajar tes TOEFL secara otodidak',
        completed: false,
      },
    ],
  },
  {
    id: 'stage-2028',
    stageNumber: 'Stage 02',
    title: '2028',
    timeframe: '2028',
    target:
      'Lulus tepat waktu, meraih skor TOEFL resmi, dan mengikuti seleksi universitas luar negeri untuk lanjut S2.',
    description:
      'Tahap kelulusan sarjana serta langkah strategis menuju studi magister (S2) di universitas luar negeri.',
    status: 'Not Started',
    skills: [
      { id: 's2-1', name: 'TOEFL Official Test', learned: false },
      { id: 's2-2', name: 'Academic Writing & Motivation Letter', learned: false },
      { id: 's2-3', name: 'Persiapan Seleksi S2 Luar Negeri', learned: false },
    ],
    checklist: [
      { id: 'c2-1', text: 'Lulus', completed: false },
      { id: 'c2-2', text: 'Ikut tes TOEFL', completed: false },
      {
        id: 'c2-3',
        text: 'Mencoba tes ke Universitas Luar Negeri (Lanjut S2)',
        completed: false,
      },
    ],
  },
  {
    id: 'stage-2030-2031',
    stageNumber: 'Stage 03',
    title: '2030 / 2031',
    timeframe: '2030/2031',
    target:
      'Melanjutkan Pendidikan Profesi Guru (PPG) dan mengikuti seleksi Tes PAPK.',
    description:
      'Tahap pematangan profesionalisme dan penempuhan jalur pengabdian serta sertifikasi karier melalui PPG dan Tes PAPK.',
    status: 'Not Started',
    skills: [
      { id: 's3-1', name: 'Pedagogik & Sertifikasi PPG', learned: false },
      { id: 's3-2', name: 'Kesiapan Fisik & Akademik PAPK', learned: false },
      { id: 's3-3', name: 'Leadership & Disiplin', learned: false },
    ],
    checklist: [
      { id: 'c3-1', text: 'Lanjut PPG', completed: false },
      { id: 'c3-2', text: 'Tes PAPK', completed: false },
    ],
  },
];

export const defaultGoals = [
  {
    id: 'goal-1',
    category: 'short',
    title: 'Tingkatkan Kefasihan English Communication & Latihan TOEFL',
    description:
      'Rutin praktik speaking dan mengerjakan latihan soal TOEFL secara otodidak setiap minggu.',
    timeframe: 'Now',
    priority: 'High',
    completed: false,
  },
  {
    id: 'goal-2',
    category: 'short',
    title: 'Kembangkan Portofolio Desain Canva & Cinematic Video',
    description:
      'Membuat karya desain visual dan editing video sinematik untuk mengasah kreativitas.',
    timeframe: 'Now',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 'goal-3',
    category: 'mid',
    title: 'Lulus Pendidikan Bahasa Inggris & Ikut Tes TOEFL Resmi',
    description:
      'Menyelesaikan studi sarjana dengan hasil terbaik dan memperoleh sertifikat TOEFL.',
    timeframe: '2028',
    priority: 'High',
    completed: false,
  },
  {
    id: 'goal-4',
    category: 'mid',
    title: 'Mendaftar & Mengikuti Tes S2 Universitas Luar Negeri',
    description:
      'Menyiapkan dokumen beasiswa dan mengikuti seleksi masuk program magister di luar negeri.',
    timeframe: '2028',
    priority: 'High',
    completed: false,
  },
  {
    id: 'goal-5',
    category: 'long',
    title: 'Menyelesaikan Program PPG',
    description:
      'Mengikuti Pendidikan Profesi Guru untuk memperkuat kompetensi pendidik profesional.',
    timeframe: '2030/2031',
    priority: 'High',
    completed: false,
  },
  {
    id: 'goal-6',
    category: 'long',
    title: 'Mengikuti & Lolos Tes PAPK',
    description:
      'Mempersiapkan diri secara akademik, mental, dan fisik untuk seleksi Perwira Prajurit Karier (PAPK).',
    timeframe: '2030/2031',
    priority: 'High',
    completed: false,
  },
];
