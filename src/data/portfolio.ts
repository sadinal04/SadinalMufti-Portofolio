import { Language } from "@/context/LanguageContext";

export const portfolioDataID = {
  profile: {
    name: "Sadinal Mufti",
    location: "Banda Aceh",
    phone: "+6285337342258",
    email: "muftisadinal@gmail.com",
    linkedin: "https://linkedin.com/in/sadinal-mufti",
    summary: "Fresh Graduate S1 Informatika dari Universitas Syiah Kuala dengan pengalaman praktis di bidang Data Analysis, Data Science, Machine Learning, Deep Learning, dan Artificial Intelligence. Berpengalaman dalam merancang solusi berbasis data secara end-to-end, termasuk pra-pemrosesan data, exploratory data analysis (EDA), visualisasi data, feature engineering, pemodelan prediktif, sistem rekomendasi, natural language processing, dan computer vision. Memiliki kemampuan yang terbukti dalam mengubah dataset kompleks menjadi insight yang dapat ditindaklanjuti melalui pengalaman magang, kompetisi tingkat nasional maupun internasional, dan proyek dunia nyata. Memiliki minat besar dalam memanfaatkan teknologi data dan AI untuk menyelesaikan tantangan bisnis dan operasional sambil terus belajar dan menerapkan teknologi-teknologi terbaru."
  },
  skills: [
    {
      category: "Bahasa Pemrograman",
      items: ["Python", "SQL", "Java", "C", "TypeScript"]
    },
    {
      category: "Analitik Data",
      items: ["Data Cleaning", "Data Wrangling", "Exploratory Data Analysis (EDA)", "Data Visualization", "Statistical Analysis", "Feature Engineering", "Business Intelligence"]
    },
    {
      category: "Machine Learning",
      items: ["Supervised Learning", "Unsupervised Learning", "Classification", "Regression", "Clustering", "Recommendation System", "Forecasting", "Model Evaluation", "Hyperparameter Tuning"]
    },
    {
      category: "Deep Learning",
      items: ["TensorFlow", "Keras", "Convolutional Neural Networks (CNN)", "Multi-Task Learning", "Long Short-Term Memory (LSTM)", "Gated Recurrent Unit (GRU)", "Simple Recurrent Neural Network (Simple RNN)", "Transfer Learning", "Computer Vision"]
    },
    {
      category: "Natural Language Processing",
      items: ["Text Preprocessing", "Sentiment Analysis", "Tokenization", "Stemming", "TF-IDF", "Word Embedding", "Text Classification"]
    },
    {
      category: "Pustaka & Framework",
      items: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "Matplotlib", "Seaborn", "OpenCV", "NLTK", "Sastrawi", "Hugging Face Transformers", "Streamlit", "FastAPI", "Flask"]
    },
    {
      category: "Basis Data",
      items: ["PostgreSQL", "MongoDB"]
    },
    {
      category: "Web & Deployment",
      items: ["Streamlit", "FastAPI", "Next.js", "Tailwind CSS", "Docker", "Git", "GitHub"]
    },
    {
      category: "Visualisasi Data",
      items: ["Matplotlib", "Seaborn", "Streamlit Dashboard"]
    },
    {
      category: "Soft Skills",
      items: ["Analytical Thinking", "Attention to Detail", "Communication", "Problem Solving", "Team Collaboration", "Time Management", "Adaptability"]
    },
    {
      category: "Bahasa",
      items: ["Indonesian (Native)", "English (Intermediate)"]
    }
  ],
  experience: [
    {
      company: "PT PLN (Persero)",
      role: "Data Scientist, Intern",
      location: "Banda Aceh",
      period: "Agustus - September 2025",
      description: "Memproses dan menganalisis data historis terkait gangguan layanan IP-VPN dari tahun 2023 hingga 2025. Mengembangkan model prediktif untuk memperkirakan durasi penyelesaian gangguan guna mendukung alokasi sumber daya. Membangun pipeline pelatihan ulang otomatis serta dasbor interaktif.",
      link: "/work/plnalyze"
    }
  ],
  education: [
    {
      institution: "Universitas Syiah Kuala, Banda Aceh",
      degree: "S1 Informatika. Sarjana Komputer (S.Kom)",
      period: "Agustus 2022 - Februari 2026",
      gpa: "3.70 / 4.00",
      thesis: {
        id: "Pengebangan Model Deep Learning Multi-Task Berbasis CNN dengan Self-Attention pada Identifikasi Tnaman dan Penyakit Daun.",
        en: "Development of a Lightweight Multi-Task CNN with Self-Attention for Plant and Leaf Disease Identification.",
        link: "/work/multitask-plant-disease"
      },
      organizations: {
        name: "Himpunan Mahasiswa Informatika Universitas Syiah Kuala",
        type: "Musiman · 2 tahun",
        location: "Banda Aceh, Aceh, Indonesia · Hybrid",
        roles: [
          {
            title: "Kepala Divisi Branding | Departemen Komunikasi, Informasi, dan Kreativitas",
            period: "Februari 2025 - Februari 2026 · 1 tahun",
            description: "Memimpin inisiatif branding strategis dan mengawasi pembuatan konten untuk mempertahankan identitas merek organisasi. Berkolaborasi erat dengan tim media sosial dan desain untuk meningkatkan keterlibatan audiens, menjalankan kampanye, dan memperkuat kehadiran digital kami.",
            skills: "Account Management, Advertising, dan 2 keahlian lainnya"
          },
          {
            title: "Staf Departemen Komunikasi, Informasi, dan Kreativitas | Divisi Media Sosial",
            period: "Februari 2024 - Januari 2025 · 1 tahun",
            description: "Mengelola dan meningkatkan kehadiran digital organisasi dengan mengembangkan strategi konten dan merancang visual yang menarik. Menganalisis kinerja media sosial untuk mengoptimalkan keterlibatan dan berkolaborasi dengan divisi lintas fungsi untuk mempromosikan acara secara efektif."
          }
        ]
      }
    }
  ],
  coding_camp: [
    {
      institution: "DBS Foundation & Dicoding Indonesia",
      program: "Coding Camp 2025 - Machine Learning Path",
      period: "16 Februari - 30 Juni 2025",
      description: "19 Minggu • 900+ Jam • 18 Sesi • 1 AI Product Capstone\nFokus Pembelajaran: Python, Data Analysis, Machine Learning, Deep Learning, Computer Vision, NLP, Generative AI.",
      link: "/training/coding-camp-2025-ml"
    }
  ],

  certifications: [
    {
      name: "Data Classification and Summarization Using IBM Granite",
      issuer: "IBM",
      date: "Agustus 2025",
      expiry: "-",
      credentialId: "a2f91c65-859f-41d8-bad6-3148bdd5a0b4",
      skills: "AI Prompting, Analytical Skills",
      link: "https://www.credly.com/badges/a2f91c65-859f-41d8-bad6-3148bdd5a0b4/linked_in_profile"
    },
    {
      name: "Machine Learning Terapan",
      issuer: "Dicoding Indonesia",
      date: "Juni 2025",
      expiry: "Juni 2028",
      credentialId: "MEPJQ82JLX3V",
      skills: "Machine Learning, Deep Learning",
      link: "https://www.dicoding.com/certificates/MEPJQ82JLX3V"
    },
    {
      name: "Belajar Fundamental Pemrosesan Data",
      issuer: "Dicoding Indonesia",
      date: "Mei 2025",
      expiry: "Mei 2028",
      credentialId: "NVP752E8OXR0",
      skills: "Data Analysis, Data Preparation",
      link: "https://www.dicoding.com/certificates/NVP752E8OXR0"
    },
    {
      name: "Belajar Pengembangan Machine Learning",
      issuer: "Dicoding Indonesia",
      date: "Mei 2025",
      expiry: "Mei 2028",
      credentialId: "4EXGVLE8GXRL",
      skills: "Machine Learning, Deep Learning",
      link: "https://www.dicoding.com/certificates/4EXGVLE8GXRL"
    },
    {
      name: "Financial Literacy 101",
      issuer: "Dicoding Indonesia",
      date: "April 2025",
      expiry: "April 2028",
      credentialId: "QLZ93Y1KEZ5D",
      skills: "Financial Literacy",
      link: "https://www.dicoding.com/certificates/QLZ93Y1KEZ5D"
    },
    {
      name: "Belajar Machine Learning untuk Pemula",
      issuer: "Dicoding Indonesia",
      date: "April 2025",
      expiry: "April 2028",
      credentialId: "JMZVEJJ5NPN9",
      skills: "Machine Learning",
      link: "https://www.dicoding.com/certificates/JMZVEJJ5NPN9"
    },
    {
      name: "Belajar Analisis Data dengan Python",
      issuer: "Dicoding Indonesia",
      date: "Maret 2025",
      expiry: "Maret 2028",
      credentialId: "QLZ93NJD9Z5D",
      skills: "Python, Data Analysis",
      link: "https://www.dicoding.com/certificates/QLZ93NJD9Z5D"
    },
    {
      name: "Memulai Pemrograman dengan Python",
      issuer: "Dicoding Indonesia",
      date: "Maret 2025",
      expiry: "Maret 2028",
      credentialId: "QLZ9390E7Z5D",
      skills: "Python",
      link: "https://www.dicoding.com/certificates/QLZ9390E7Z5D"
    },
    {
      name: "Belajar Dasar Structured Query Language (SQL)",
      issuer: "Dicoding Indonesia",
      date: "Februari 2025",
      expiry: "Februari 2028",
      credentialId: "EYX4GKQLRZDL",
      skills: "SQL",
      link: "https://www.dicoding.com/certificates/EYX4GKQLRZDL"
    },
    {
      name: "Belajar Dasar Visualisasi Data",
      issuer: "Dicoding Indonesia",
      date: "Februari 2025",
      expiry: "Februari 2028",
      credentialId: "6RPNRR8W4X2M",
      skills: "Data Visualization, Spreadsheets",
      link: "https://www.dicoding.com/certificates/6RPNRR8W4X2M"
    },
    {
      name: "Belajar Dasar AI",
      issuer: "Dicoding Indonesia",
      date: "Februari 2025",
      expiry: "Februari 2028",
      credentialId: "6RPNRY4R4X2M",
      skills: "Artificial Intelligence (AI)",
      link: "https://www.dicoding.com/certificates/6RPNRY4R4X2M"
    },
    {
      name: "Belajar Dasar Git dengan GitHub",
      issuer: "Dicoding Indonesia",
      date: "Februari 2025",
      expiry: "Februari 2028",
      credentialId: "6RPNRV26RX2M",
      skills: "Git, GitHub",
      link: "https://www.dicoding.com/certificates/6RPNRV26RX2M"
    },
    {
      name: "Pengenalan ke Logika Pemrograman (Programming Logic 101)",
      issuer: "Dicoding Indonesia",
      date: "Februari 2025",
      expiry: "Februari 2028",
      credentialId: "KEXL7LO7WXG2",
      skills: "Programming Logic",
      link: "https://www.dicoding.com/certificates/KEXL7LO7WXG2"
    },
    {
      name: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software",
      issuer: "Dicoding Indonesia",
      date: "Februari 2025",
      expiry: "Februari 2028",
      credentialId: "MRZMNL3LKPYQ",
      skills: "Software Development",
      link: "https://www.dicoding.com/certificates/MRZMNL3LKPYQ"
    },
    {
      name: "Huawei Talent HCIA-Datacom V1.0",
      issuer: "Huawei",
      date: "Mei 2024",
      expiry: "-",
      credentialId: "EBG20240528000109",
      skills: "Network Engineering",
      link: "/Certificate/1739944573295.jpeg"
    }
  ],
  awards: [
    {
      id: "logika-ui",
      title: "Juara 1",
      event: "LOGIKA UI National Data Science Competition",
      description: "Merancang pipeline Hybrid YOLO-CNN untuk tugas klasifikasi hierarkis yang berhasil mengalahkan lebih dari 260 tim.",
      fullDesc: "“Pencapaian Terakhir di Masa Sarjana.” Begitulah saya menggambarkan momen ini, karena Kompetisi Data Science LOGIKA UI 2025, yang diadakan pada 22–23 November 2025, dan diselenggarakan oleh HMD Matematika, Universitas Indonesia menjadi tantangan terakhir yang saya jalani sebelum menyelesaikan perjalanan saya sebagai mahasiswa sarjana. Proses panjang yang penuh dengan persiapan, kolaborasi, dan kegigihan akhirnya mengantarkan kami pada hasil yang tak terlupakan.\n\nTim kami melewati babak penyisihan nasional bersama hampir 90 tim dari berbagai universitas di Indonesia. Kami terpilih sebagai finalis dan menempuh perjalanan dari Aceh ke Depok untuk berkompetisi di Universitas Indonesia.\n\nPada babak final, kami berhadapan dengan 9 tim dari universitas ternama di Indonesia, dan saya bangga mengatakan bahwa kami berhasil meraih juara 1.\n\nBersama dengan Muhammad Habil Aswad dan Muhammad Bintang Indra Hidayat, kami mengembangkan pendekatan Klasifikasi Hierarkis menggunakan model Hybrid YOLO-CNN untuk mengklasifikasikan Arsitektur Tradisional dan Lanskap Budaya Indonesia. Metode ini membantu mengurangi bias antarkelas dan meminimalkan noise latar belakang, mencapai metrik performa mendekati 96%.\n\nTerima kasih banyak kepada mentor kami, Ibu Fathia S., atas bimbingan dan masukannya yang berharga sepanjang proyek ini.\n\nRasanya sangat bermakna menutup perjalanan kompetisi sarjana saya dengan pengalaman seperti ini — perjalanan panjang, proses belajar yang luar biasa, dan hasil yang membanggakan.",
      coverImage: "/Achievements/LogikaUI/LogikaUI_1.jpeg",
      images: [
        "/Achievements/LogikaUI/LogikaUI_1.jpeg",
        "/Achievements/LogikaUI/LogikaUI_2.jpeg",
        "/Achievements/LogikaUI/LogikaUI_3.jpeg",
        "/Achievements/LogikaUI/LogikaUI_4.jpeg",
        "/Achievements/LogikaUI/LogikaUI_5.jpeg",
        "/Achievements/LogikaUI/LogikaUI_6.jpeg"
      ],
      color: "#E2E8F0"
    },
    {
      id: "fit-uksw",
      title: "Juara 2",
      event: "FIT International Data Science Competition",
      description: "Mengembangkan model Deep Learning yang sangat ringan untuk klasifikasi cuaca dalam kompetisi live coding berdurasi 12 jam.",
      fullDesc: "Meraih Juara Kedua di FIT International Data Science Competition 2025! Saya sangat senang berbagi bahwa tim kami, IIANO dari Universitas Syiah Kuala, meraih juara 2 pada FIT International Data Science Competition 2025, yang diselenggarakan oleh Universitas Kristen Satya Wacana (UKSW), Salatiga, Jawa Tengah.\n\nPerjalanan kami dimulai dari babak penyisihan, di mana kami berhasil meraih posisi pertama dan mendapatkan tiket ke final. Tahap akhir menantang kami dengan sesi live coding 12 jam yang intens diikuti dengan presentasi di depan juri — pengalaman tak terlupakan yang benar-benar menguji kemampuan teknis dan kerja sama tim kami.\n\nPencapaian ini tidak akan mungkin terjadi tanpa dedikasi, ketangguhan, dan kolaborasi yang kami bangun sebagai tim. Saya sangat berterima kasih kepada rekan setim saya, Muhammad Habil Aswad, pihak penyelenggara, dan semua orang yang mendukung kami sepanjang perjalanan ini.\n\nBagi saya, tonggak pencapaian ini bukan hanya tentang hasilnya, tetapi juga tentang pelajaran yang didapat — mendorong batas kemampuan, beradaptasi di bawah tekanan, dan meyakini kekuatan kerja sama tim.\n\nIni hanyalah permulaan, dan saya menantikan apa yang ada di depan.",
      coverImage: "/Achievements/FIT/FIT_1.jpeg",
      images: [
        "/Achievements/FIT/FIT_1.jpeg",
        "/Achievements/FIT/FIT_3.jpeg",
        "/Achievements/FIT/FIT_4.jpeg"
      ],
      color: "#FDE68A"
    },
    {
      id: "alibaba-hackathon",
      title: "Finalis",
      event: "AI x Creativity Hackathon (Alibaba Cloud)",
      description: "Mengembangkan platform konten berbasis GenAI yang memanfaatkan model Qwen dan Wan, serta berhasil menyisihkan lebih dari 140 tim.",
      fullDesc: "Berpartisipasi dalam Alibaba Cloud AI x Creativity National Hackathon adalah perjalanan luar biasa yang mendorong batas kreativitas teknis kami. Selama babak penyisihan, tim kami berhasil mengembangkan Wantutri, sebuah platform web inovatif yang didukung oleh model Generative AI termutakhir.\n\nPlatform ini memanfaatkan Large Language Model (Qwen) dari Alibaba untuk menghasilkan skrip, AI Image Generation untuk visual, dan Wan Video Generation untuk menyusun video promosi secara otomatis berdasarkan masukan pengguna. Kami merancang solusi ini khusus untuk membantu UMKM dan pembuat konten digital mempercepat proses produksi konten mereka secara signifikan.\n\nBerkat kerja keras dan inovasi yang kami tuangkan ke dalam Wantutri, kami dengan bangga mengamankan tempat sebagai Finalis Nasional. Pada babak final, kami memiliki kesempatan luar biasa untuk mempresentasikan proyek kami secara daring. Meskipun kami tidak membawa pulang hadiah utama, terpilih sebagai salah satu dari 10 tim teratas secara nasional untuk memamerkan karya kami merupakan kehormatan besar dan pengalaman belajar yang fenomenal.",
      coverImage: "/Achievements/Finalis_Alibaba/Alibaba_1.png",
      images: [
        "/Achievements/Finalis_Alibaba/Alibaba_1.png"
      ],
      color: "#FECACA"
    },
    {
      id: "student-mobility",
      title: "Awardee",
      event: "Student Mobility Program Malaysia",
      description: "Terpilih sebagai salah satu perwakilan mahasiswa untuk program studi banding di Universitas Malaya, UKM, dan UTM.",
      fullDesc: "Saya mendapat kehormatan luar biasa untuk mewakili Universitas Syiah Kuala (USK) dalam Program Mobilitas Mahasiswa selama 2 minggu, mengunjungi tiga universitas papan atas Malaysia: Universiti Malaya (UM), Universiti Teknologi Malaysia (UTM), dan Universiti Kebangsaan Malaysia (UKM).\n\nPerjalanan dimulai dengan pengalaman mendalam selama 5 hari di Fakultas Seni dan Ilmu Sosial Universiti Malaya, di mana kami mengeksplorasi topik seputar geografi dan pertanian.\n\nSelanjutnya, kami melakukan perjalanan ke Universiti Teknologi Malaysia. Selama kunjungan intensif satu hari di Fakultas Kecerdasan Buatan (AI), kami memperoleh wawasan berharga tentang kemajuan terbaru dalam teknologi dan AI.\n\nKami mengakhiri tur akademik dengan kunjungan 2 hari ke Universiti Kebangsaan Malaysia. Dipandu oleh Fakultas Sains dan Teknologi, kami mengalihkan fokus ke dunia alam, mendalami diskusi dan sesi pembelajaran tentang biologi.\n\nProgram ini merupakan pengalaman membuka mata yang memperluas cakrawala akademik saya, memperluas jaringan internasional saya, dan memberikan pengetahuan lintas disiplin yang akan saya bawa ke depannya dalam upaya saya di masa depan.",
      coverImage: "/Achievements/StudentMobility/UTM_2.jpeg",
      images: [
        "/Achievements/StudentMobility/Malaysia_1.jpeg",
        "/Achievements/StudentMobility/UM_1.jpeg",
        "/Achievements/StudentMobility/UKM_1.jpeg",
        "/Achievements/StudentMobility/UTM_1.jpeg",
        "/Achievements/StudentMobility/UTM_2.jpeg"
      ],
      color: "#BFDBFE"
    }
  ],
  courses: [
    {
      id: "coding-camp-2025-ml",
      program: "Coding Camp 2025 – Machine Learning Path",
      provider: "Dicoding Indonesia",
      period: "16 Februari - 30 Juni 2025",
      duration: "19 Minggu",
      learningHours: "900+ Jam",
      certificatesCount: "13+",
      mentoringSessions: "18 Sesi",
      capstone: "1 AI Product",
      learningAreas: "Python • Data Analysis • ML • Deep Learning • Computer Vision • NLP • Generative AI",
      role: "Machine Learning Trainee",
      mode: "Pembelajaran Online",
      description: "Mengikuti program intensif Machine Learning yang dirancang untuk mempersiapkan peserta menjadi Machine Learning Engineer melalui kombinasi pembelajaran mandiri, instructor-led training, mentoring industri, serta pengembangan capstone project berbasis tim.",
      certificateLink: "/Certificate/[Coding Camp 2025] Certificate - MC322D5Y2296.pdf",
    }
  ],
  projects: [
          {
            id: "tenda-lambaroe",
            title: "Tenda Lambaroe – Website Company Profile & Katalog Produk",
            category: "Web Development",
            year: "2026",
            domain: "Company Profile, E-Commerce Catalog",
            shortDesc: "Website company profile modern untuk menampilkan katalog produk tenda, terpal, dan jaring pengaman lengkap dengan informasi layanan, konsultasi, dan kontak pelanggan.",
            tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS", "JavaScript", "Vercel"],
            fullDesc: "Mengembangkan website company profile untuk Tenda Lambaroe sebagai media digital dalam memperkenalkan produk dan layanan kepada pelanggan. Website dirancang dengan tampilan modern, responsif, dan berorientasi pada pengalaman pengguna sehingga memudahkan calon pelanggan menemukan informasi mengenai berbagai jenis tenda, terpal, dan jaring pengaman. Aplikasi menyediakan katalog produk yang terstruktur, informasi layanan, serta fitur call-to-action untuk konsultasi dan pemesanan. Website dioptimalkan agar memiliki performa tinggi, mudah diakses di berbagai perangkat, serta mendukung visibilitas bisnis secara online.",
            keyInsights: [
              { title: "1. Landing Page Modern", desc: "Menghadirkan landing page modern dan responsif untuk menarik perhatian pengunjung." },
              { title: "2. Katalog Produk Terstruktur", desc: "Menampilkan katalog produk tenda, terpal, dan jaring pengaman secara rapi dan mudah dinavigasi." },
              { title: "3. Halaman Detail Produk", desc: "Menyediakan halaman spesifik untuk setiap produk beserta informasi spesifikasi lengkap." },
              { title: "4. Integrasi Kontak & Konsultasi", desc: "Menyertakan fitur call-to-action yang terhubung langsung ke layanan konsultasi pelanggan." }
            ],
            outcome: [
              "Menghasilkan website company profile yang profesional untuk meningkatkan visibilitas online Tenda Lambaroe.",
              "Memudahkan pelanggan dalam mencari informasi produk dan melakukan konsultasi pemesanan.",
              "Memastikan website dapat diakses dengan cepat dan nyaman di semua jenis perangkat (mobile, tablet, desktop)."
            ],
            linkWeb: "https://tendalambaroe.com/",
            linkGithub: "https://github.com/sadinal04/TendaLambaroe",
            image: "/projects/tenda-lambaroe.png"
          },
          {
            id: "ar-konsep-elektronika",
            title: "Perancangan Media Pembelajaran Augmented Reality (AR) pada Materi Konsep Elektronika",
            category: "Web Development",
            year: "2026",
            domain: "Education Technology (EdTech), Augmented Reality",
            shortDesc: "Media pembelajaran berbasis web yang memanfaatkan Augmented Reality (AR) dan model 3D interaktif untuk membantu pengguna mempelajari komponen elektronika dasar secara lebih visual dan menarik.",
            tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "React Three Fiber", "AR.js", "Sketchfab", "HTML", "CSS", "JavaScript", "Vercel"],
            fullDesc: "Perancangan dan pengembangan media pembelajaran berbasis web yang mengintegrasikan teknologi Augmented Reality (AR) dengan model 3D interaktif untuk mempelajari konsep elektronika dasar. Pengguna dapat mengeksplorasi enam komponen elektronika, yaitu resistor, kapasitor, induktor, dioda, transistor, dan integrated circuit (IC), melalui visualisasi tiga dimensi yang dilengkapi hotspot informatif pada setiap bagian komponen. Setiap model menyediakan penjelasan mengenai fungsi, karakteristik, serta cara kerja komponen sehingga proses pembelajaran menjadi lebih interaktif dibandingkan metode konvensional. Aplikasi dirancang dengan antarmuka yang responsif sehingga dapat diakses langsung melalui browser tanpa memerlukan instalasi aplikasi tambahan.",
            keyInsights: [
              { title: "1. Visualisasi 3D Komponen Elektronika", desc: "Menghadirkan model 3D interaktif untuk 6 komponen elektronika dasar yang memberikan pengalaman belajar visual dan detail." },
              { title: "2. Integrasi Augmented Reality (AR)", desc: "Menerapkan teknologi AR berbasis web untuk memberikan pengalaman belajar yang lebih imersif dan interaktif tanpa perlu instalasi aplikasi tambahan." },
              { title: "3. Hotspot Informatif", desc: "Menyediakan total 18 hotspot edukatif pada setiap bagian komponen untuk penjelasan fungsi, karakteristik, dan cara kerja." },
              { title: "4. Desain Antarmuka Responsif", desc: "Membangun antarmuka pengguna yang responsif menggunakan Next.js dan Tailwind CSS yang dapat diakses dengan optimal melalui berbagai perangkat." }
            ],
            outcome: [
              "Berhasil mengembangkan media pembelajaran inovatif berbasis AR dan 3D untuk meningkatkan pemahaman pada konsep elektronika dasar.",
              "Meningkatkan interaktivitas belajar dengan fitur hotspot informasi pada masing-masing komponen elektronika.",
              "Memastikan aksesibilitas yang mudah bagi pengguna dengan pendekatan berbasis web tanpa keharusan mengunduh aplikasi terpisah."
            ],
            linkWeb: "https://konsep-elektronika.vercel.app/",
            image: "/projects/ar-konsep-elektronika.png"
          },
      {
                  id: "multitask-plant-disease",
                  title: "Multi-Task CNN with Self-Attention for Plant & Leaf Disease Classification",
                  category: "Data & AI Solution",
                  year: "2026",
                  domain: "Computer Vision, Deep Learning, Mobile AI",
                  shortDesc: "Model Multi-Task CNN ringan untuk klasifikasi jenis tanaman dan penyakit daun secara bersamaan.",
                  tags: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "OpenCV", "Scikit-learn", "Matplotlib", "Seaborn", "CNN", "Multi-Task Learning", "Self-Attention (SE Block)", "Grad-CAM", "TensorFlow Lite", "Image Processing", "Computer Vision", "Deep Learning", "Data Augmentation", "Model Evaluation"],
                  fullDesc: "Mengembangkan model Multi-Task Deep Learning berbasis Convolutional Neural Network (CNN) dengan Self-Attention (Squeeze-and-Excitation Block) untuk mengidentifikasi jenis tanaman dan penyakit daun secara simultan dalam satu proses inferensi. Model dilengkapi dengan species-aware disease masking untuk memastikan prediksi penyakit sesuai dengan jenis tanaman, serta Grad-CAM untuk meningkatkan interpretabilitas hasil prediksi. Model kemudian dioptimalkan dan diekspor ke TensorFlow Lite agar dapat diimplementasikan pada perangkat mobile.",
                  keyInsights: [
                    { title: "1. Arsitektur Multi-Task CNN", desc: "Mengembangkan arsitektur Multi-Task CNN yang mampu memprediksi 5 jenis tanaman dan 14 kelas penyakit secara bersamaan." },
                    { title: "2. Integrasi Self-Attention", desc: "Mengintegrasikan Self-Attention (SE Block) untuk meningkatkan kemampuan model dalam mengekstraksi fitur penting pada citra daun." },
                    { title: "3. Species-Aware Masking", desc: "Menerapkan species-aware disease masking sehingga hanya penyakit yang relevan dengan tanaman tertentu yang dapat diprediksi." },
                    { title: "4. Performa Akurasi Tinggi", desc: "Menghasilkan akurasi 98.31% untuk identifikasi kombinasi tanaman–penyakit, dengan akurasi 99.53% pada klasifikasi tanaman dan 98.72% pada klasifikasi penyakit." },
                    { title: "5. Optimasi Model Edge", desc: "Menghasilkan model ringan yang diekspor ke TensorFlow Lite dengan waktu inferensi sekitar 58 ms per gambar sehingga siap untuk deployment pada aplikasi mobile." }
                  ],
                  outcome: [
                    "Berhasil membangun model Multi-Task CNN dengan Self-Attention untuk identifikasi tanaman dan penyakit daun secara simultan.",
                    "Mencapai 98.31% akurasi pada klasifikasi kombinasi tanaman–penyakit, 99.53% pada klasifikasi tanaman, dan 98.72% pada klasifikasi penyakit.",
                    "Mengintegrasikan Grad-CAM untuk visualisasi area penting yang digunakan model dalam proses prediksi.",
                    "Mengekspor model ke format TensorFlow Lite sehingga siap diimplementasikan pada perangkat Android atau edge devices."
                  ],
                  linkGithub: "https://github.com/sadinal04/PlantDiseaseClassification-Multitask-SelfAttention",
                  image: "/projects/multitask-plant-disease.jpeg"
                },
          {
                  id: "cobabantu",
                  title: "COBABANTU – Smart Digital & AI Solutions",
                  category: "Web Development",
                  year: "2026",
                  domain: "Company Profile, Digital Services",
                  shortDesc: "Website company profile modern untuk penyedia layanan Web Development, AI, Dashboard, dan Data Analytics.",
                  tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
                  fullDesc: "Merancang dan mengembangkan website company profile responsif untuk COBABANTU yang menampilkan layanan, portfolio, teknologi, dan informasi perusahaan secara profesional. Website dioptimalkan untuk performa, SEO, dan pengalaman pengguna dengan desain modern sebagai media branding dan pemasaran digital.",
                  linkWeb: "https://cobabantu.com",
                  image: "/projects/cobabantu.png"
                },
          {
                  id: "wantutri-ai",
                  title: "Wantutri AI – AI Content Generation Platform",
                  category: ["Data & AI Solution", "Web Development"],
                  year: "2026",
                  domain: "Generative AI, Content Automation",
                  shortDesc: "Platform Generative AI untuk menghasilkan konten promosi secara otomatis bagi UMKM.",
                  tags: ["Python", "FastAPI", "Next.js", "React", "TypeScript", "Tailwind CSS", "Qwen", "Wan", "Generative AI", "REST API"],
                  fullDesc: "Mengembangkan platform berbasis Generative AI dalam kompetisi Alibaba Cloud AI x Creativity Hackathon. Platform memanfaatkan Large Language Model (Qwen) untuk menghasilkan naskah, AI Image Generation untuk membuat visual, serta Wan Video Generation untuk menghasilkan video promosi secara otomatis dari input pengguna. Solusi ini dirancang untuk membantu UMKM dan content creator mempercepat proses produksi konten digital. Proyek ini berhasil menjadi Finalist pada Alibaba Cloud AI x Creativity National Hackathon.",
                  linkGithub: "https://github.com/MuhammadBintang27/WanTuTriActIon",
                  linkWeb: "https://wantutriai.xyz/",
                  image: "/projects/wantutri-ai.png"
                },
          {
                  id: "movie-recommendation-system",
                  title: "Movie Recommendation System using Content-Based & Collaborative Filtering",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Machine Learning, Recommendation System",
                  shortDesc: "Mengembangkan sistem rekomendasi film menggunakan pendekatan Content-Based Filtering dan Collaborative Filtering untuk menghasilkan rekomendasi yang relevan berdasarkan karakteristik film serta preferensi pengguna.",
                  tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "Matplotlib", "Seaborn", "TF-IDF Vectorizer", "Cosine Similarity", "Content-Based Filtering", "Collaborative Filtering", "NCF", "Embedding Layer", "Recommendation System", "Machine Learning", "Feature Engineering"],
                  fullDesc: "Mengembangkan sistem rekomendasi film berbasis Machine Learning dengan menggabungkan dua pendekatan, yaitu Content-Based Filtering menggunakan TF-IDF dan Cosine Similarity serta Collaborative Filtering menggunakan Neural Collaborative Filtering (NCF). Proyek mencakup preprocessing data, feature engineering, pembangunan model, hingga evaluasi performa rekomendasi.",
                  keyInsights: [
                    { title: "1. Dua Pendekatan Recommendation System", desc: "Membangun dua pendekatan recommendation system: Content-Based Filtering dan Collaborative Filtering." },
                    { title: "2. Content-Based Filtering Presisi Tinggi", desc: "Content-Based Filtering menghasilkan Precision@20 sebesar 1.00 berdasarkan evaluasi relevansi rekomendasi." },
                    { title: "3. Collaborative Filtering Berbasis Deep Learning", desc: "Collaborative Filtering menggunakan Neural Collaborative Filtering (TensorFlow/Keras) untuk mempelajari preferensi pengguna melalui embedding." },
                    { title: "4. Performa NCF Akurat", desc: "Model Collaborative Filtering menghasilkan RMSE sekitar 0.18, menunjukkan kemampuan prediksi rating yang akurat." }
                  ],
                  outcome: [
                    "Menghasilkan sistem rekomendasi film berbasis kemiripan konten dan preferensi pengguna.",
                    "Membangun model rekomendasi menggunakan TF-IDF, Cosine Similarity, dan Neural Collaborative Filtering.",
                    "Menghasilkan model dengan Precision@20 = 1.00 dan RMSE sekitar 0.18.",
                    "Menyediakan pipeline end-to-end Recommendation System mulai dari preprocessing hingga evaluasi model."
                  ],
                  linkGithub: "https://github.com/sadinal04/Sistem-Rekomendasi",
                  linkNotebook: "https://github.com/sadinal04/Sistem-Rekomendasi/blob/main/Notebook.ipynb",
                  image: "/projects/movie-recommendation-system.png"
                },
          {
                  id: "grab-review-sentiment-analysis",
                  title: "Grab Review Sentiment Analysis using Deep Learning",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Natural Language Processing (NLP), Deep Learning, Sentiment Analysis",
                  shortDesc: "Mengembangkan pipeline Natural Language Processing (NLP) end-to-end untuk melakukan analisis sentimen terhadap ulasan aplikasi Grab di Google Play Store, mulai dari web scraping, text preprocessing, sentiment labeling, hingga pelatihan dan evaluasi model Deep Learning.",
                  tags: ["Python", "TensorFlow", "Keras", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "NLTK", "Sastrawi", "Google Play Scraper", "LSTM", "GRU", "RNN", "NLP", "Deep Learning"],
                  fullDesc: "Proyek ini membangun sistem analisis sentimen berbasis Deep Learning menggunakan ulasan aplikasi Grab yang diperoleh melalui proses web scraping dari Google Play Store. Sebanyak 15.000 ulasan berhasil dikumpulkan dan diproses melalui tahapan data cleaning, case folding, tokenization, stopword removal, stemming, serta sentiment labeling berdasarkan rating pengguna. Selanjutnya dilakukan Exploratory Data Analysis (EDA) untuk memahami distribusi data dan karakteristik ulasan.\n\nProses feature extraction menggunakan Keras Tokenizer dan Padding Sequence sebelum dilakukan pelatihan model Deep Learning. Tiga arsitektur neural network, yaitu LSTM, Simple RNN, dan GRU, dibandingkan performanya untuk menentukan model terbaik dalam mengklasifikasikan sentimen pengguna. Hasil eksperimen menunjukkan bahwa model LSTM memberikan performa terbaik dengan akurasi sebesar 92.13%, sehingga dipilih sebagai model utama untuk klasifikasi sentimen. Proyek ini mendemonstrasikan implementasi pipeline NLP secara end-to-end mulai dari pengumpulan data hingga evaluasi model.",
                  keyInsights: [
                    { title: "1. Scraping 15.000 Ulasan", desc: "Berhasil melakukan scraping 15.000 ulasan pengguna Grab dari Google Play Store." },
                    { title: "2. Pipeline NLP End-to-End", desc: "Membangun pipeline NLP lengkap mulai dari preprocessing hingga sentiment classification." },
                    { title: "3. Perbandingan Arsitektur Model", desc: "Membandingkan performa LSTM, GRU, dan Simple RNN untuk klasifikasi sentimen." },
                    { title: "4. LSTM Sebagai Model Terbaik", desc: "LSTM menjadi model terbaik dengan akurasi 92.13% dalam mengklasifikasikan sentimen ulasan pengguna." }
                  ],
                  outcome: [
                    "Menghasilkan dataset ulasan Grab yang siap dianalisis.",
                    "Membangun model sentiment analysis dengan akurasi terbaik 92.13% menggunakan LSTM.",
                    "Menyediakan pipeline NLP end-to-end yang dapat diterapkan untuk customer feedback analysis dan business intelligence."
                  ],
                  linkGithub: "https://github.com/sadinal04/Grab-Review-Sentiment-Analysis",
                  linkNotebook: "https://github.com/sadinal04/Grab-Review-Sentiment-Analysis/blob/main/Pelatihan_Sentimen_Analisis.ipynb",
                  image: "/projects/grab-review-sentiment-analysis.jpeg"
                },
          {
                  id: "bank-transaction-clustering-classification",
                  title: "Bank Transaction Clustering & Classification using Machine Learning",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Machine Learning • Unsupervised Learning • Supervised Learning • Fraud Analytics",
                  shortDesc: "Mengembangkan pipeline Machine Learning end-to-end untuk menganalisis transaksi perbankan menggunakan pendekatan clustering guna menemukan pola transaksi, kemudian membangun model classification untuk memprediksi hasil segmentasi tersebut menggunakan algoritma supervised learning.",
                  tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "K-Means", "KNN", "Naïve Bayes", "GridSearchCV", "PCA", "EDA"],
                  fullDesc: "Proyek ini mengimplementasikan alur Machine Learning lengkap menggunakan Bank Transaction Dataset for Fraud Detection yang terdiri dari 2.512 transaksi dengan 16 fitur yang mencakup informasi transaksi, pelanggan, akun, merchant, perangkat, lokasi, hingga saldo rekening.\n\nTahap pertama dilakukan Exploratory Data Analysis (EDA) untuk memahami distribusi data, karakteristik fitur numerik dan kategorikal, serta hubungan antarvariabel. Selanjutnya dilakukan preprocessing meliputi penghapusan fitur yang tidak relevan, pengelompokan usia pelanggan, label encoding, dan normalisasi data.\n\nPada tahap unsupervised learning, algoritma K-Means Clustering digunakan untuk mengelompokkan transaksi berdasarkan karakteristik yang dimiliki. Jumlah cluster terbaik ditentukan menggunakan Elbow Method dan Silhouette Score, kemudian dilakukan feature selection untuk meningkatkan kualitas cluster. Hasil clustering divisualisasikan menggunakan Principal Component Analysis (PCA) serta diinterpretasikan berdasarkan karakteristik setiap kelompok.\n\nTahap berikutnya memanfaatkan label hasil clustering sebagai target untuk membangun model supervised learning. Dua algoritma klasifikasi, yaitu K-Nearest Neighbors (KNN) dan Gaussian Naïve Bayes, dibandingkan performanya menggunakan berbagai metrik evaluasi. Selain itu dilakukan hyperparameter tuning menggunakan GridSearchCV untuk meningkatkan performa model Naïve Bayes.",
                  keyInsights: [
                    { title: "1. Clustering Menghasilkan Tiga Kelompok Transaksi", desc: "Evaluasi menggunakan Elbow Method dan Silhouette Score menunjukkan bahwa 3 cluster merupakan jumlah cluster yang paling optimal dengan Silhouette Score sebesar 0.6211." },
                    { title: "2. Feature Selection Meningkatkan Kualitas Cluster", desc: "Penerapan SelectKBest berhasil meningkatkan kualitas hasil clustering dibandingkan menggunakan seluruh fitur, sehingga segmentasi transaksi menjadi lebih representatif." },
                    { title: "3. Karakteristik Transaksi Berbeda pada Setiap Cluster", desc: "Setiap cluster memiliki karakteristik unik berdasarkan rata-rata Transaction Amount, Account Balance, usia pelanggan, serta atribut transaksi lainnya, sehingga dapat digunakan untuk memahami pola perilaku transaksi pelanggan." },
                    { title: "4. KNN Menjadi Model Klasifikasi Terbaik", desc: "Perbandingan model menunjukkan bahwa K-Nearest Neighbors (KNN) memberikan performa terbaik dengan akurasi sekitar 99,4%, mengungguli Gaussian Naïve Bayes." },
                    { title: "5. Hyperparameter Tuning Meningkatkan Naïve Bayes", desc: "Optimasi menggunakan GridSearchCV berhasil meningkatkan akurasi model Gaussian Naïve Bayes dari sekitar 94,0% menjadi 96,6%, menunjukkan pentingnya proses tuning dalam meningkatkan performa model." }
                  ],
                  outcome: [
                    "Melakukan data cleaning dan preprocessing terhadap dataset transaksi perbankan.",
                    "Menghasilkan segmentasi transaksi menggunakan algoritma K-Means Clustering.",
                    "Menentukan jumlah cluster terbaik menggunakan Elbow Method dan Silhouette Score.",
                    "Meningkatkan kualitas cluster melalui feature selection.",
                    "Mengembangkan model klasifikasi berbasis hasil clustering.",
                    "Membandingkan performa KNN dan Gaussian Naïve Bayes.",
                    "Melakukan hyperparameter tuning untuk meningkatkan performa model.",
                    "Membangun pipeline Machine Learning dari tahap eksplorasi data hingga evaluasi model."
                  ],
                  linkGithub: "https://github.com/sadinal04/Bank-transaction-clustering-classification",
                  image: "/projects/bank_transaction.jpeg"
                },
          {
                  id: "bike-sharing-analysis",
                  title: "Bike Sharing Data Analysis & Interactive Dashboard",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Data Analytics • Business Intelligence • Streamlit Dashboard",
                  shortDesc: "Melakukan analisis eksploratif (EDA) terhadap Bike Sharing Dataset untuk mengidentifikasi pola penyewaan sepeda berdasarkan musim, waktu, hari kerja, jenis pelanggan, serta kondisi cuaca. Hasil analisis divisualisasikan dalam dashboard interaktif menggunakan Streamlit.",
                  tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit", "Jupyter Notebook", "Data Cleaning", "EDA", "Data Visualization", "Business Analytics"],
                  fullDesc: "Mengembangkan proyek analisis data end-to-end menggunakan Bike Sharing Dataset untuk membantu memahami faktor-faktor yang memengaruhi jumlah penyewaan sepeda.\n\nProyek dimulai dari proses data wrangling (data cleaning, transformasi tipe data, dan feature engineering), dilanjutkan dengan Exploratory Data Analysis (EDA) untuk menjawab berbagai pertanyaan bisnis, seperti pengaruh musim, jam operasional, tipe pelanggan, hingga kondisi cuaca terhadap jumlah penyewaan.\n\nSeluruh hasil analisis kemudian dikemas menjadi dashboard interaktif berbasis Streamlit sehingga pengguna dapat mengeksplorasi insight secara visual dan mudah dipahami.",
                  keyInsights: [
                    { title: "1. Musim berpengaruh terhadap jumlah penyewaan", desc: "Musim Fall (Autumn) memiliki rata-rata penyewaan tertinggi. Musim Spring memiliki tingkat penyewaan terendah." },
                    { title: "2. Terdapat pola jam sibuk (Rush Hour)", desc: "Puncak penyewaan terjadi pada 07.00–09.00 dan 17.00–19.00. Pola ini menunjukkan penggunaan sepeda sebagai moda transportasi menuju dan pulang kerja." },
                    { title: "3. Registered User mendominasi", desc: "Sebagian besar penyewaan berasal dari registered users. Korelasi antara jumlah pengguna terdaftar dan total penyewaan mencapai sekitar 0.95, menunjukkan loyalitas pelanggan yang tinggi." },
                    { title: "4. Pertumbuhan signifikan pada tahun berikutnya", desc: "Jumlah penyewaan meningkat sekitar 64.8% dari tahun 2011 ke 2012. Mengindikasikan pertumbuhan layanan bike sharing yang sangat pesat." },
                    { title: "5. Cuaca memengaruhi permintaan", desc: "Suhu memiliki korelasi positif terhadap jumlah penyewaan. Kelembaban dan kecepatan angin berkorelasi negatif terhadap jumlah penyewaan." },
                    { title: "6. Mayoritas hari memiliki penggunaan tinggi", desc: "Melalui teknik binning/clustering sederhana, mayoritas hari termasuk kategori High Usage, yang menunjukkan layanan memiliki tingkat utilisasi yang tinggi." }
                  ],
                  outcome: [
                    "Membersihkan dan mentransformasikan dataset agar siap dianalisis.",
                    "Menghasilkan insight bisnis berbasis data mengenai perilaku pengguna bike sharing.",
                    "Membangun dashboard interaktif menggunakan Streamlit.",
                    "Membantu pengambilan keputusan terkait operasional layanan berdasarkan pola musim, waktu, dan cuaca.",
                    "Menyajikan visualisasi yang mudah dipahami untuk stakeholder maupun pengguna non-teknis."
                  ],
                  linkGithub: "https://github.com/sadinal04/Analisis-Data-Bike-Sharing",
                  linkWeb: "https://sadinal04-analisis-data-bike-sharing-dashboarddashboard-l3ldkz.streamlit.app/",
                  image: "/projects/bike-sharing.jpeg"
                },
          {
                  id: "transportation-risk-prediction",
                  title: "Multi-Task CNN for Transportation Risk Prediction",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Computer Vision, Intelligent Transportation",
                  shortDesc: "Model Deep Learning untuk memprediksi risiko berkendara berdasarkan cuaca dan visibilitas.",
                  tags: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV", "NumPy"],
                  fullDesc: "Mengembangkan model Multi-Task CNN untuk memprediksi tingkat risiko berkendara secara real-time berdasarkan kondisi cuaca dan visibilitas. Model dioptimalkan untuk perangkat embedded dengan inferensi CPU di bawah 70 ms dan akurasi sekitar 96%.",
                  linkNotebook: "https://drive.google.com/file/d/1jmjjjHamfHUu7UhB1mmp8jgJK8NFZUCJ/view",
                  image: "/projects/transportation-risk.jpeg"
                },
          {
                  id: "agriscan-ai",
                  title: "AgriScan: AI-Powered Plant Disease Detection",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Agriculture AI, Computer Vision",
                  shortDesc: "Sistem AI berbasis Streamlit untuk mendeteksi penyakit tanaman.",
                  tags: ["Python", "TensorFlow", "Keras", "ResNet50", "Transfer Learning", "Streamlit", "OpenCV"],
                  fullDesc: "Mengembangkan sistem deteksi penyakit tanaman menggunakan transfer learning ResNet. Model mencapai akurasi sekitar 99% dan diimplementasikan ke aplikasi web berbasis Streamlit untuk prediksi secara real-time. ini adalah project capstone saya di Coding Camp Power by DBS dan Dicoding Indonesia 2025. role saya adalah Machine Learning Engineer.",
                  linkGithub: "https://github.com/sadinal04/AgriScan-ML-CapstoneProject",
                  image: "/projects/agriscan.jpeg"
                },
          {
                  id: "predictive-analytics",
                  title: "Predictive Analytics for Data-Driven Insights",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Machine Learning, Predictive Analytics",
                  shortDesc: "Pipeline Machine Learning untuk analisis data dan prediksi.",
                  tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
                  fullDesc: "Mengembangkan pipeline data science mulai dari preprocessing, exploratory data analysis, feature engineering, pelatihan model Machine Learning, hingga evaluasi performa untuk menghasilkan insight dan prediksi berbasis data.",
                  linkGithub: "https://github.com/sadinal04/Predictive-Analytics",
                  image: "/projects/predictive-analytics.jpeg"
                },
          {
                  id: "plnalyze",
                  title: "Data Scientist Intern @ PT PLN (Persero)",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Predictive Analytics, Forecasting",
                  shortDesc: "Platform analitik untuk memprediksi durasi penyelesaian gangguan layanan IP-VPN PLN.",
                  tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "Random Forest", "Linear Regression", "FastAPI", "Docker", "PostgreSQL", "Jupyter Notebook"],
                  fullDesc: "Berkontribusi dalam pengembangan sistem peramalan berbasis Machine Learning untuk memprediksi durasi penyelesaian gangguan layanan IP-VPN menggunakan data operasional historis (2023–2025). Proyek ini difokuskan pada transformasi data operasional mentah menjadi insight prediktif melalui prapemrosesan, feature engineering, pengembangan model, evaluasi, integrasi dasbor, dan pipeline pelatihan ulang otomatis untuk mendukung perencanaan operasional dan pengambilan keputusan.",
                  metrics: [
                    { label: "Durasi", value: "2 Bulan (Agt - Sep 2025)" },
                    { label: "Data Historis", value: "Catatan Operasional 2023–2025" },
                    { label: "Model ML", value: "XGBoost, Random Forest, Linear Regression" },
                    { label: "Batas Prediksi", value: "4 Minggu ke Depan" },
                    { label: "Dataset Bersih", value: "2.457 Catatan" },
                    { label: "Hasil Kerja", value: "Sistem Peramalan, Dasbor, Pipeline Pelatihan Ulang Otomatis" }
                  ],
                  sections: [
                    {
                      title: "Sorotan",
                      list: [
                        "Memproses dan mengonsolidasikan data gangguan layanan IP-VPN dari berbagai sumber Excel (2023–2025).",
                        "Membangun pipeline pemuatan dan penggabungan data otomatis yang mampu menangani struktur sheet dan header yang tidak konsisten.",
                        "Membersihkan, memvalidasi, dan menstandarisasi dataset untuk alur kerja Machine Learning.",
                        "Melakukan Exploratory Data Analysis untuk mengidentifikasi nilai yang hilang, outlier, dan inkonsistensi data.",
                        "Melakukan Feature Engineering temporal (minggu, bulan, tahun) dan fitur jeda untuk model prediksi deret waktu.",
                        "Menghasilkan dataset siap produksi yang berisi 2.457 catatan bersih.",
                        "Mengembangkan model peramalan dengan membandingkan algoritma regresi (XGBoost, Random Forest, Linear Regression).",
                        "Menghasilkan prediksi operasional untuk 4 minggu ke depan guna mendukung perencanaan pemeliharaan.",
                        "Merancang dasbor analitik interaktif untuk memantau hasil prediksi.",
                        "Mengimplementasikan otomatisasi pembaruan data, prapemrosesan, dan pelatihan ulang model dengan pipeline Machine Learning."
                      ]
                    },
                    {
                      title: "Alur Kerja Machine Learning",
                      list: [
                        "Data Operasional Mentah → Pengumpulan Data → Pembersihan Data",
                        "Exploratory Data Analysis → Feature Engineering",
                        "Pengembangan Model → Evaluasi Model (MAE & MAPE)",
                        "Peramalan (4 Minggu ke Depan) → Dasbor",
                        "Pelatihan Ulang Otomatis → Deployment"
                      ]
                    },
                    {
                      title: "Tanggung Jawab",
                      list: [
                        "Pengumpulan Data, Pembersihan, dan Exploratory Data Analysis",
                        "Feature Engineering & Pemodelan Machine Learning",
                        "Peramalan & Evaluasi Model",
                        "Pengembangan Dasbor & Otomatisasi Pipeline",
                        "Visualisasi Data & Dokumentasi Teknis"
                      ]
                    }
                  ],
                  image: "/projects/plnalyze.png",
                  images: [
                    "/projects/plnalyze.png",
                    "/projects/pln-dashboard.png"
                  ]
                },
          {
                  id: "petcare-search",
                  title: "PetCare Search Engine",
                  category: "Web Development",
                  year: "2024",
                  domain: "Information Retrieval System",
                  shortDesc: "Mesin pencari informasi kesehatan hewan menggunakan NLP Bahasa Indonesia.",
                  tags: ["Python", "Flask", "HTML", "CSS", "JavaScript", "TF-IDF", "Cosine Similarity", "Jaccard Similarity", "Sastrawi"],
                  fullDesc: "Mengembangkan search engine berbasis Flask menggunakan TF-IDF, Cosine Similarity, dan Jaccard Similarity dengan preprocessing NLP Bahasa Indonesia menggunakan Sastrawi serta fitur ranking dan pagination.",
                  linkGithub: "https://github.com/sadinal04/PetCareSearchEngine-Kelompok13",
                  image: "/projects/petcare-search.jpeg"
                },
          {
                  id: "youtube-comment-summarizer",
                  title: "YouTube Comment Summarizer using Fine-Tuned IndoT5",
                  category: "Data & AI Solution",
                  year: "2024",
                  domain: "Natural Language Processing",
                  shortDesc: "Sistem peringkasan komentar YouTube Bahasa Indonesia menggunakan model IndoT5 yang telah di-fine-tuning.",
                  tags: ["Python", "PyTorch", "Hugging Face Transformers", "IndoT5", "Fine-Tuning", "YouTube Data API", "Pandas"],
                  fullDesc: "Mengembangkan sistem otomatis untuk merangkum komentar video YouTube berbahasa Indonesia menggunakan model `cahya/t5-base-indonesian-summarization-cased` yang di-fine-tuning pada dataset hasil scraping komentar YouTube. Sistem mencakup proses pengumpulan data, preprocessing, fine-tuning model, dan inferensi untuk menghasilkan ringkasan yang ringkas dan informatif.",
                  linkGithub: "https://github.com/sadinal04/youtubeCommentSummarize",
                  image: "/projects/youtube-comment-summarizer.jpeg"
                }
        ]
};

