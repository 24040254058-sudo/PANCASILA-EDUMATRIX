import {
  AudioScenario,
  BarcodeCase,
  GridThemeId,
  GridTile,
  QuizPackageId,
  QuizQuestion,
  StudentAttempt,
} from '../types';

export const ACCESS_CODE = 'EDUMATRIX';
export const TEACHER_PIN = 'GURU123';

export const QUIZ_PACKAGES: Record<
  QuizPackageId,
  { id: QuizPackageId; label: string; shortLabel: string; questionCount: number; description: string }
> = {
  'lengkap-10': {
    id: 'lengkap-10',
    label: 'Lengkap: 10 Soal',
    shortLabel: 'Lengkap (10 Soal)',
    questionCount: 10,
    description: 'Gabungan materi Anti-Perundungan (Sila ke-2) dan Sejarah Pancasila (BPUPKI & PPKI).',
  },
  'anti-perundungan-6': {
    id: 'anti-perundungan-6',
    label: 'Fokus Anti-Perundungan: 6 Soal',
    shortLabel: 'Anti-Perundungan (6 Soal)',
    questionCount: 6,
    description: 'Latihan empati, peran saksi penolong, etika digital, dan keberanian melapor ke guru.',
  },
  'sejarah-pancasila-6': {
    id: 'sejarah-pancasila-6',
    label: 'Fokus Sejarah Pancasila BPUPKI & PPKI: 6 Soal',
    shortLabel: 'Sejarah BPUPKI & PPKI (6 Soal)',
    questionCount: 6,
    description: 'Perumusan dasar negara, sidang BPUPKI, pengesahan PPKI, dan makna Sila ke-2.',
  },
};

export const ALL_QUESTIONS: QuizQuestion[] = [
  {
    id: 'Q-AP-01',
    category: 'anti-perundungan',
    prompt: 'Sila ke-2 Pancasila berbunyi "Kemanusiaan yang Adil dan Beradab". Sikap yang sesuai saat melihat teman duduk sendirian dan dijauhi adalah...',
    options: [
      'Menghampiri dengan ramah dan mengajaknya bermain bersama',
      'Ikut menjauh supaya tidak dianggap aneh oleh teman lain',
      'Menonton saja dari jauh tanpa berbuat apa-apa',
      'Menertawakan karena ia tidak punya banyak teman',
    ],
    correctIndex: 0,
    explanation: 'Sila ke-2 mengajarkan kita memperlakukan setiap teman dengan penuh kasih sayang, adil, dan bermartabat.',
  },
  {
    id: 'Q-AP-02',
    category: 'anti-perundungan',
    prompt: 'Saat Raka membaca di depan kelas lalu salah mengucapkan kata, beberapa teman tertawa keras. Tindakan terbaik sebagai teman sekelas adalah...',
    options: [
      'Ikut tertawa agar suasana kelas terlihat ramai',
      'Merekam kejadian itu untuk dibagikan ke grup chat',
      'Menenangkan kelas, menghargai usaha Raka, dan memberi semangat',
      'Menyuruh Raka berhenti membaca dan langsung duduk',
    ],
    correctIndex: 2,
    explanation: 'Menghargai usaha teman yang sedang belajar adalah wujud sikap beradab dan mencegah luka hati akibat ejekan.',
  },
  {
    id: 'Q-AP-03',
    category: 'anti-perundungan',
    prompt: 'Mengapa perbuatan menyembunyikan tas atau alat tulis teman dengan alasan "cuma bercanda" termasuk perundungan?',
    options: [
      'Karena membuat tas teman menjadi kotor',
      'Karena membuat teman merasa cemas, sedih, dan dirugikan',
      'Karena guru tidak suka melihat tas berserakan',
      'Karena alat tulis sekolah harganya mahal',
    ],
    correctIndex: 1,
    explanation: 'Candaan yang menyakiti perasaan, membuat takut, atau merugikan orang lain bukanlah hal lucu, melainkan perundungan.',
  },
  {
    id: 'Q-AP-04',
    category: 'anti-perundungan',
    prompt: 'Jika seorang teman bercerita kepadamu bahwa ia sering diganggu tetapi takut melapor ke guru, apa langkah bijak yang perlu kamu lakukan?',
    options: [
      'Menyuruhnya membalas gangguan itu sendirian',
      'Berjanji diam selamanya walaupun temanmu terus sedih',
      'Menemani dan meyakinkannya bahwa guru siap melindungi dan membantu',
      'Membocorkan ceritanya ke semua anak di lapangan sekolah',
    ],
    correctIndex: 2,
    explanation: 'Korban perundungan butuh dukungan saksi yang peduli. Menemani teman melapor ke guru membantu menghentikan perundungan lebih cepat.',
  },
  {
    id: 'Q-AP-05',
    category: 'anti-perundungan',
    prompt: 'Di grup chat kelas, ada teman yang mengirim stiker ejekan tentang penampilan teman lain. Sikap warga digital yang beradab adalah...',
    options: [
      'Mengingatkan dengan sopan agar menghentikan ejekan dan memberi dukungan ke teman yang diejek',
      'Mengirim lebih banyak stiker lucu agar ikut ramai',
      'Keluar dari grup tanpa peduli perasaan teman yang disudutkan',
      'Menyimpan tangkapan layar untuk disebarkan ke kelas sebelah',
    ],
    correctIndex: 0,
    explanation: 'Etika digital sesuai Sila ke-2 menuntut kita menjaga kata dan gambar di media sosial agar tidak melukai martabat orang lain.',
  },
  {
    id: 'Q-AP-06',
    category: 'anti-perundungan',
    prompt: 'Kita memiliki teman penyandang disabilitas di sekolah. Sikap yang mencerminkan kemanusiaan yang adil dan beradab adalah...',
    options: [
      'Mengasihani secara berlebihan dan melarangnya ikut kegiatan',
      'Menghormati haknya, bersikap setara, dan membantu bila ia membutuhkan',
      'Menirukan cara bicaranya atau cara jalannya sebagai bahan candaan',
      'Memilih kelompok hanya dengan teman yang kondisi fisiknya sama',
    ],
    correctIndex: 1,
    explanation: 'Setiap anak memiliki martabat dan hak belajar yang setara. Sila ke-2 melindungi seluruh anak termasuk teman difabel dari diskriminasi.',
  },
  {
    id: 'Q-SP-01',
    category: 'sejarah-pancasila',
    prompt: 'Badan yang dibentuk untuk menyelidiki dan mempersiapkan dasar negara Indonesia merdeka (termasuk merumuskan Pancasila) adalah...',
    options: [
      'BPUPKI (Dokuritsu Junbi Cosakai)',
      'Budi Utomo',
      'Sumpah Pemuda',
      'Komite Olahraga Nasional',
    ],
    correctIndex: 0,
    explanation: 'BPUPKI mengadakan sidang pertama pada 29 Mei–1 Juni 1945 untuk membahas rumusan dasar negara Indonesia.',
  },
  {
    id: 'Q-SP-02',
    category: 'sejarah-pancasila',
    prompt: 'Pada tanggal 1 Juni 1945 dalam sidang BPUPKI, tokoh yang menyampaikan pidato tentang lima prinsip dasar negara dan menamainya "Pancasila" adalah...',
    options: [
      'Mohammad Hatta',
      'Ir. Soekarno',
      'Ki Hajar Dewantara',
      'Jenderal Soedirman',
    ],
    correctIndex: 1,
    explanation: 'Ir. Soekarno menyampaikan gagasan dasar negara bernama Pancasila pada 1 Juni 1945, yang kini diperingati sebagai Hari Lahir Pancasila.',
  },
  {
    id: 'Q-SP-03',
    category: 'sejarah-pancasila',
    prompt: 'Lembaga yang bertugas mengesahkan UUD 1945 dan rumusan final Pancasila pada tanggal 18 Agustus 1945 adalah...',
    options: [
      'BPUPKI',
      'PPKI (Panitia Persiapan Kemerdekaan Indonesia)',
      'Lembaga Sensor Sekolah',
      'Dewan Perwakilan Daerah',
    ],
    correctIndex: 1,
    explanation: 'Sehari setelah Proklamasi Kemerdekaan, PPKI bersidang pada 18 Agustus 1945 untuk mengesahkan UUD 1945 beserta pembukaannya yang memuat Pancasila.',
  },
  {
    id: 'Q-SP-04',
    category: 'sejarah-pancasila',
    prompt: 'Lambang Sila ke-2 Pancasila adalah rantai emas yang tersusun dari mata rantai berbentuk persegi dan lingkaran. Makna lambang tersebut adalah...',
    options: [
      'Kekayaan alam Indonesia sangat melimpah',
      'Hubungan sesama manusia (laki-laki dan perempuan) yang saling terikat, membantu, dan menghormati secara setara',
      'Persaingan antar siswa untuk menjadi juara kelas',
      'Aturan lalu lintas di jalan raya kota',
    ],
    correctIndex: 1,
    explanation: 'Mata rantai persegi dan lingkaran melambangkan keterikatan sesama manusia yang saling menguatkan dalam keadilan dan adab.',
  },
  {
    id: 'Q-SP-05',
    category: 'sejarah-pancasila',
    prompt: 'Siapakah tokoh yang menjabat sebagai Ketua BPUPKI saat sidang perumusan dasar negara berlangsung?',
    options: [
      'Dr. K.R.T. Radjiman Wedyodiningrat',
      'Mr. Muhammad Yamin',
      'Mr. Soepomo',
      'Pangeran Diponegoro',
    ],
    correctIndex: 0,
    explanation: 'Dr. K.R.T. Radjiman Wedyodiningrat memimpin BPUPKI dan mengajukan pertanyaan mendasar tentang dasar negara Indonesia merdeka.',
  },
  {
    id: 'Q-SP-06',
    category: 'sejarah-pancasila',
    prompt: 'Sebelum disahkan PPKI pada 18 Agustus 1945, Panitia Sembilan menghasilkan dokumen rumusan dasar negara tanggal 22 Juni 1945 yang dikenal dengan nama...',
    options: [
      'Piagam Jakarta (Jakarta Charter)',
      'Deklarasi Surabaya',
      'Perjanjian Linggarjati',
      'Teks Proklamasi',
    ],
    correctIndex: 0,
    explanation: 'Panitia Sembilan merumuskan Piagam Jakarta pada 22 Juni 1945 sebagai kesepakatan luhur para pendiri bangsa sebelum penyempurnaan di sidang PPKI.',
  },
];

export function getQuestionsForPackage(packageId: QuizPackageId): QuizQuestion[] {
  if (packageId === 'anti-perundungan-6') {
    return ALL_QUESTIONS.filter((q) => q.category === 'anti-perundungan').slice(0, 6);
  }
  if (packageId === 'sejarah-pancasila-6') {
    return ALL_QUESTIONS.filter((q) => q.category === 'sejarah-pancasila').slice(0, 6);
  }
  // lengkap-10: 6 anti-perundungan + 4 sejarah pancasila
  return [
    ...ALL_QUESTIONS.filter((q) => q.category === 'anti-perundungan').slice(0, 6),
    ...ALL_QUESTIONS.filter((q) => q.category === 'sejarah-pancasila').slice(0, 4),
  ];
}