export const portfolioDataEN = {
  profile: {
    name: "Sadinal Mufti",
    location: "Banda Aceh",
    phone: "+6285337342258",
    email: "muftisadinal@gmail.com",
    linkedin: "https://linkedin.com/in/sadinal-mufti",
    summary: "Fresh Graduate in Computer Science from Universitas Syiah Kuala with hands-on experience in Data Analysis, Data Science, Machine Learning, Deep Learning, and Artificial Intelligence. Experienced in designing end-to-end data-driven solutions, including data preprocessing, exploratory data analysis (EDA), data visualization, feature engineering, predictive modeling, recommendation systems, natural language processing, and computer vision. Proven ability to transform complex datasets into actionable insights through internship experience, national and international competitions, and real-world projects. Passionate about leveraging data and AI technologies to solve business and operational challenges while continuously learning and applying emerging technologies."
  },
  skills: [
    {
      category: "Programming Languages",
      items: ["Python", "SQL", "Java", "C", "TypeScript"]
    },
    {
      category: "Data Analytics",
      items: ["Data Cleaning", "Data Wrangling", "Exploratory Data Analysis (EDA)", "Data Visualization", "Statistical Analysis", "Feature Engineering", "Business Intelligence"]
    },
    {
      category: "Machine Learning",
      items: ["Supervised Learning", "Unsupervised Learning", "Classification", "Regression", "Clustering", "Recommendation System", "Forecasting", "Model Evaluation", "Hyperparameter Tuning"]
    },
    {
      category: "Deep Learning",
      items: ["TensorFlow", "Keras", "Convolutional Neural Networks (CNN)", "Multi-Task Learning", "Long Short-Term Memory (LSTM)", "Gated Recurrent Unit (GRU)", "Simple Recurrent Neural Network (Simple RNN)", "Transfer Learning", "Computer Vision"]
    },
    {
      category: "Natural Language Processing",
      items: ["Text Preprocessing", "Sentiment Analysis", "Tokenization", "Stemming", "TF-IDF", "Word Embedding", "Text Classification"]
    },
    {
      category: "Libraries & Frameworks",
      items: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "Matplotlib", "Seaborn", "OpenCV", "NLTK", "Sastrawi", "Hugging Face Transformers", "Streamlit", "FastAPI", "Flask"]
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MongoDB"]
    },
    {
      category: "Web & Deployment",
      items: ["Streamlit", "FastAPI", "Next.js", "Tailwind CSS", "Docker", "Git", "GitHub"]
    },
    {
      category: "Data Visualization",
      items: ["Matplotlib", "Seaborn", "Streamlit Dashboard"]
    },
    {
      category: "Soft Skills",
      items: ["Analytical Thinking", "Attention to Detail", "Communication", "Problem Solving", "Team Collaboration", "Time Management", "Adaptability"]
    },
    {
      category: "Languages",
      items: ["Indonesian (Native)", "English (Intermediate)"]
    }
  ],
  experience: [
    {
      company: "PT PLN (Persero)",
      role: "Data Scientist, Intern",
      location: "Banda Aceh",
      period: "August - September 2025",
      description: "Processed and analyzed historical data related to IP-VPN service disruptions from 2023 to 2025. Developed a predictive model to estimate disruption resolution times to support resource allocation. Built an automated retraining pipeline and an interactive dashboard.",
      link: "/work/plnalyze"
    }
  ],
  education: [
    {
      institution: "Universitas Syiah Kuala, Banda Aceh",
      degree: "Computer Science (Bachelor of Computer Science)",
      period: "August 2022 - February 2026",
      gpa: "3.70 / 4.00",
      thesis: {
        id: "Pengebangan Model Deep Learning Multi-Task Berbasis CNN dengan Self-Attention pada Identifikasi Tnaman dan Penyakit Daun.",
        en: "Development of a Lightweight Multi-Task CNN with Self-Attention for Plant and Leaf Disease Identification.",
        link: "/work/multitask-plant-disease"
      },
      organizations: {
        name: "Informatics Student Association Universitas Syiah Kuala",
        type: "Seasonal · 2 yrs",
        location: "Banda Aceh, Aceh, Indonesia · Hybrid",
        roles: [
          {
            title: "Head of Branding Division | Communication, Information, and Creativity Department",
            period: "February 2025 - February 2026 · 1 yr",
            description: "Led strategic branding initiatives and oversaw content creation to maintain the organization’s brand identity. Collaborated closely with social media and design teams to enhance audience engagement, execute campaigns, and strengthen our digital presence.",
            skills: "Account Management, Advertising, and 2 other skills"
          },
          {
            title: "Staff of Communication, Information, and Creativity Department | Social Media Division",
            period: "February 2024 - January 2025 · 1 yr",
            description: "Managed and enhanced the organization’s digital presence by developing content strategies and designing engaging visuals. Analyzed social media performance to optimize engagement and collaborated with cross-functional divisions to promote events effectively."
          }
        ]
      }
    }
  ],
  coding_camp: [
    {
      institution: "DBS Foundation & Dicoding Indonesia",
      program: "Coding Camp 2025 - Machine Learning Path",
      period: "16 February - 30 June 2025",
      description: "19 Weeks • 900+ Hours • 18 Sessions • 1 AI Product Capstone\nCore Learning Areas: Python, Data Analysis, Machine Learning, Deep Learning, Computer Vision, NLP, Generative AI.",
      link: "/training/coding-camp-2025-ml"
    }
  ],

  certifications: [
    {
      name: "Data Classification and Summarization Using IBM Granite",
      issuer: "IBM",
      date: "August 2025",
      expiry: "-",
      credentialId: "a2f91c65-859f-41d8-bad6-3148bdd5a0b4",
      skills: "AI Prompting, Analytical Skills",
      link: "https://www.credly.com/badges/a2f91c65-859f-41d8-bad6-3148bdd5a0b4/linked_in_profile"
    },
    {
      name: "Applied Machine Learning",
      issuer: "Dicoding Indonesia",
      date: "June 2025",
      expiry: "June 2028",
      credentialId: "MEPJQ82JLX3V",
      skills: "Machine Learning, Deep Learning",
      link: "https://www.dicoding.com/certificates/MEPJQ82JLX3V"
    },
    {
      name: "Data Processing Fundamentals",
      issuer: "Dicoding Indonesia",
      date: "May 2025",
      expiry: "May 2028",
      credentialId: "NVP752E8OXR0",
      skills: "Data Analysis, Data Preparation",
      link: "https://www.dicoding.com/certificates/NVP752E8OXR0"
    },
    {
      name: "Machine Learning Development",
      issuer: "Dicoding Indonesia",
      date: "May 2025",
      expiry: "May 2028",
      credentialId: "4EXGVLE8GXRL",
      skills: "Machine Learning, Deep Learning",
      link: "https://www.dicoding.com/certificates/4EXGVLE8GXRL"
    },
    {
      name: "Financial Literacy 101",
      issuer: "Dicoding Indonesia",
      date: "April 2025",
      expiry: "April 2028",
      credentialId: "QLZ93Y1KEZ5D",
      skills: "Financial Literacy",
      link: "https://www.dicoding.com/certificates/QLZ93Y1KEZ5D"
    },
    {
      name: "Machine Learning for Beginners",
      issuer: "Dicoding Indonesia",
      date: "April 2025",
      expiry: "April 2028",
      credentialId: "JMZVEJJ5NPN9",
      skills: "Machine Learning",
      link: "https://www.dicoding.com/certificates/JMZVEJJ5NPN9"
    },
    {
      name: "Data Analysis with Python",
      issuer: "Dicoding Indonesia",
      date: "March 2025",
      expiry: "March 2028",
      credentialId: "QLZ93NJD9Z5D",
      skills: "Python, Data Analysis",
      link: "https://www.dicoding.com/certificates/QLZ93NJD9Z5D"
    },
    {
      name: "Programming with Python",
      issuer: "Dicoding Indonesia",
      date: "March 2025",
      expiry: "March 2028",
      credentialId: "QLZ9390E7Z5D",
      skills: "Python",
      link: "https://www.dicoding.com/certificates/QLZ9390E7Z5D"
    },
    {
      name: "Structured Query Language (SQL) Fundamentals",
      issuer: "Dicoding Indonesia",
      date: "February 2025",
      expiry: "February 2028",
      credentialId: "EYX4GKQLRZDL",
      skills: "SQL",
      link: "https://www.dicoding.com/certificates/EYX4GKQLRZDL"
    },
    {
      name: "Data Visualization Fundamentals",
      issuer: "Dicoding Indonesia",
      date: "February 2025",
      expiry: "February 2028",
      credentialId: "6RPNRR8W4X2M",
      skills: "Data Visualization, Spreadsheets",
      link: "https://www.dicoding.com/certificates/6RPNRR8W4X2M"
    },
    {
      name: "AI Fundamentals",
      issuer: "Dicoding Indonesia",
      date: "February 2025",
      expiry: "February 2028",
      credentialId: "6RPNRY4R4X2M",
      skills: "Artificial Intelligence (AI)",
      link: "https://www.dicoding.com/certificates/6RPNRY4R4X2M"
    },
    {
      name: "Git & GitHub Fundamentals",
      issuer: "Dicoding Indonesia",
      date: "February 2025",
      expiry: "February 2028",
      credentialId: "6RPNRV26RX2M",
      skills: "Git, GitHub",
      link: "https://www.dicoding.com/certificates/6RPNRV26RX2M"
    },
    {
      name: "Programming Logic 101",
      issuer: "Dicoding Indonesia",
      date: "February 2025",
      expiry: "February 2028",
      credentialId: "KEXL7LO7WXG2",
      skills: "Programming Logic",
      link: "https://www.dicoding.com/certificates/KEXL7LO7WXG2"
    },
    {
      name: "Software Development Fundamentals",
      issuer: "Dicoding Indonesia",
      date: "February 2025",
      expiry: "February 2028",
      credentialId: "MRZMNL3LKPYQ",
      skills: "Software Development",
      link: "https://www.dicoding.com/certificates/MRZMNL3LKPYQ"
    },
    {
      name: "Huawei Talent HCIA-Datacom V1.0",
      issuer: "Huawei",
      date: "May 2024",
      expiry: "-",
      credentialId: "EBG20240528000109",
      skills: "Network Engineering",
      link: "/Certificate/1739944573295.jpeg"
    }
  ],
  awards: [
    {
      id: "logika-ui",
      title: "1st Place",
      event: "LOGIKA UI National Data Science Competition",
      description: "Designed a Hybrid YOLO-CNN pipeline for hierarchical classification tasks, successfully defeating over 260 teams.",
      fullDesc: "“Undergraduate Final Run.” That’s how I describe this moment, as the Data Science Competition LOGIKA UI 2025, held on November 22–23, 2025, and hosted by HMD Mathematics, University of Indonesia became the last challenge I took on before completing my journey as an undergraduate student. A long process filled with preparation, collaboration, and persistence finally led us to an unforgettable result.\n\nOur team went through the national preliminary stage alongside nearly 90 teams from universities across Indonesia. We were selected as finalists and traveled from Aceh to Depok to compete at University of Indonesia.\n\nIn the final round, we faced 9 teams from top universities in Indonesia, and I’m proud to say that we earned 1st place.\n\nTogether with Muhammad Habil Aswad and Muhammad Bintang Indra Hidayat, we developed a Hierarchical Classification approach using a Hybrid YOLO–CNN model to classify Indonesia’s Traditional Architecture and Cultural Landscapes. This method helped reduce inter-class bias and minimize background noise, achieving performance metrics close to 96%.\n\nA big thank you to our mentor, Mrs. Fathia S., for her guidance and valuable feedback throughout this project.\n\nIt feels meaningful to close my undergraduate competition journey with an experience like this — a long trip, a great learning process, and a result to be proud of.",
      coverImage: "/Achievements/LogikaUI/LogikaUI_1.jpeg",
      images: [
        "/Achievements/LogikaUI/LogikaUI_1.jpeg",
        "/Achievements/LogikaUI/LogikaUI_2.jpeg",
        "/Achievements/LogikaUI/LogikaUI_3.jpeg",
        "/Achievements/LogikaUI/LogikaUI_4.jpeg",
        "/Achievements/LogikaUI/LogikaUI_5.jpeg",
        "/Achievements/LogikaUI/LogikaUI_6.jpeg"
      ],
      color: "#E2E8F0"
    },
    {
      id: "fit-uksw",
      title: "2nd Place",
      event: "FIT International Data Science Competition",
      description: "Developed a highly lightweight Deep Learning model for weather classification during an intense 12-hour live coding competition.",
      fullDesc: "Achieving Second Place at FIT International Data Science Competition 2025! I am thrilled to share that our team, IIANO from Universitas Syiah Kuala, earned 2nd place at the FIT International Data Science Competition 2025, hosted by Universitas Kristen Satya Wacana (UKSW), Salatiga, Central Java.\n\nOur journey started in the preliminary round, where we secured 1st place and earned a ticket to the finals. The final stage challenged us with an intense 12-hour live coding session followed by a presentation in front of the judges — a truly unforgettable experience that tested both our technical skills and teamwork.\n\nThis achievement would not have been possible without the dedication, resilience, and collaboration we built as a team. I am deeply grateful to my teammate, Muhammad Habil Aswad, the organizers, and everyone who supported us along the way.\n\nFor me, this milestone is not just about the result, but also about the lessons learned — pushing boundaries, adapting under pressure, and believing in the power of teamwork.\n\nThis is only the beginning, and I’m excited for what’s ahead.",
      coverImage: "/Achievements/FIT/FIT_1.jpeg",
      images: [
        "/Achievements/FIT/FIT_1.jpeg",
        "/Achievements/FIT/FIT_3.jpeg",
        "/Achievements/FIT/FIT_4.jpeg"
      ],
      color: "#FDE68A"
    },
    {
      id: "alibaba-hackathon",
      title: "Finalist",
      event: "AI x Creativity Hackathon (Alibaba Cloud)",
      description: "Developed a GenAI-based content platform utilizing Qwen and Wan models, successfully outperforming over 140 teams.",
      fullDesc: "Participating in the Alibaba Cloud AI x Creativity National Hackathon was a remarkable journey that pushed the boundaries of our technical creativity. During the preliminary round, our team successfully developed Wantutri, an innovative web platform powered by cutting-edge Generative AI models.\n\nThe platform utilizes Alibaba's Large Language Model (Qwen) to generate scripts, AI Image Generation for visuals, and Wan Video Generation to automatically compile promotional videos based on user input. We designed this solution specifically to help MSMEs (UMKM) and digital content creators dramatically accelerate their content production process.\n\nThanks to the hard work and innovation we poured into Wantutri, we proudly secured a spot as a National Finalist. In the final round, we had the incredible opportunity to pitch our project online. Although we didn't take home the grand prize, being selected as one of the top 10 teams nationwide to showcase our work was a massive honor and a phenomenal learning experience.",
      coverImage: "/Achievements/Finalis_Alibaba/Alibaba_1.png",
      images: [
        "/Achievements/Finalis_Alibaba/Alibaba_1.png"
      ],
      color: "#FECACA"
    },
    {
      id: "student-mobility",
      title: "Awardee",
      event: "Student Mobility Program Malaysia",
      description: "Selected as one of the student representatives for a comparative study program at Universiti Malaya, UKM, and UTM.",
      fullDesc: "I had the incredible honor of representing Universitas Syiah Kuala (USK) in a 2-week Student Mobility Program, visiting three of Malaysia's top-tier universities: Universiti Malaya (UM), Universiti Teknologi Malaysia (UTM), and Universiti Kebangsaan Malaysia (UKM).\n\nThe journey began with a 5-day immersive experience at Universiti Malaya's Faculty of Arts and Social Science, where we explored topics surrounding geography and agriculture.\n\nNext, we traveled to Universiti Teknologi Malaysia. During our intensive one-day visit at the Faculty of Artificial Intelligence, we gained valuable insights into the latest advancements in technology and AI.\n\nWe concluded the academic tour with a 2-day visit to Universiti Kebangsaan Malaysia. Hosted by the Faculty of Science and Technology, we shifted our focus to the natural world, diving into deep discussions and learning sessions about biology.\n\nThis program was an eye-opening experience that broadened my academic horizons, expanded my international network, and provided cross-disciplinary knowledge that I will carry forward in my future endeavors.",
      coverImage: "/Achievements/StudentMobility/UTM_2.jpeg",
      images: [
        "/Achievements/StudentMobility/Malaysia_1.jpeg",
        "/Achievements/StudentMobility/UM_1.jpeg",
        "/Achievements/StudentMobility/UKM_1.jpeg",
        "/Achievements/StudentMobility/UTM_1.jpeg",
        "/Achievements/StudentMobility/UTM_2.jpeg"
      ],
      color: "#BFDBFE"
    }
  ],
  courses: [
    {
      id: "coding-camp-2025-ml",
      program: "Coding Camp 2025 – Machine Learning Path",
      provider: "Dicoding Indonesia",
      period: "16 February - 30 June 2025",
      duration: "19 Weeks",
      learningHours: "900+ Hours",
      certificatesCount: "13+",
      mentoringSessions: "18 Sessions",
      capstone: "1 AI Product",
      learningAreas: "Python • Data Analysis • ML • Deep Learning • Computer Vision • NLP • Generative AI",
      role: "Machine Learning Trainee",
      mode: "Online Learning",
      description: "Participated in an intensive Machine Learning program designed to prepare participants to become Machine Learning Engineers through a combination of self-paced learning, instructor-led training, industry mentoring, and team-based capstone project development.",
      certificateLink: "/Certificate/[Coding Camp 2025] Certificate - MC322D5Y2296.pdf",
    }
  ],
  projects: [
          {
            id: "tenda-lambaroe",
            title: "Tenda Lambaroe – Company Profile & Product Catalog Website",
            category: "Web Development",
            year: "2026",
            domain: "Company Profile, E-Commerce Catalog",
            shortDesc: "A modern company profile website to display a catalog of tents, tarpaulins, and safety nets, complete with service information, consultations, and customer contacts.",
            tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML", "CSS", "JavaScript", "Vercel"],
            fullDesc: "Developed a company profile website for Tenda Lambaroe as a digital medium to introduce products and services to customers. The website is designed with a modern, responsive, and user-experience-oriented interface, making it easier for potential customers to find information about various types of tents, tarpaulins, and safety nets. The application provides a structured product catalog, service information, and call-to-action features for consultation and ordering. The website is optimized for high performance, easy access across various devices, and to support online business visibility.",
            keyInsights: [
              { title: "1. Modern Landing Page", desc: "Presents a modern and responsive landing page to attract visitor attention." },
              { title: "2. Structured Product Catalog", desc: "Displays a product catalog for tents, tarpaulins, and safety nets that is neat and easy to navigate." },
              { title: "3. Product Detail Pages", desc: "Provides specific pages for each product along with complete specification information." },
              { title: "4. Contact & Consultation Integration", desc: "Includes call-to-action features connected directly to customer consultation services." }
            ],
            outcome: [
              "Produced a professional company profile website to enhance Tenda Lambaroe's online visibility.",
              "Made it easier for customers to find product information and consult for orders.",
              "Ensured the website is accessible quickly and comfortably on all device types (mobile, tablet, desktop)."
            ],
            linkWeb: "https://tendalambaroe.com/",
            linkGithub: "https://github.com/sadinal04/TendaLambaroe",
            image: "/projects/tenda-lambaroe.png"
          },
          {
            id: "ar-konsep-elektronika",
            title: "Design of Augmented Reality (AR) Learning Media for Basic Electronics Concepts",
            category: "Web Development",
            year: "2026",
            domain: "Education Technology (EdTech), Augmented Reality",
            shortDesc: "A web-based learning media utilizing Augmented Reality (AR) and interactive 3D models to help users study basic electronics components more visually and engagingly.",
            tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "React Three Fiber", "AR.js", "Sketchfab", "HTML", "CSS", "JavaScript", "Vercel"],
            fullDesc: "The design and development of web-based learning media that integrates Augmented Reality (AR) technology with interactive 3D models to study basic electronics concepts. Users can explore six electronic components—resistors, capacitors, inductors, diodes, transistors, and integrated circuits (ICs)—through three-dimensional visualizations equipped with informative hotspots on each part of the component. Each model provides explanations regarding its function, characteristics, and working principles, making the learning process much more interactive than conventional methods. The application is designed with a responsive interface so it can be accessed directly through a web browser without the need for additional app installations.",
            keyInsights: [
              { title: "1. 3D Visualization of Electronics Components", desc: "Presents interactive 3D models for 6 basic electronics components, providing a detailed and visual learning experience." },
              { title: "2. Augmented Reality (AR) Integration", desc: "Implements web-based AR technology to offer a more immersive and interactive learning experience without requiring additional app installations." },
              { title: "3. Informative Hotspots", desc: "Provides a total of 18 educational hotspots on various component parts to explain functions, characteristics, and working principles." },
              { title: "4. Responsive Interface Design", desc: "Built a responsive user interface using Next.js and Tailwind CSS that functions optimally across various devices." }
            ],
            outcome: [
              "Successfully developed innovative AR and 3D-based learning media to enhance the understanding of basic electronics concepts.",
              "Increased learning interactivity through informational hotspot features on each electronic component.",
              "Ensured easy accessibility for users with a web-based approach, eliminating the need to download separate applications."
            ],
            linkWeb: "https://konsep-elektronika.vercel.app/",
            image: "/projects/ar-konsep-elektronika.png"
          },
      {
                  id: "multitask-plant-disease",
                  title: "Multi-Task CNN with Self-Attention for Plant & Leaf Disease Classification",
                  category: "Data & AI Solution",
                  year: "2026",
                  domain: "Computer Vision, Deep Learning, Mobile AI",
                  shortDesc: "A lightweight Multi-Task CNN model for simultaneous plant species and leaf disease classification.",
                  tags: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "OpenCV", "Scikit-learn", "Matplotlib", "Seaborn", "CNN", "Multi-Task Learning", "Self-Attention (SE Block)", "Grad-CAM", "TensorFlow Lite", "Image Processing", "Computer Vision", "Deep Learning", "Data Augmentation", "Model Evaluation"],
                  fullDesc: "Developed a Convolutional Neural Network (CNN)-based Multi-Task Deep Learning model with Self-Attention (Squeeze-and-Excitation Block) to simultaneously identify plant species and leaf diseases in a single inference process. The model features species-aware disease masking to ensure disease predictions align with the plant species, along with Grad-CAM to enhance the interpretability of predictions. The model was then optimized and exported to TensorFlow Lite for deployment on mobile devices.",
                  keyInsights: [
                    { title: "1. Multi-Task CNN Architecture", desc: "Developed a Multi-Task CNN architecture capable of simultaneously predicting 5 plant species and 14 disease classes." },
                    { title: "2. Self-Attention Integration", desc: "Integrated Self-Attention (SE Block) to enhance the model's ability to extract critical features from leaf images." },
                    { title: "3. Species-Aware Masking", desc: "Applied species-aware disease masking so that only diseases relevant to a specific plant can be predicted." },
                    { title: "4. High Accuracy Performance", desc: "Achieved 98.31% accuracy for plant-disease combination identification, with 99.53% accuracy in plant classification and 98.72% in disease classification." },
                    { title: "5. Edge Model Optimization", desc: "Produced a lightweight model exported to TensorFlow Lite with an inference time of approximately 58 ms per image, ready for deployment on mobile applications." }
                  ],
                  outcome: [
                    "Successfully built a Multi-Task CNN model with Self-Attention for simultaneous plant and leaf disease identification.",
                    "Achieved 98.31% accuracy in plant-disease combination classification, 99.53% in plant classification, and 98.72% in disease classification.",
                    "Integrated Grad-CAM for visualizing critical areas used by the model during the prediction process.",
                    "Exported the model into TensorFlow Lite format, making it ready for implementation on Android or edge devices."
                  ],
                  linkGithub: "https://github.com/sadinal04/PlantDiseaseClassification-Multitask-SelfAttention",
                  image: "/projects/multitask-plant-disease.jpeg"
                },
          {
                  id: "cobabantu",
                  title: "COBABANTU – Smart Digital & AI Solutions",
                  category: "Web Development",
                  year: "2026",
                  domain: "Company Profile, Digital Services",
                  shortDesc: "A modern company profile website for Web Development, AI, Dashboard, and Data Analytics service providers.",
                  tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
                  fullDesc: "Designed and developed a responsive company profile website for COBABANTU showcasing services, portfolio, technologies, and company information professionally. The website is optimized for performance, SEO, and user experience with a modern design acting as a digital branding and marketing medium.",
                  linkWeb: "https://cobabantu.com",
                  image: "/projects/cobabantu.png"
                },
          {
                  id: "wantutri-ai",
                  title: "Wantutri AI – AI Content Generation Platform",
                  category: ["Data & AI Solution", "Web Development"],
                  year: "2026",
                  domain: "Generative AI, Content Automation",
                  shortDesc: "A Generative AI platform for automatically producing promotional content for MSMEs.",
                  tags: ["Python", "FastAPI", "Next.js", "React", "TypeScript", "Tailwind CSS", "Qwen", "Wan", "Generative AI", "REST API"],
                  fullDesc: "Developed a Generative AI platform during the Alibaba Cloud AI x Creativity Hackathon. The platform utilizes a Large Language Model (Qwen) for script generation, AI Image Generation for visuals, and Wan Video Generation to automatically compile promotional videos from user inputs. This solution was designed to help MSMEs and digital content creators accelerate their digital content production process. The project successfully became a Finalist in the Alibaba Cloud AI x Creativity National Hackathon.",
                  linkGithub: "https://github.com/MuhammadBintang27/WanTuTriActIon",
                  linkWeb: "https://wantutriai.xyz/",
                  image: "/projects/wantutri-ai.png"
                },
          {
                  id: "movie-recommendation-system",
                  title: "Movie Recommendation System using Content-Based & Collaborative Filtering",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Machine Learning, Recommendation System",
                  shortDesc: "Developed a movie recommendation system using Content-Based Filtering and Collaborative Filtering approaches to generate relevant recommendations based on movie characteristics and user preferences.",
                  tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "Matplotlib", "Seaborn", "TF-IDF Vectorizer", "Cosine Similarity", "Content-Based Filtering", "Collaborative Filtering", "NCF", "Embedding Layer", "Recommendation System", "Machine Learning", "Feature Engineering"],
                  fullDesc: "Developed a Machine Learning-based movie recommendation system by combining two approaches: Content-Based Filtering using TF-IDF and Cosine Similarity, and Collaborative Filtering using Neural Collaborative Filtering (NCF). The project includes data preprocessing, feature engineering, model building, and recommendation performance evaluation.",
                  keyInsights: [
                    { title: "1. Two Recommendation System Approaches", desc: "Built two recommendation system approaches: Content-Based Filtering and Collaborative Filtering." },
                    { title: "2. High Precision Content-Based Filtering", desc: "Content-Based Filtering achieved a Precision@20 of 1.00 based on recommendation relevance evaluation." },
                    { title: "3. Deep Learning-Based Collaborative Filtering", desc: "Collaborative Filtering utilized Neural Collaborative Filtering (TensorFlow/Keras) to learn user preferences through embeddings." },
                    { title: "4. Accurate NCF Performance", desc: "The Collaborative Filtering model achieved an RMSE of approximately 0.18, indicating accurate rating prediction capabilities." }
                  ],
                  outcome: [
                    "Produced a movie recommendation system based on content similarity and user preferences.",
                    "Built recommendation models using TF-IDF, Cosine Similarity, and Neural Collaborative Filtering.",
                    "Achieved a Precision@20 of 1.00 and an RMSE of approximately 0.18.",
                    "Provided an end-to-end Recommendation System pipeline from preprocessing to model evaluation."
                  ],
                  linkGithub: "https://github.com/sadinal04/Sistem-Rekomendasi",
                  linkNotebook: "https://github.com/sadinal04/Sistem-Rekomendasi/blob/main/Notebook.ipynb",
                  image: "/projects/movie-recommendation-system.png"
                },
          {
                  id: "grab-review-sentiment-analysis",
                  title: "Grab Review Sentiment Analysis using Deep Learning",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Natural Language Processing (NLP), Deep Learning, Sentiment Analysis",
                  shortDesc: "Developed an end-to-end Natural Language Processing (NLP) pipeline to perform sentiment analysis on Grab app reviews in the Google Play Store, from web scraping, text preprocessing, and sentiment labeling to training and evaluating Deep Learning models.",
                  tags: ["Python", "TensorFlow", "Keras", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "NLTK", "Sastrawi", "Google Play Scraper", "LSTM", "GRU", "RNN", "NLP", "Deep Learning"],
                  fullDesc: "This project builds a Deep Learning-based sentiment analysis system using Grab app reviews obtained through web scraping from the Google Play Store. A total of 15,000 reviews were successfully collected and processed through data cleaning, case folding, tokenization, stopword removal, stemming, and sentiment labeling based on user ratings. Exploratory Data Analysis (EDA) was then performed to understand data distribution and review characteristics.\n\nThe feature extraction process utilized Keras Tokenizer and Padding Sequences prior to Deep Learning model training. Three neural network architectures, namely LSTM, Simple RNN, and GRU, were compared in terms of performance to determine the best model for classifying user sentiment. Experimental results showed that the LSTM model delivered the best performance with an accuracy of 92.13%, thus chosen as the primary model for sentiment classification. This project demonstrates the implementation of an end-to-end NLP pipeline from data collection to model evaluation.",
                  keyInsights: [
                    { title: "1. Scraped 15,000 Reviews", desc: "Successfully scraped 15,000 Grab user reviews from the Google Play Store." },
                    { title: "2. End-to-End NLP Pipeline", desc: "Built a complete NLP pipeline from preprocessing to sentiment classification." },
                    { title: "3. Model Architecture Comparison", desc: "Compared the performance of LSTM, GRU, and Simple RNN for sentiment classification." },
                    { title: "4. LSTM as the Best Model", desc: "LSTM emerged as the best model with a 92.13% accuracy in classifying user review sentiment." }
                  ],
                  outcome: [
                    "Produced a Grab review dataset ready for analysis.",
                    "Built a sentiment analysis model with a peak accuracy of 92.13% using LSTM.",
                    "Provided an end-to-end NLP pipeline applicable for customer feedback analysis and business intelligence."
                  ],
                  linkGithub: "https://github.com/sadinal04/Grab-Review-Sentiment-Analysis",
                  linkNotebook: "https://github.com/sadinal04/Grab-Review-Sentiment-Analysis/blob/main/Pelatihan_Sentimen_Analisis.ipynb",
                  image: "/projects/grab-review-sentiment-analysis.jpeg"
                },
          {
                  id: "bank-transaction-clustering-classification",
                  title: "Bank Transaction Clustering & Classification using Machine Learning",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Machine Learning • Unsupervised Learning • Supervised Learning • Fraud Analytics",
                  shortDesc: "Developed an end-to-end Machine Learning pipeline to analyze bank transactions using a clustering approach to find transaction patterns, then built a classification model to predict segmentation results using supervised learning algorithms.",
                  tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "K-Means", "KNN", "Naïve Bayes", "GridSearchCV", "PCA", "EDA"],
                  fullDesc: "This project implements a complete Machine Learning workflow using the Bank Transaction Dataset for Fraud Detection, consisting of 2,512 transactions with 16 features that include information on transactions, customers, accounts, merchants, devices, locations, and account balances.\n\nThe first phase involved Exploratory Data Analysis (EDA) to understand the data distribution, numerical and categorical feature characteristics, and relationships between variables. Preprocessing followed, including the removal of irrelevant features, customer age grouping, label encoding, and data normalization.\n\nIn the unsupervised learning phase, the K-Means Clustering algorithm was used to group transactions based on their characteristics. The optimal number of clusters was determined using the Elbow Method and Silhouette Score, followed by feature selection to improve cluster quality. The clustering results were visualized using Principal Component Analysis (PCA) and interpreted based on the characteristics of each group.\n\nThe next phase utilized the clustering labels as targets to build supervised learning models. Two classification algorithms, K-Nearest Neighbors (KNN) and Gaussian Naïve Bayes, were compared using various evaluation metrics. Additionally, hyperparameter tuning was performed using GridSearchCV to improve the performance of the Naïve Bayes model.",
                  keyInsights: [
                    { title: "1. Clustering Produces Three Transaction Groups", desc: "Evaluation using the Elbow Method and Silhouette Score indicates that 3 clusters is the optimal number with a Silhouette Score of 0.6211." },
                    { title: "2. Feature Selection Improves Cluster Quality", desc: "The application of SelectKBest successfully improved clustering quality compared to using all features, making transaction segmentation more representative." },
                    { title: "3. Distinct Transaction Characteristics in Each Cluster", desc: "Each cluster possesses unique characteristics based on the average Transaction Amount, Account Balance, customer age, and other transaction attributes, allowing them to be used for understanding customer transaction behavior patterns." },
                    { title: "4. KNN is the Best Classification Model", desc: "Model comparison shows that K-Nearest Neighbors (KNN) yields the best performance with an accuracy of approximately 99.4%, outperforming Gaussian Naïve Bayes." },
                    { title: "5. Hyperparameter Tuning Enhances Naïve Bayes", desc: "Optimization using GridSearchCV successfully increased the accuracy of the Gaussian Naïve Bayes model from around 94.0% to 96.6%, demonstrating the importance of the tuning process in improving model performance." }
                  ],
                  outcome: [
                    "Performed data cleaning and preprocessing on the bank transaction dataset.",
                    "Generated transaction segmentation using the K-Means Clustering algorithm.",
                    "Determined the optimal number of clusters using the Elbow Method and Silhouette Score.",
                    "Improved cluster quality through feature selection.",
                    "Developed a classification model based on clustering results.",
                    "Compared the performance of KNN and Gaussian Naïve Bayes.",
                    "Performed hyperparameter tuning to improve model performance.",
                    "Built a Machine Learning pipeline from data exploration to model evaluation."
                  ],
                  linkGithub: "https://github.com/sadinal04/Bank-transaction-clustering-classification",
                  image: "/projects/bank_transaction.jpeg"
                },
          {
                  id: "bike-sharing-analysis",
                  title: "Bike Sharing Data Analysis & Interactive Dashboard",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Data Analytics • Business Intelligence • Streamlit Dashboard",
                  shortDesc: "Performed exploratory data analysis (EDA) on the Bike Sharing Dataset to identify bike rental patterns based on seasons, time, workdays, customer types, and weather conditions. The analysis results were visualized in an interactive dashboard using Streamlit.",
                  tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit", "Jupyter Notebook", "Data Cleaning", "EDA", "Data Visualization", "Business Analytics"],
                  fullDesc: "Developed an end-to-end data analysis project using the Bike Sharing Dataset to help understand the factors affecting the number of bike rentals.\n\nThe project started with data wrangling (data cleaning, data type transformation, and feature engineering), followed by Exploratory Data Analysis (EDA) to answer various business questions, such as the effect of seasons, operational hours, customer types, and weather conditions on the number of rentals.\n\nAll analysis results were then packaged into an interactive Streamlit-based dashboard so users can explore insights visually and easily.",
                  keyInsights: [
                    { title: "1. Season affects rental numbers", desc: "Fall (Autumn) has the highest average rentals. Spring has the lowest rental rates." },
                    { title: "2. Rush Hour patterns exist", desc: "Peak rentals occur at 07.00–09.00 and 17.00–19.00. This pattern indicates the use of bikes as a mode of transportation for commuting to and from work." },
                    { title: "3. Registered Users dominate", desc: "Most rentals come from registered users. The correlation between the number of registered users and total rentals reaches around 0.95, indicating high customer loyalty." },
                    { title: "4. Significant growth in the following year", desc: "The number of rentals increased by about 64.8% from 2011 to 2012, indicating very rapid growth of the bike sharing service." },
                    { title: "5. Weather affects demand", desc: "Temperature has a positive correlation with the number of rentals. Humidity and wind speed have a negative correlation with rentals." },
                    { title: "6. Majority of days have high usage", desc: "Through simple binning/clustering techniques, the majority of days fall into the High Usage category, indicating the service has a high utilization rate." }
                  ],
                  outcome: [
                    "Cleaned and transformed the dataset ready for analysis.",
                    "Generated data-driven business insights regarding bike sharing user behavior.",
                    "Built an interactive dashboard using Streamlit.",
                    "Aided decision-making regarding service operations based on seasonal, time, and weather patterns.",
                    "Presented easy-to-understand visualizations for stakeholders and non-technical users."
                  ],
                  linkGithub: "https://github.com/sadinal04/Analisis-Data-Bike-Sharing",
                  linkWeb: "https://sadinal04-analisis-data-bike-sharing-dashboarddashboard-l3ldkz.streamlit.app/",
                  image: "/projects/bike-sharing.jpeg"
                },
          {
                  id: "transportation-risk-prediction",
                  title: "Multi-Task CNN for Transportation Risk Prediction",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Computer Vision, Intelligent Transportation",
                  shortDesc: "A Deep Learning model to predict driving risks based on weather and visibility.",
                  tags: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV", "NumPy"],
                  fullDesc: "Developed a Multi-Task CNN model to predict driving risk levels in real-time based on weather conditions and visibility. The model was optimized for embedded devices with a CPU inference time under 70 ms and an accuracy of approximately 96%.",
                  linkNotebook: "https://drive.google.com/file/d/1jmjjjHamfHUu7UhB1mmp8jgJK8NFZUCJ/view",
                  image: "/projects/transportation-risk.jpeg"
                },
          {
                  id: "agriscan-ai",
                  title: "AgriScan: AI-Powered Plant Disease Detection",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Agriculture AI, Computer Vision",
                  shortDesc: "A Streamlit-based AI system for detecting plant diseases.",
                  tags: ["Python", "TensorFlow", "Keras", "ResNet50", "Transfer Learning", "Streamlit", "OpenCV"],
                  fullDesc: "Developed a plant disease detection system using ResNet transfer learning. The model achieved an accuracy of around 99% and was implemented into a Streamlit-based web application for real-time predictions. This was my capstone project at Coding Camp Powered by DBS and Dicoding Indonesia 2025, where my role was Machine Learning Engineer.",
                  linkGithub: "https://github.com/sadinal04/AgriScan-ML-CapstoneProject",
                  image: "/projects/agriscan.jpeg"
                },
          {
                  id: "predictive-analytics",
                  title: "Predictive Analytics for Data-Driven Insights",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Machine Learning, Predictive Analytics",
                  shortDesc: "A Machine Learning pipeline for data analysis and predictions.",
                  tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
                  fullDesc: "Developed a full data science pipeline starting from preprocessing, exploratory data analysis, and feature engineering to training Machine Learning models and evaluating performance, aimed at generating data-driven insights and predictions.",
                  linkGithub: "https://github.com/sadinal04/Predictive-Analytics",
                  image: "/projects/predictive-analytics.jpeg"
                },
          {
                  id: "plnalyze",
                  title: "Data Scientist Intern @ PT PLN (Persero)",
                  category: "Data & AI Solution",
                  year: "2025",
                  domain: "Predictive Analytics, Forecasting",
                  shortDesc: "An analytics platform to predict IP-VPN service disruption resolution times for PLN.",
                  tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "Random Forest", "Linear Regression", "FastAPI", "Docker", "PostgreSQL", "Jupyter Notebook"],
                  fullDesc: "Contributed to the development of a Machine Learning-based forecasting system to predict IP-VPN service disruption resolution times using historical operational data (2023–2025). The project focused on transforming raw operational data into predictive insights through preprocessing, feature engineering, model development, evaluation, dashboard integration, and automated retraining pipelines to support operational planning and decision-making.",
                  metrics: [
                    { label: "Duration", value: "2 Months (Aug - Sep 2025)" },
                    { label: "Historical Data", value: "2023–2025 Operational Records" },
                    { label: "ML Models", value: "XGBoost, Random Forest, Linear Regression" },
                    { label: "Forecast Horizon", value: "4 Weeks Ahead" },
                    { label: "Cleaned Dataset", value: "2,457 Records" },
                    { label: "Deliverables", value: "Forecasting System, Dashboard, Automated Retraining Pipeline" }
                  ],
                  sections: [
                    {
                      title: "Highlights",
                      list: [
                        "Processed and consolidated historical IP-VPN service disruption data from multiple Excel sources (2023–2025).",
                        "Built automated data loading and merging pipelines capable of handling inconsistent sheet structures and headers.",
                        "Cleaned, validated, and standardized operational datasets for Machine Learning workflows.",
                        "Conducted exploratory data analysis to identify missing values, outliers, and data inconsistencies.",
                        "Engineered temporal features (week, month, year) and lag features for time-series forecasting models.",
                        "Produced a production-ready dataset containing 2,457 cleaned records.",
                        "Developed forecasting models comparing multiple regression algorithms (XGBoost, Random Forest, Linear Regression).",
                        "Generated operational forecasts for the next 4 weeks to support maintenance planning.",
                        "Designed an interactive analytics dashboard for monitoring forecasting results.",
                        "Implemented automated data upload, preprocessing, and model retraining workflows with Machine Learning pipelines."
                      ]
                    },
                    {
                      title: "Machine Learning Workflow",
                      list: [
                        "Raw Operational Data → Data Collection → Data Cleaning",
                        "Exploratory Data Analysis → Feature Engineering",
                        "Model Development → Model Evaluation (MAE & MAPE)",
                        "Forecasting (4 Weeks Ahead) → Dashboard",
                        "Automated Retraining → Deployment"
                      ]
                    },
                    {
                      title: "Responsibilities",
                      list: [
                        "Data Collection, Cleaning, and Exploratory Data Analysis",
                        "Feature Engineering & Machine Learning Modeling",
                        "Forecasting & Model Evaluation",
                        "Dashboard Development & Pipeline Automation",
                        "Data Visualization & Technical Documentation"
                      ]
                    }
                  ],
                  image: "/projects/plnalyze.png",
                  images: [
                    "/projects/plnalyze.png",
                    "/projects/pln-dashboard.png"
                  ]
                },
          {
                  id: "petcare-search",
                  title: "PetCare Search Engine",
                  category: "Web Development",
                  year: "2024",
                  domain: "Information Retrieval System",
                  shortDesc: "An information search engine for animal health using Indonesian NLP.",
                  tags: ["Python", "Flask", "HTML", "CSS", "JavaScript", "TF-IDF", "Cosine Similarity", "Jaccard Similarity", "Sastrawi"],
                  fullDesc: "Developed a Flask-based search engine using TF-IDF, Cosine Similarity, and Jaccard Similarity, with Indonesian NLP preprocessing using Sastrawi, along with ranking and pagination features.",
                  linkGithub: "https://github.com/sadinal04/PetCareSearchEngine-Kelompok13",
                  image: "/projects/petcare-search.jpeg"
                },
          {
                  id: "youtube-comment-summarizer",
                  title: "YouTube Comment Summarizer using Fine-Tuned IndoT5",
                  category: "Data & AI Solution",
                  year: "2024",
                  domain: "Natural Language Processing",
                  shortDesc: "An Indonesian YouTube comment summarization system using a fine-tuned IndoT5 model.",
                  tags: ["Python", "PyTorch", "Hugging Face Transformers", "IndoT5", "Fine-Tuning", "YouTube Data API", "Pandas"],
                  fullDesc: "Developed an automated system to summarize Indonesian YouTube video comments using a fine-tuned `cahya/t5-base-indonesian-summarization-cased` model on a dataset scraped from YouTube comments. The system encompasses data collection, preprocessing, model fine-tuning, and inference to produce concise and informative summaries.",
                  linkGithub: "https://github.com/sadinal04/youtubeCommentSummarize",
                  image: "/projects/youtube-comment-summarizer.jpeg"
                }
        ]
};

export const getPortfolioData = (lang: Language) => {
  return lang === 'id' ? portfolioDataID : portfolioDataEN; 
};