export const GRID_TILES_BY_THEME: Record<GridThemeId, GridTile[]> = {
  'anti-perundungan': [
    {
      number: 1,
      shortTitle: 'START · Detektif Pancasila',
      kind: 'start',
      prompt: 'Selamat datang Detektif Pancasila! Apa inti utama dari Sila ke-2 "Kemanusiaan yang Adil dan Beradab" di sekolah?',
      options: [
        'Memperlakukan semua teman dengan hormat, adil, dan tidak menyakiti siapa pun',
        'Hanya berteman dengan anak yang duduk satu baris dengan kita',
        'Selalu menjadi yang paling menang dalam setiap permainan',
        'Diam saja ketika ada teman yang sedih',
      ],
      correctIndex: 0,
      explanation: 'Langkah pertama Detektif Pancasila adalah menghormati martabat setiap teman tanpa membeda-bedakan.',
    },
    {
      number: 2,
      shortTitle: 'Scan Kasus Video Nyata',
      kind: 'scan',
      prompt: 'Pada kotak ke-2, pindai QR di tab Kasus & Barcode untuk menonton video kasus perundungan nyata lalu mengerjakan soal Sila ke-2!',
    },
    {
      number: 3,
      shortTitle: 'Soal Sila ke-2',
      kind: 'pancasila',
      prompt: 'Lambang rantai emas pada Sila ke-2 memiliki mata rantai yang saling berkaitan erat. Artinya bagi siswa SD adalah...',
      options: [
        'Kita saling membutuhkan dan harus saling menjaga perasaan satu sama lain',
        'Kita tidak boleh meminjamkan penghapus kepada teman',
        'Anak kelas 6 lebih tinggi derajatnya daripada kelas 3',
        'Masalah teman bukan urusan kita',
      ],
      correctIndex: 0,
      explanation: 'Seperti mata rantai yang saling tersambung, kelas yang hangat terwujud saat semua siswa saling melindungi.',
    },
    {
      number: 4,
      shortTitle: 'Pilih Peran · Empathy Walk',
      kind: 'crossroads',
      korbanStory:
        'Teman 1: "Eh, geser tasmu dong, tutupin bangkunya... jangan kasih dia duduk di sini! Hihihi..." — Aku (Pelan): "Kok tasnya ditaruh di bangku semua? Aku kan cuma mau makan bekal bareng kalian... kenapa aku gak diajak? Dadaku sesak banget..."',
      saksiStory:
        'Teman 1: "Biarin aja dia berdiri di sana!" — Aku sebagai Saksi: "Eh, jangan gitu dong! Gak enak tau kalau kita yang dijauhin!" — (Menyapa lembut): "Hei, jangan sedih ya... sini duduk di sebelahku aja, kita makan bekal bareng!"',
    },
    {
      number: 5,
      shortTitle: 'Kasus Candaan & Julukan',
      kind: 'case',
      prompt: 'Teman-teman memanggil Budi dengan nama julukan yang membuatnya murung. Saat Budi bilang "Aku tidak suka dipanggil begitu", sikapmu adalah...',
      options: [
        'Berhenti memanggil julukan itu dan memanggil namanya dengan baik',
        'Bilang "Ah kamu baper banget, cuma bercanda"',
        'Memanggilnya lebih keras supaya kelas tertawa',
        'Menyuruh Budi pindah ke kelas lain',
      ],
      correctIndex: 0,
      explanation: 'Ketika teman merasa tidak nyaman, candaan harus segera dihentikan. Menghormati nama teman adalah adab yang baik.',
    },
    {
      number: 6,
      shortTitle: 'Kasus Barang Disembunyikan',
      kind: 'case',
      prompt: 'Kotak pensil Siti sengaja disembunyikan di lemari belakang sebelum ulangan. Apa dampak perbuatan tersebut?',
      options: [
        'Siti merasa panik, sedih, dan terganggu saat hendak belajar',
        'Siti menjadi lebih cepat menemukan pensil cadangan',
        'Tidak ada dampak karena nanti juga dikembalikan',
        'Kelas menjadi lebih disiplin',
      ],
      correctIndex: 0,
      explanation: 'Menyembunyikan barang teman menimbulkan rasa cemas dan merugikan hak teman untuk belajar dengan tenang.',
    },
    {
      number: 7,
      shortTitle: 'Etika Grup Chat Kelas',
      kind: 'case',
      prompt: 'Ada teman yang dikeluarkan dari grup belajar kelas tanpa alasan jelas lalu dibicarakan di belakang. Langkahmu adalah...',
      options: [
        'Mengajak ia masuk kembali dan meluruskan suasana dengan jujur dan ramah',
        'Diam karena takut ikut dikeluarkan dari grup',
        'Membuat grup baru tanpa dia juga',
        'Ikut berkomentar negatif agar disukai admin grup',
      ],
      correctIndex: 0,
      explanation: 'Pengucilan di ruang digital sama menyakitkannya dengan di dunia nyata. Berani membela keadilan berarti menjaga persahabatan.',
    },
    {
      number: 8,
      shortTitle: 'Keberanian Melapor ke Guru',
      kind: 'practice',
      prompt: 'Jika kamu atau temanmu terus-menerus diganggu di sekolah, siapa orang dewasa tepercaya di sekolah yang wajib segera diberi tahu?',
      options: [
        'Wali kelas, guru BK, atau kepala sekolah',
        'Tidak perlu memberi tahu siapa pun',
        'Akun tidak dikenal di media sosial',
        'Dibiarkan sampai akhir semester',
      ],
      correctIndex: 0,
      explanation: 'Melapor kepada guru bukanlah perbuatan "tukang adu", melainkan langkah berani untuk melindungi diri sendiri dan teman.',
    },
    {
      number: 9,
      shortTitle: 'Latihan Empati & Adab',
      kind: 'practice',
      prompt: 'Kalimat dukungan mana yang paling menenangkan untuk teman yang baru saja ditertawakan di depan kelas?',
      options: [
        '"Aku lihat usahamu bagus kok, yuk kita berlatih bareng lagi!"',
        '"Makanya lain kali jangan maju kalau belum hafal."',
        '"Sudah biasa ditertawakan di kelas ini."',
        '"Kenapa sih suaramu pelan sekali?"',
      ],
      correctIndex: 0,
      explanation: 'Kalimat positif memulihkan rasa percaya diri teman dan menghentikan dampak buruk ejekan.',
    },
    {
      number: 10,
      shortTitle: 'FINISH · Dashboard Siswa',
      kind: 'finish',
      prompt: 'Hebat! Kamu sudah menyelesaikan seluruh 10 Kotak Matras Empathy Walk. Sekarang saatnya evaluasi akhir dan refleksi di Dashboard Siswa untuk meraih Lencana Digital Detektif Pancasila!',
    },
  ],
  'sejarah-pancasila': [
    {
      number: 1,
      shortTitle: 'START · Detektif Sejarah',
      kind: 'start',
      prompt: 'Selamat datang di jalur Sejarah Pancasila! Kapan Hari Lahir Pancasila diperingati setiap tahun di Indonesia?',
      options: ['1 Juni', '17 Agustus', '28 Oktober', '10 November'],
      correctIndex: 0,
      explanation: 'Tanggal 1 Juni 1945 adalah momen pidato Ir. Soekarno yang memperkenalkan istilah Pancasila di sidang BPUPKI.',
    },
    {
      number: 2,
      shortTitle: 'Scan Kasus Video Nyata',
      kind: 'scan',
      prompt: 'Ayo lihat bagaimana nilai luhur Pancasila diterapkan untuk mencegah perundungan melalui video kasus nyata di tab Kasus & Barcode!',
    },
    {
      number: 3,
      shortTitle: 'Sidang BPUPKI',
      kind: 'pancasila',
      prompt: 'BPUPKI dibentuk pada masa persiapan kemerdekaan. Apa tujuan utama sidang pertama BPUPKI tanggal 29 Mei–1 Juni 1945?',
      options: [
        'Merumuskan dasar negara Indonesia merdeka',
        'Membentuk tim sepak bola nasional',
        'Mengatur jadwal libur sekolah',
        'Membangun pelabuhan di Surabaya',
      ],
      correctIndex: 0,
      explanation: 'Sidang pertama BPUPKI membahas dasar negara yang menjadi pondasi bangsa Indonesia.',
    },
    {
      number: 4,
      shortTitle: 'Pilih Peran · Empathy Walk',
      kind: 'crossroads',
      korbanStory:
        'Teman 1: "Usulmu gak usah didengerin ah, aneh!" — Aku (Pelan): "Padahal aku sudah berani angkat tangan... kalau pendapatku ditertawakan, aku jadi takut bicara lagi."',
      saksiStory:
        'Teman 1: "Usulnya lewati aja!" — Aku sebagai Saksi: "Eh, jangan gitu! Di sidang BPUPKI para pendiri bangsa saling menghormati pendapat. Ayo kita dengarkan usul teman kita sampai selesai!"',
    },
    {
      number: 5,
      shortTitle: 'Ketua BPUPKI',
      kind: 'case',
      prompt: 'Siapakah Ketua BPUPKI yang memimpin jalannya sidang perumusan dasar negara?',
      options: [
        'Dr. K.R.T. Radjiman Wedyodiningrat',
        'Kapiten Pattimura',
        'Cut Nyak Dien',
        'R.A. Kartini',
      ],
      correctIndex: 0,
      explanation: 'Dr. Radjiman Wedyodiningrat memimpin sidang BPUPKI dengan bijaksana dan terbuka terhadap pendapat tokoh bangsa.',
    },
    {
      number: 6,
      shortTitle: 'Tiga Tokoh Pengusul',
      kind: 'case',
      prompt: 'Selain Ir. Soekarno, dua tokoh lain yang turut menyampaikan usulan dasar negara pada sidang pertama BPUPKI adalah...',
      options: [
        'Mr. Muhammad Yamin dan Mr. Soepomo',
        'Tuanku Imam Bonjol dan Pangeran Antasari',
        'Sultan Hasanuddin dan Sisingamangaraja',
        'Ahmad Yani dan Suprapto',
      ],
      correctIndex: 0,
      explanation: 'Muhammad Yamin (29 Mei), Soepomo (31 Mei), dan Soekarno (1 Juni) menyampaikan gagasan berharga tentang dasar negara.',
    },
    {
      number: 7,
      shortTitle: 'Panitia Sembilan',
      kind: 'case',
      prompt: 'Dokumen rumusan dasar negara hasil kerja Panitia Sembilan pada 22 Juni 1945 disebut...',
      options: [
        'Piagam Jakarta',
        'Sumpah Palapa',
        'Maklumat Pemerintah',
        'Perjanjian Renville',
      ],
      correctIndex: 0,
      explanation: 'Piagam Jakarta disusun oleh Panitia Sembilan melalui musyawarah yang penuh semangat persatuan.',
    },
    {
      number: 8,
      shortTitle: 'Pengesahan PPKI',
      kind: 'practice',
      prompt: 'Setelah BPUPKI dibubarkan, dibentuklah PPKI. Kapan PPKI mengesahkan UUD 1945 dan Pancasila secara resmi?',
      options: [
        '18 Agustus 1945',
        '1 Juni 1945',
        '20 Mei 1908',
        '17 Agustus 1950',
      ],
      correctIndex: 0,
      explanation: 'Pada 18 Agustus 1945, PPKI mengesahkan UUD 1945 yang di dalam Pembukaannya tercantum rumusan resmi Pancasila.',
    },
    {
      number: 9,
      shortTitle: 'Teladan Pendiri Bangsa',
      kind: 'practice',
      prompt: 'Wujud mengamalkan nilai sejarah Pancasila di halaman sekolah saat bermain bersama adalah...',
      options: [
        'Bermain adil sesuai giliran dan tidak mengucilkan teman mana pun',
        'Menguasai ayunan sepanjang waktu istirahat',
        'Memilih teman bermain berdasarkan barang mewahnya',
        'Menertawakan teman yang terjatuh saat berlari',
      ],
      correctIndex: 0,
      explanation: 'Keadilan dan adab kemanusiaan dimulai dari hal sederhana saat bermain dan belajar bersama.',
    },
    {
      number: 10,
      shortTitle: 'FINISH · Dashboard Siswa',
      kind: 'finish',
      prompt: 'Luar biasa! Kamu telah menaklukkan seluruh 10 kotak jalur Sejarah Pancasila & Empati. Lanjutkan ke Dashboard Siswa untuk evaluasi dan Lencana Digital!',
    },
  ],
};

export const AUDIO_SCENARIOS: AudioScenario[] = [
  {
    id: 'AUD-01',
    number: 1,
    role: 'Korban',
    isFree: true,
    title: 'Dikucilkan Saat Istirahat',
    subtitle: 'Mendengar langsung bisikan teman yang menutup bangku kantin.',
    silaConnection:
      'Sila ke-2 mengajarkan bahwa setiap anak berhak diterima dan diajak berteman dengan tulus.',
    lines: [
      {
        speaker: 'Rudi',
        roleTag: 'Pengejek',
        voice: 'Puck',
        style: '8-year-old Indonesian elementary school boy, whispering playfully and teasingly with a snicker.',
        pitch: 1.62,
        rateOffset: 0.04,
        text: '“Eh, geser tasmu cepetan! Tutupin bangkunya, jangan kasih dia duduk di sini!”',
        ttsText: 'Eh, geser tasmu cepetan! Tutupin bangkunya, jangan kasih dia duduk di sini! <laugh>',
      },
      {
        speaker: 'Sinta',
        roleTag: 'Pengejek',
        voice: 'Zephyr',
        style: '8-year-old Indonesian elementary school girl, giggling softly and excluding a classmate.',
        pitch: 1.72,
        rateOffset: 0.06,
        text: '“Hihihi, iya tuh! Kita bertiga aja yang makan bareng, gak usah ajak anak baru itu!”',
        ttsText: '<laugh> Iya tuh! Kita bertiga aja yang makan bareng, gak usah ajak anak baru itu!',
      },
      {
        speaker: 'Rudi',
        roleTag: 'Pengejek',
        voice: 'Puck',
        style: '8-year-old Indonesian boy, cheeky and dismissive child tone.',
        pitch: 1.58,
        rateOffset: 0.02,
        text: '“Penuh tau! Cari tempat lain aja sana, jangan dekat-dekat kita!”',
        ttsText: 'Penuh tau! Cari tempat lain aja sana, jangan dekat-dekat kita!',
      },
      {
        speaker: 'Aku',
        roleTag: 'Korban',
        voice: 'Kore',
        style: '8-year-old Indonesian child, soft, trembling, hurt and sad voice almost crying.',
        pitch: 1.52,
        rateOffset: -0.08,
        text: '“Kok... kok tasnya ditaruh di bangku semua? Aku kan cuma pengen makan bekal bareng kalian...”',
        ttsText: '<sigh> Kok... kok tasnya ditaruh di bangku semua? Aku kan cuma pengen makan bekal bareng kalian...',
      },
      {
        speaker: 'Aku',
        roleTag: 'Korban',
        voice: 'Kore',
        style: '8-year-old Indonesian child, quiet vulnerable inner voice, sad and lonely.',
        pitch: 1.48,
        rateOffset: -0.1,
        text: '“Memangnya aku salah apa ya sampai gak diajak main? Dadaku sesak banget...”',
        ttsText: '<breath> Memangnya aku salah apa ya sampai gak diajak main? Dadaku sesak banget...',
      },
    ],
  },
  {
    id: 'AUD-02',
    number: 2,
    role: 'Korban',
    isFree: false,
    title: 'Ditertawakan Saat Maju ke Depan Kelas',
    subtitle: 'Suara ejekan teman dari bangku belakang saat salah membaca.',
    silaConnection:
      'Sikap beradab berarti menghargai proses belajar teman, bukan menertawakan kesalahannya.',
    lines: [
      {
        speaker: 'Aku',
        roleTag: 'Korban',
        voice: 'Kore',
        style: '8-year-old Indonesian child, shy and nervous reading aloud with hesitation.',
        pitch: 1.54,
        rateOffset: -0.08,
        text: '“Pa-pada suatu hari... di sebuah desa... meng-em... meng-em-ba-ra...”',
        ttsText: '<breath> Pa-pada suatu hari... di sebuah desa... meng-em... meng-em-ba-ra...',
      },
      {
        speaker: 'Rudi',
        roleTag: 'Pengejek',
        voice: 'Puck',
        style: '9-year-old Indonesian schoolboy, laughing out loud and mocking from the back of the class.',
        pitch: 1.64,
        rateOffset: 0.08,
        text: '“Hahaha! Masa gitu aja gak bisa baca sih! Salah melulu, hihihi!”',
        ttsText: '<laugh> Masa gitu aja gak bisa baca sih! Salah melulu!',
      },
      {
        speaker: 'Sinta',
        roleTag: 'Pengejek',
        voice: 'Zephyr',
        style: '9-year-old Indonesian schoolgirl, teasing and imitating in a childish mocking way.',
        pitch: 1.7,
        rateOffset: 0.05,
        text: '“Iya tuh! Suaranya kecil banget kayak semut lagi bisik-bisik! Hahaha, ulangi coba!”',
        ttsText: 'Iya tuh! Suaranya kecil banget kayak semut lagi bisik-bisik! <laugh> Ulangi coba!',
      },
      {
        speaker: 'Aku',
        roleTag: 'Korban',
        voice: 'Kore',
        style: '8-year-old Indonesian child, embarrassed and hurt, voice shaking softly.',
        pitch: 1.5,
        rateOffset: -0.08,
        text: '“Aduh, mukaku panas banget... semua anak malah ketawain aku di depan kelas...”',
        ttsText: '<sigh> Aduh, mukaku panas banget... semua anak malah ketawain aku di depan kelas...',
      },
      {
        speaker: 'Aku',
        roleTag: 'Korban',
        voice: 'Kore',
        style: '8-year-old Indonesian child, disappointed and sad.',
        pitch: 1.48,
        rateOffset: -0.1,
        text: '“Padahal semalam aku udah belajar sama ibu di rumah... kenapa kalian malah ngejek aku?”',
        ttsText: 'Padahal semalam aku udah belajar sama ibu di rumah... kenapa kalian malah ngejek aku?',
      },
    ],
  },
  {
    id: 'AUD-03',
    number: 3,
    role: 'Korban',
    isFree: false,
    title: 'Barang Sekolah Disembunyikan',
    subtitle: 'Tawa jahil teman saat kotak pensil hilang sebelum ulangan.',
    silaConnection:
      'Keadilan berarti tidak merugikan atau membuat teman merasa cemas dengan dalih bercanda.',
    lines: [
      {
        speaker: 'Aku',
        roleTag: 'Korban',
        voice: 'Kore',
        style: '8-year-old Indonesian child, anxious and panicked searching desk.',
        pitch: 1.56,
        rateOffset: 0.02,
        text: '“Lho?! Kotak pensil biruku ke mana ya? Tadi kan ada di laci meja... lima menit lagi ulangan!”',
        ttsText: '<gasp> Lho?! Kotak pensil biruku ke mana ya? Tadi kan ada di laci meja... lima menit lagi ulangan!',
      },
      {
        speaker: 'Rudi',
        roleTag: 'Pengejek',
        voice: 'Puck',
        style: '9-year-old Indonesian schoolboy, mischievous giggling child voice.',
        pitch: 1.65,
        rateOffset: 0.06,
        text: '“Hihihi... nyariin apa tuh? Kok mukanya bingung gitu? Cari aja sendiri di pojok!”',
        ttsText: '<laugh> Nyariin apa tuh? Kok mukanya bingung gitu? Cari aja sendiri di pojok!',
      },
      {
        speaker: 'Sinta',
        roleTag: 'Pengejek',
        voice: 'Zephyr',
        style: '9-year-old Indonesian schoolgirl, playful teasing taunt.',
        pitch: 1.72,
        rateOffset: 0.05,
        text: '“Bentar lagi Ibu Guru masuk lho! Hayo mana pensilnya, hihihi!”',
        ttsText: 'Bentar lagi Ibu Guru masuk lho! Hayo mana pensilnya! <laugh>',
      },
      {
        speaker: 'Aku',
        roleTag: 'Korban',
        voice: 'Kore',
        style: '8-year-old Indonesian child, distressed and pleading softly.',
        pitch: 1.52,
        rateOffset: -0.08,
        text: '“Tolong balikin dong... itu hadiah dari ayahku. Ini gak lucu tau, aku takut gak bisa ikut ulangan!”',
        ttsText: '<sigh> Tolong balikin dong... itu hadiah dari ayahku. Ini gak lucu tau, aku takut gak bisa ikut ulangan!',
      },
    ],
  },
  {
    id: 'AUD-04',
    number: 4,
    role: 'Saksi',
    isFree: false,
    title: 'Kalau Aku Jadi Teman di Dekatnya',
    subtitle: 'Suara keberanian teman sekelas untuk menghentikan ejekan dan menemani melapor.',
    silaConnection:
      'Menjadi saksi penolong adalah wujud nyata keberanian membela kemanusiaan yang adil dan beradab.',
    lines: [
      {
        speaker: 'Rudi',
        roleTag: 'Pengejek',
        voice: 'Puck',
        style: '9-year-old Indonesian schoolboy, dismissive childish voice.',
        pitch: 1.62,
        rateOffset: 0.03,
        text: '“Udah biarin aja dia sendirian di pojok sana, gak usah ditemenin!”',
        ttsText: 'Udah biarin aja dia sendirian di pojok sana, gak usah ditemenin!',
      },
      {
        speaker: 'Aku (Saksi)',
        roleTag: 'Saksi',
        voice: 'Zephyr',
        style: '9-year-old Indonesian elementary school child, firm, brave, yet friendly.',
        pitch: 1.5,
        rateOffset: 0,
        text: '“Eh, jangan gitu dong! Kalian gak boleh ngejek teman kayak gitu. Gak enak tau kalau kita yang digituin!”',
        ttsText: 'Eh, jangan gitu dong! Kalian gak boleh ngejek teman kayak gitu. Gak enak tau kalau kita yang digituin!',
      },
      {
        speaker: 'Aku (Saksi)',
        roleTag: 'Saksi',
        voice: 'Zephyr',
        style: '9-year-old Indonesian child, warm, gentle, caring comforting friend.',
        pitch: 1.52,
        rateOffset: -0.05,
        text: '“Hei, kamu jangan sedih ya... sini duduk di sebelahku aja. Kita makan bekal bareng yuk.”',
        ttsText: 'Hei, kamu jangan sedih ya... sini duduk di sebelahku aja. Kita makan bekal bareng yuk.',
      },
      {
        speaker: 'Aku (Saksi)',
        roleTag: 'Saksi',
        voice: 'Zephyr',
        style: '9-year-old Indonesian child, reassuring and supportive.',
        pitch: 1.48,
        rateOffset: -0.03,
        text: '“Kalau masih diganggu lagi, ayo aku temani cerita ke Ibu Guru. Ibu Guru pasti jagain kita kok!”',
        ttsText: 'Kalau masih diganggu lagi, ayo aku temani cerita ke Ibu Guru. Ibu Guru pasti jagain kita kok!',
      },
    ],
  },
];

export const BARCODE_CASES: BarcodeCase[] = [
  {
    id: 'QR-KASUS-01',
    category: 'Video Kasus Nyata',
    title: 'Video Kasus Nyata Perundungan di Sekolah — Amati Perasaan Korban & Sikap Saksi',
    sourceLabel: 'Video Kasus Nyata YouTube · Analisis Sila ke-2',
    youtubeId: 'B78xDR_FAWQ',
    youtubeUrl: 'https://youtu.be/B78xDR_FAWQ?si=MG-wDdpWPDz7fiZO',
    videoInstruction:
      'Tonton video kasus nyata ini sampai selesai bersama teman/guru, lalu jawab 2 pertanyaan di bawah berdasarkan pengamatanmu.',
    questions: [
      {
        prompt:
          'Setelah menonton video kasus di atas, dampak apa yang paling terasa pada anak yang menjadi korban perundungan?',
        options: [
          'Merasa sedih, tertekan, takut, dan kehilangan rasa aman di lingkungan sekolah',
          'Menjadi lebih senang bermain sendirian setiap hari',
          'Tidak merasakan apa-apa karena dianggap bercanda',
          'Langsung mendapat banyak teman baru',
        ],
        correctIndex: 0,
        explanation:
          'Dalam video nyata terlihat bahwa ejekan, pengucilan, dan perlakuan kasar melukai perasaan korban dan melanggar Sila ke-2 Pancasila.',
      },
      {
        prompt:
          'Jika kamu berada di dekat kejadian seperti dalam video tersebut, tindakan saksi penolong yang tepat adalah...',
        options: [
          'Tidak ikut mengejek atau merekam, segera menenangkan korban, dan melapor ke guru',
          'Ikut tertawa agar tidak menjadi sasaran berikutnya',
          'Menonton saja dari jauh sampai bel pulang berbunyi',
          'Menyuruh korban membalas gangguan tersebut sendirian',
        ],
        correctIndex: 0,
        explanation:
          'Saksi yang berani membela dan melapor kepada guru adalah kunci menghentikan perundungan di sekolah.',
      },
    ],
    discussionPrompt:
      'Diskusi Kelas: Bagian mana dari video tadi yang paling membuatmu merasa sedih, dan apa yang bisa kita lakukan agar kejadian itu tidak pernah terjadi di kelas kita?',
  },
  {
    id: 'QR-KASUS-02',
    category: 'Video Kasus Nyata',
    title: 'Video Kasus Nyata — Menghentikan Ejekan & Melindungi Teman yang Rentan',
    sourceLabel: 'Video Kasus Nyata YouTube · Refleksi Empati SD',
    youtubeId: 'B78xDR_FAWQ',
    youtubeUrl: 'https://youtu.be/B78xDR_FAWQ?si=MG-wDdpWPDz7fiZO',
    videoInstruction:
      'Amati ekspresi wajah dan ucapan dalam video, lalu hubungkan dengan nilai "Kemanusiaan yang Adil dan Beradab".',
    questions: [
      {
        prompt:
          'Mengapa perbuatan mengolok-olok atau memojokkan teman seperti dalam video bertentangan dengan Sila ke-2 Pancasila?',
        options: [
          'Karena merendahkan martabat manusia dan tidak memperlakukan teman secara adil dan beradab',
          'Karena membuat jam istirahat menjadi lebih pendek',
          'Karena dilarang membawa tas ke halaman sekolah',
          'Karena hanya berlaku saat upacara bendera',
        ],
        correctIndex: 0,
        explanation:
          'Sila ke-2 menjunjung tinggi martabat setiap anak tanpa terkecuali, termasuk teman yang pendiam atau penyandang disabilitas.',
      },
      {
        prompt:
          'Kalimat empati mana yang paling baik diucapkan kepada teman yang mengalami perlakuan seperti pada video?',
        options: [
          '"Kamu gak salah apa-apa, ayo aku temani duduk dan kita cerita ke Ibu Guru."',
          '"Kenapa sih kamu diam saja waktu diganggu?"',
          '"Sudah lupakan saja, nanti juga berhenti sendiri."',
          '"Makanya jangan dekat-dekat mereka."',
        ],
        correctIndex: 0,
        explanation:
          'Ucapan yang hangat dan kesediaan menemani memulihkan rasa aman korban perundungan.',
      },
    ],
    discussionPrompt:
      'Diskusi Kelas: Bagaimana cara kita memastikan tidak ada satu pun teman di kelas—termasuk teman difabel atau teman baru—yang merasa sendirian?',
  },
  {
    id: 'QR-KASUS-03',
    category: 'Kasus Sekolah',
    title: 'Video Kasus Sekolah — Ketika Korban Takut Melapor ke Guru',
    sourceLabel: 'Video Kasus Nyata & Studi Peran Saksi',
    youtubeId: 'B78xDR_FAWQ',
    youtubeUrl: 'https://youtu.be/B78xDR_FAWQ?si=MG-wDdpWPDz7fiZO',
    videoInstruction:
      'Simak video kasus nyata ini dan perhatikan mengapa korban sering takut melapor jika tidak ditemani teman.',
    questions: [
      {
        prompt:
          'Mengapa korban perundungan dalam kasus nyata sering memilih diam dan takut melapor kepada guru?',
        options: [
          'Karena takut dicap tukang adu atau takut diganggu lebih keras jika melapor sendirian',
          'Karena guru tidak pernah berada di ruang guru',
          'Karena korban tidak mengenal nama teman sekelasnya',
          'Karena melapor membutuhkan nilai ulangan tinggi',
        ],
        correctIndex: 0,
        explanation:
          'Rasa takut korban bisa hilang jika teman sekelas mau menemani dan meyakinkan bahwa guru akan menjaga rahasia serta melindungi.',
      },
      {
        prompt:
          'Apa perbedaan antara "melapor untuk menolong teman" dan "mengadu untuk menjatuhkan"?',
        options: [
          'Melapor bertujuan menyelamatkan dan menghentikan perbuatan menyakiti agar semua aman',
          'Melapor bertujuan agar teman mendapat hukuman berat di depan umum',
          'Keduanya sama saja dan harus dihindari',
          'Melapor hanya dilakukan jika barang rusak',
        ],
        correctIndex: 0,
        explanation:
          'Melapor kepada guru adalah tindakan berani dan beradab demi melindungi keselamatan dan ketenangan belajar.',
      },
    ],
    discussionPrompt:
      'Diskusi Kelas: Siapa saja guru atau orang dewasa di sekolah ini yang paling nyaman kamu ajak bercerita saat melihat perundungan?',
  },
  {
    id: 'QR-KASUS-04',
    category: 'Kasus Digital',
    title: 'Video & Refleksi Etika Digital — Jangan Rekam atau Sebar Video Ejekan',
    sourceLabel: 'Video Kasus Nyata & Etika Digital SD',
    youtubeId: 'B78xDR_FAWQ',
    youtubeUrl: 'https://youtu.be/B78xDR_FAWQ?si=MG-wDdpWPDz7fiZO',
    videoInstruction:
      'Tonton video kasus nyata ini lalu diskusikan bahaya merekam atau menyebarkan ejekan teman ke grup chat kelas.',
    questions: [
      {
        prompt:
          'Jika seseorang melihat kejadian perundungan lalu malah merekamnya dan menyebarkan ke grup chat, akibatnya adalah...',
        options: [
          'Luka hati korban bertambah berat dan meninggalkan jejak digital yang menyakitkan',
          'Masalah langsung selesai dengan sendirinya',
          'Korban merasa bangga karena videonya ditonton banyak orang',
          'Pelaku otomatis berhenti tanpa ditegur',
        ],
        correctIndex: 0,
        explanation:
          'Menyebarkan video atau foto yang mempermalukan teman termasuk perundungan digital (cyberbullying) yang melanggar Sila ke-2.',
      },
      {
        prompt:
          'Sikap warga digital yang beradab saat melihat konten ejekan teman di grup chat kelas adalah...',
        options: [
          'Mengingatkan dengan sopan agar dihapus, tidak ikut menyebar, dan melapor ke wali kelas',
          'Menyimpan video di galeri ponsel pribadi',
          'Memberi stiker tertawa supaya ikut ramai',
          'Mengirimkan ulang ke grup kelas lain',
        ],
        correctIndex: 0,
        explanation:
          'Menghentikan penyebaran konten negatif di ponsel adalah langkah nyata menjaga martabat teman di dunia nyata maupun digital.',
      },
    ],
    discussionPrompt:
      'Diskusi Kelas: Aturan baik apa yang perlu kita sepakati bersama sebelum memakai ponsel atau mengirim pesan di grup chat kelas?',
  },
];

export const INITIAL_SIMULATED_ATTEMPTS: StudentAttempt[] = [
  {
    id: 'SIM-001',
    studentName: 'Nadia Putri Pratiwi',
    className: 'Kelas 5A',
    absentNumber: '12',
    evalType: 'Pre-Test',
    packageId: 'lengkap-10',
    packageLabel: 'Lengkap: 10 Soal',
    score: 60,
    correctCount: 6,
    wrongCount: 4,
    totalQuestions: 10,
    starsEarned: 3,
    completedAt: '2026-12-10T08:30:00.000Z',
    answers: getQuestionsForPackage('lengkap-10').map((q, idx) => {
      const isCorrect = idx < 6;
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        selectedIndex: isCorrect ? q.correctIndex : (q.correctIndex + 1) % 4,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    }),
    reflection: {
      feeling: 'Tersentuh & Peduli',
      understanding: 'Cukup Paham',
      reportCourage: 'Butuh Ditemani Teman',
      secretNote: 'Kadang saya masih bingung membedakan bercanda dan mengejek di kelas.',
      submittedAt: '2026-12-10T08:42:00.000Z',
    },
  },
  {
    id: 'SIM-002',
    studentName: 'Bima Pratama',
    className: 'Kelas 5A',
    absentNumber: '04',
    evalType: 'Pre-Test',
    packageId: 'lengkap-10',
    packageLabel: 'Lengkap: 10 Soal',
    score: 50,
    correctCount: 5,
    wrongCount: 5,
    totalQuestions: 10,
    starsEarned: 2,
    completedAt: '2026-12-10T08:45:00.000Z',
    answers: getQuestionsForPackage('lengkap-10').map((q, idx) => {
      const isCorrect = idx % 2 === 0;
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        selectedIndex: isCorrect ? q.correctIndex : (q.correctIndex + 2) % 4,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    }),
    reflection: {
      feeling: 'Sedih / Terharu',
      understanding: 'Masih Belajar',
      reportCourage: 'Masih Takut',
      secretNote: 'Saya pernah melihat tas teman disembunyikan tapi takut bilang ke guru karena takut dijauhi.',
      submittedAt: '2026-12-10T08:55:00.000Z',
    },
  },
  {
    id: 'SIM-003',
    studentName: 'Nadia Putri Pratiwi',
    className: 'Kelas 5A',
    absentNumber: '12',
    evalType: 'Post-Test',
    packageId: 'lengkap-10',
    packageLabel: 'Lengkap: 10 Soal',
    score: 90,
    correctCount: 9,
    wrongCount: 1,
    totalQuestions: 10,
    starsEarned: 5,
    completedAt: '2026-12-15T09:15:00.000Z',
    answers: getQuestionsForPackage('lengkap-10').map((q, idx) => {
      const isCorrect = idx !== 8;
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        selectedIndex: isCorrect ? q.correctIndex : (q.correctIndex + 1) % 4,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    }),
    reflection: {
      feeling: 'Senang & Semangat',
      understanding: 'Sangat Paham',
      reportCourage: 'Berani Melapor',
      secretNote: 'Setelah main Grid Empathy Walk dan dengar audionya, aku mau jadi teman yang berani menolong!',
      submittedAt: '2026-12-15T09:26:00.000Z',
    },
  },
  {
    id: 'SIM-004',
    studentName: 'Alya Zahra Ramadhani',
    className: 'Kelas 4B',
    absentNumber: '02',
    evalType: 'Post-Test',
    packageId: 'anti-perundungan-6',
    packageLabel: 'Fokus Anti-Perundungan: 6 Soal',
    score: 100,
    correctCount: 6,
    wrongCount: 0,
    totalQuestions: 6,
    starsEarned: 5,
    completedAt: '2026-12-16T10:10:00.000Z',
    answers: getQuestionsForPackage('anti-perundungan-6').map((q) => ({
      questionId: q.id,
      prompt: q.prompt,
      options: q.options,
      selectedIndex: q.correctIndex,
      correctIndex: q.correctIndex,
      isCorrect: true,
      explanation: q.explanation,
    })),
    reflection: {
      feeling: 'Senang & Semangat',
      understanding: 'Sangat Paham',
      reportCourage: 'Berani Melapor',
      secretNote: 'Seru sekali melompat di matras sambil belajar Sila ke-2!',
      submittedAt: '2026-12-16T10:20:00.000Z',
    },
  },
];
