// Idempotent seed: sadece bos tablolari doldurur, mevcut veriye dokunmaz.
// Docker entrypoint her acilista calistirir; ikinci calistirmada no-op olur.
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const J = (arr) => JSON.stringify(arr);

const projects = [
  {
    slug: 'opca',
    titleTr: 'OpCa – Mobil Parazit Tanı Sistemi',
    titleEn: 'OpCa – Mobile Parasite Diagnosis System',
    descTr:
      'Telefona takılan Smart Micro Optics mercek ile köpek dışkısındaki parazitleri (Neosporosis, Echinococcosis, Coenurosis) yapay zeka destekli olarak tanıyabilen mobil uygulama. iOS uygulaması, admin paneli ve backend altyapısı ile komple bir sağlık teknolojisi çözümü.',
    descEn:
      'A mobile app that identifies parasites (Neosporosis, Echinococcosis, Coenurosis) in canine fecal samples with AI, using a Smart Micro Optics lens attached to the phone. A complete health-tech solution with an iOS app, admin panel and backend.',
    technologies: J(['Swift', 'SwiftUI', 'CoreML', 'Vision', 'Node.js', 'Express', 'MongoDB', 'React', 'TypeScript']),
    githubUrl: 'https://github.com/ihoflaz/OpCa',
    icon: 'Smartphone',
    accent: 'cyan',
    featured: true
  },
  {
    slug: 'teknofest-wireless',
    titleTr: 'TEKNOFEST Kablosuz Haberleşme Sistemi',
    titleEn: 'TEKNOFEST Wireless Communication System',
    descTr:
      'Adaptif modülasyon (QPSK/16-QAM/64-QAM/OFDM) ve frekans atlama kullanan yazılım tanımlı iletişim sistemi. Afet bölgelerinde güvenli haberleşme için geliştirildi.',
    descEn:
      'Software-defined communication system using adaptive modulation (QPSK/16-QAM/64-QAM/OFDM) and frequency hopping. Built for secure communication in disaster zones.',
    technologies: J(['Python', 'GNU Radio', 'NumPy', 'CNN', 'HackRF One', 'SX1280 LoRa', 'ESP32']),
    githubUrl: 'https://github.com/ihoflaz/teknofest-wireless',
    icon: 'Radio',
    accent: 'orange',
    featured: true
  },
  {
    slug: 'sara-safe-range',
    titleTr: 'Sa-Ra (Safe-Range) – Altyapısız İletişim Ağı',
    titleEn: 'Sa-Ra (Safe-Range) – Infrastructure-Free Communication',
    descTr:
      'Kalabalık bölgelerde internet olmadan Bluetooth Low Energy (BLE) üzerinden grup iletişimini sağlayan mobil uygulama. Afet durumları için kritik iletişim çözümü.',
    descEn:
      'Mobile app enabling group communication over Bluetooth Low Energy (BLE) without internet access in crowded areas. A critical communication solution for disaster scenarios.',
    technologies: J(['Swift', 'SwiftUI', 'CoreBluetooth', 'PostgreSQL', 'Firebase', 'JWT', 'BLE']),
    githubUrl: 'https://github.com/ihoflaz/frontend-sa-ra',
    icon: 'Bluetooth',
    accent: 'blue',
    featured: true
  },
  {
    slug: 'pharmora',
    titleTr: 'Pharmora – Eczane Stok Yönetimi',
    titleEn: 'Pharmora – Pharmacy Stock Management',
    descTr:
      'Eczaneler arası ilaç alışverişi yapılmasını sağlayan mobil uygulama ve backend sistemi. Stok takibi, sipariş yönetimi ve eczaneler arası network.',
    descEn:
      'Mobile app and backend enabling medicine exchange between pharmacies. Stock tracking, order management and an inter-pharmacy network.',
    technologies: J(['Swift', 'SwiftUI', 'MongoDB', 'Node.js', 'Express.js', 'JWT', 'REST API']),
    githubUrl: 'https://github.com/ihoflaz/pharmora',
    icon: 'Pill',
    accent: 'emerald',
    featured: true
  },
  {
    slug: 'endulus-travel',
    titleTr: 'Endülüs Travel – Turizm Platformu',
    titleEn: 'Endülüs Travel – Tourism Platform',
    descTr:
      'Turizm acentesi için geliştirilen modern web sitesi. Online rezervasyon sistemi, tur yönetimi ve müşteri portalı özellikleri ile full-stack bir turizm çözümü.',
    descEn:
      'Modern website built for a travel agency. A full-stack tourism solution with online reservations, tour management and a customer portal.',
    technologies: J(['React', 'Next.js', 'Tailwind CSS', 'Strapi CMS', 'PostgreSQL', 'Stripe API']),
    githubUrl: 'https://github.com/ihoflaz/endulus-travel',
    liveUrl: 'https://endulustravel.com',
    icon: 'MapPin',
    accent: 'cyan',
    featured: true
  },
  {
    slug: 'eguven-admin',
    titleTr: 'E-Güven Admin Dashboard & Web Scraping',
    titleEn: 'E-Güven Admin Dashboard & Web Scraping',
    descTr:
      'E-imza yönetimi için kapsamlı admin paneli ve web scraping sistemi. Gerçek zamanlı veri işleme, raporlama ve otomatik veri toplama özellikleri içeriyor.',
    descEn:
      'Comprehensive admin panel and web-scraping system for e-signature management. Real-time data processing, reporting and automated data collection.',
    technologies: J(['React', 'Node.js', 'Puppeteer', 'Cheerio', 'MongoDB', 'Chart.js', 'Material-UI']),
    githubUrl: 'https://github.com/ihoflaz/eguven_adminDashboard',
    icon: 'Shield',
    accent: 'amber',
    featured: true
  },
  {
    slug: 'emotion-analysis',
    titleTr: 'Görüntü ve Ses ile Duygu Analizi',
    titleEn: 'Emotion Analysis from Image & Audio',
    descTr:
      'Yaşa ve duygu durumuna göre ses analizinden duygu sınıflandırması yapan AI modeli. MFCC özellik çıkarımı ve derin öğrenme ile yüksek doğruluk.',
    descEn:
      'AI model classifying emotions from audio by age and emotional state. High accuracy with MFCC feature extraction and deep learning.',
    technologies: J(['Python', 'Librosa', 'TensorFlow', 'Keras', 'Scikit-learn', 'Pandas']),
    githubUrl: 'https://github.com/ihoflaz/emotion-analysis',
    icon: 'Brain',
    accent: 'violet'
  },
  {
    slug: 'stock-video-api',
    titleTr: 'Stock Video API Platformu',
    titleEn: 'Stock Video API Platform',
    descTr:
      'Video içerik yönetimi için full-stack platform. RESTful API mimarisi ile komple bir video stok yönetim sistemi.',
    descEn:
      'Full-stack platform for video content management. A complete stock-video system built on a RESTful API architecture.',
    technologies: J(['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'FFmpeg', 'AWS S3']),
    githubUrl: 'https://github.com/ihoflaz/stock-video-api',
    icon: 'Video',
    accent: 'pink'
  },
  {
    slug: 'turkce-llm',
    titleTr: 'Türkçe LLM Geliştirme',
    titleEn: 'Turkish LLM Development',
    descTr:
      'Türkçe verilerle LLM eğitme projesi. LoRA fine-tuning, özel tokenizer ve Türkçe dil modeli geliştirme çalışmaları.',
    descEn:
      'Training an LLM on Turkish data. LoRA fine-tuning, custom tokenizer work and Turkish language model development.',
    technologies: J(['Python', 'PyTorch', 'Transformers', 'LoRA', 'CUDA']),
    githubUrl: 'https://github.com/ihoflaz/turkce-llm',
    icon: 'Bot',
    accent: 'violet'
  },
  {
    slug: 'hand-gesture',
    titleTr: 'El Hareketi Tanıma – PyQt5',
    titleEn: 'Hand Gesture Recognition – PyQt5',
    descTr:
      'Kamera ile el hareketlerini tanıyarak bilgisayar kısayollarını tetikleyen sistem. MediaPipe ve OpenCV ile gerçek zamanlı el takibi.',
    descEn:
      'System that triggers computer shortcuts by recognizing hand gestures via camera. Real-time hand tracking with MediaPipe and OpenCV.',
    technologies: J(['Python', 'OpenCV', 'MediaPipe', 'PyQt5', 'NumPy']),
    githubUrl: 'https://github.com/ihoflaz/hand-gesture-recognition',
    icon: 'Hand',
    accent: 'blue'
  },
  {
    slug: 'ios-image-ai',
    titleTr: 'iOS Görüntü İşleme + AI',
    titleEn: 'iOS Image Processing + AI',
    descTr:
      'Kamera ile gerçek zamanlı görüntü işleme yapan ve AI modeliyle sınıflandırma yapan iOS uygulaması. CoreML ve Vision Framework entegrasyonu.',
    descEn:
      'iOS app performing real-time camera image processing and AI classification. CoreML and Vision Framework integration.',
    technologies: J(['Swift 6', 'SwiftUI', 'CoreML', 'Vision', 'CreateML']),
    githubUrl: 'https://github.com/ihoflaz/ios-image-ai',
    icon: 'Eye',
    accent: 'emerald'
  },
  {
    slug: 'f43-bootcamp',
    titleTr: 'F-43 Bootcamp Projesi',
    titleEn: 'F-43 Bootcamp Project',
    descTr:
      'Flutter/Dart ile geliştirilen açık kaynak mobil uygulama. Modern UI/UX tasarımı ve state management yapısı ile öne çıkan bir eğitim projesi.',
    descEn:
      'Open-source mobile app built with Flutter/Dart. An educational project featuring modern UI/UX design and clean state management.',
    technologies: J(['Flutter', 'Dart', 'Firebase', 'Provider', 'REST API']),
    githubUrl: 'https://github.com/ihoflaz/f_43_bootcamp',
    icon: 'Code2',
    accent: 'cyan'
  },
  {
    slug: 'blog-platform',
    titleTr: 'Blog Platformu',
    titleEn: 'Blog Platform',
    descTr:
      'Zengin metin editörü, medya desteği, URL oluşturma ve yazar yönetimi özellikleriyle detaylı bir blog platformu.',
    descEn:
      'A detailed blog platform with a rich text editor, media support, URL generation and author management.',
    technologies: J(['React', 'Express.js', 'MongoDB', 'Node.js', 'AWS S3']),
    githubUrl: 'https://github.com/ihoflaz/blog-platform',
    icon: 'FileText',
    accent: 'emerald'
  },
  {
    slug: 'swift-phone-auth',
    titleTr: 'Swift ile Telefon Doğrulamalı Giriş',
    titleEn: 'Swift Login with Phone Verification',
    descTr:
      'PostgreSQL veritabanı ve SwiftUI arayüzü ile kullanıcı giriş sistemi. Telefon numarası doğrulama ve JWT kimlik doğrulama.',
    descEn:
      'User login system with PostgreSQL and a SwiftUI interface. Phone number verification and JWT authentication.',
    technologies: J(['Swift', 'SwiftUI', 'URLSession', 'PostgreSQL', 'JWT']),
    githubUrl: 'https://github.com/ihoflaz/swift-phone-auth',
    icon: 'KeyRound',
    accent: 'rose'
  },
  {
    slug: 'swift-handwritten-digits',
    titleTr: 'Swift ile El Yazısı Rakam Tanıma',
    titleEn: 'Handwritten Digit Recognition in Swift',
    descTr:
      'Kullanıcının çizdiği rakamı sınıflandıran mobil uygulama. CoreML ve CreateML ile eğitilmiş model entegrasyonu.',
    descEn:
      'Mobile app classifying digits drawn by the user. Integrates a model trained with CoreML and CreateML.',
    technologies: J(['Swift', 'CoreML', 'SwiftUI', 'CreateML']),
    githubUrl: 'https://github.com/ihoflaz/swift-digits',
    icon: 'PenTool',
    accent: 'pink'
  },
  {
    slug: 'wokwi-microcontroller',
    titleTr: 'Wokwi Üzerinde Mikrodenetleyici Simülasyonu',
    titleEn: 'Microcontroller Simulation on Wokwi',
    descTr:
      'Gerçek donanım olmadan sanal ortamda mikrodenetleyici projesi geliştirme. LED, sensör ve motor simülasyonları ile gerçek zamanlı test.',
    descEn:
      'Developing microcontroller projects in a virtual environment without physical hardware. Real-time testing with LED, sensor and motor simulations.',
    technologies: J(['Wokwi', 'Arduino (C++)']),
    githubUrl: 'https://github.com/ihoflaz/wokwi-microcontroller',
    icon: 'Cpu',
    accent: 'amber'
  },
  {
    slug: 'sdk6800-assembly',
    titleTr: 'Assembly ile SDK6800 Üzerinde Hafıza İşlemleri',
    titleEn: 'Assembly Arithmetic & Memory on SDK6800',
    descTr:
      'SDK6800 emülatörü üzerinde 10 rastgele sayı toplayan Assembly kodu. Düşük seviyeli programlama ve bellek yönetimi.',
    descEn:
      'Assembly program summing 10 random numbers on the SDK6800 emulator. Low-level programming and memory management.',
    technologies: J(['Assembly (6800)', 'SDK6800 Emulator']),
    githubUrl: 'https://github.com/ihoflaz/sdk6800-assembly',
    icon: 'Binary',
    accent: 'blue'
  },
  {
    slug: 'java-exception',
    titleTr: 'Java Exception Handling Çalışmaları',
    titleEn: 'Java Exception Handling Practice',
    descTr:
      "Java'daki hata yönetim mekanizmalarını deneyimleyerek öğrenilen küçük uygulamalar. Try-Catch blokları ve özel Exception sınıfları.",
    descEn:
      'Small applications exploring Java error-handling mechanisms. Try-catch blocks and custom exception classes.',
    technologies: J(['Java SE']),
    githubUrl: 'https://github.com/ihoflaz/java-exception-handling',
    icon: 'Coffee',
    accent: 'orange'
  },
  {
    slug: 'hashcat-password',
    titleTr: 'Hashcat ile Parola Güvenliği Testleri',
    titleEn: 'Password Security Tests with Hashcat',
    descTr:
      'Hashcat üzerinde parola çözümleme testleri ve parola veri setleriyle çalışma. Güvenlik araştırmaları kapsamında yapılan çalışmalar.',
    descEn:
      'Password recovery tests with Hashcat and password datasets, carried out as part of security research.',
    technologies: J(['Hashcat', 'Wordlists']),
    githubUrl: 'https://github.com/ihoflaz/hashcat-tests',
    icon: 'Lock',
    accent: 'rose'
  }
];

const experiences = [
  {
    titleTr: 'Gömülü Kablosuz Sistemler Mühendisi',
    titleEn: 'Embedded Wireless Systems Engineer',
    company: 'TEKNOFEST Kablosuz Haberleşme',
    dateTr: '02.2025 – Günümüz',
    dateEn: '02.2025 – Present',
    descTr:
      'Afet bölgeleri ve askeri kullanım için tasarlanan, LoRa SX1280 modüllerini frekans atlama algoritmaları ve AES şifreli mesajlaşma ile entegre eden dayanıklı uzun menzilli iletişim sistemi (Safe-Range) geliştirdim. SDR (HackRF One) ile anti-jamming algılama ve kullanıcı arayüzü için mobil BLE uygulaması geliştirdim.',
    descEn:
      'Co-developed Safe-Range, a resilient long-range communication system for disaster zones and military use, integrating LoRa SX1280 modules with frequency-hopping algorithms and AES-encrypted messaging. Implemented anti-jamming detection via SDR (HackRF One) and a mobile BLE app for the user interface.',
    technologies: J(['ESP32', 'LoRa SX1280', 'BLE', 'HackRF One', 'AES-128', 'Embedded C', 'Python'])
  },
  {
    titleTr: 'Yapay Zeka Araştırmacısı & Mobil Geliştirici',
    titleEn: 'AI Researcher & Mobile Developer',
    company: 'TÜBİTAK 2209-B Projesi',
    dateTr: '01.2024 – 06.2025',
    dateEn: '01.2024 – 06.2025',
    descTr:
      'Akıllı telefon mikroskopisi ve CNN tabanlı derin öğrenme kullanarak köpek dışkı görüntülerinden paraziter hastalıkları tespit eden mobil yapay zeka sistemi geliştirdim. DIPLE lenslerle veteriner ortamlarında saha testleri yapıldı.',
    descEn:
      'Developed a mobile AI-powered system detecting parasitic diseases from canine fecal images using smartphone microscopy and CNN-based deep learning. Field-tested with DIPLE lenses in veterinary environments.',
    technologies: J(['Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'CNN', 'DIPLE Optics'])
  },
  {
    titleTr: 'Frontend Geliştirici',
    titleEn: 'Frontend Developer',
    company: 'Coware',
    dateTr: '07.2023 – 11.2023',
    dateEn: '07.2023 – 11.2023',
    descTr: 'Deprem uyarı cihazlarını yönetmek için kullanılan admin panelinin frontend geliştirmesini yaptım.',
    descEn: 'Built the frontend of an admin panel used to manage earthquake warning devices.',
    technologies: J(['React', 'TypeScript', 'Material-UI', 'Redux'])
  },
  {
    titleTr: 'FullStack Geliştirici',
    titleEn: 'FullStack Developer',
    company: 'EtrSoft',
    dateTr: '06.2023 – 10.2023',
    dateEn: '06.2023 – 10.2023',
    descTr:
      'E-imza siparişlerini yönetmek, bayi ortaklıklarını kolaylaştırmak ve bayi-kullanıcı ilişkilerini denetlemek için admin panelli otomatik bir web uygulaması geliştirdim.',
    descEn:
      'Developed an automated web application with an admin panel for managing e-signature orders, dealer partnerships and dealer-user relationships.',
    technologies: J(['React', 'Next.js', 'Material-UI', 'Express.js', 'BullJS', 'Prisma', 'IIS'])
  },
  {
    titleTr: 'Python Geliştirici & Sistem Yöneticisi',
    titleEn: 'Python Developer & System Admin',
    company: 'Hajans Yazılım ve Arge',
    dateTr: '07.2022 – 04.2023',
    dateEn: '07.2022 – 04.2023',
    descTr:
      'Bulut tabanlı ERP projesinde hem ERP sistem yöneticisi hem de Python geliştirici olarak çalıştım; şirket gereksinimlerine göre geliştirme ve kurulumlar yaptım.',
    descEn:
      'Worked as both ERP system administrator and Python developer on a cloud-based ERP project, delivering development and deployments per company requirements.',
    technologies: J(['Python', 'Odoo', 'PostgreSQL', 'Docker'])
  },
  {
    titleTr: 'Frontend Geliştirici',
    titleEn: 'Frontend Developer',
    company: 'Hizmet Teknik',
    dateTr: '06.2021 – 07.2022',
    dateEn: '06.2021 – 07.2022',
    descTr:
      "Drupal ile geliştirilen E-Ticaret Altyapısı projesinde Frontend Developer olarak görev aldım; şirketin ihtiyaçlarına göre çeşitli teknolojilerle çalıştım.",
    descEn:
      'Worked as a Frontend Developer on an e-commerce infrastructure project built with Drupal, using various technologies based on company needs.',
    technologies: J(['HTML', 'CSS', 'JavaScript', 'jQuery', 'Bootstrap', 'Drupal'])
  }
];

const skills = [
  ['frontend', ['HTML/CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Material-UI', 'Bootstrap', 'jQuery', 'Chart.js', 'Three.js']],
  ['backend', ['Node.js', 'Express.js', 'Python', 'FastAPI', 'Odoo', 'PHP', 'Drupal', 'REST API', 'GraphQL', 'JWT']],
  ['mobile', ['Swift', 'SwiftUI', 'CoreML', 'CoreBluetooth', 'Flutter', 'Dart', 'React Native', 'iOS Development']],
  ['database', ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Prisma ORM', 'Strapi CMS']],
  ['tools', ['Git', 'Docker', 'Nginx', 'IIS', 'AWS', 'Vercel', 'CI/CD', 'Postman', 'Xcode']],
  ['ai', ['TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'OpenCV', 'MediaPipe', 'Pandas', 'NumPy', 'Librosa', 'Embedded C', 'ESP32', 'LoRa', 'BLE', 'GNU Radio', 'HackRF One', 'FFmpeg', 'Puppeteer', 'Assembly', 'Java']]
];

const websites = [
  'endulustravel.com',
  'erginsoyinsaat.com',
  'sewengrup.com',
  'mypolimer.com.tr',
  'admin.opca.com',
  'admin.sara.com',
  'campusintifada.com',
  'mariescarf.com',
  'ihoflaz.com'
];

const settings = {
  'personal.name': 'İbrahim Hulusi Oflaz',
  'personal.titleTr': 'Yazılım Geliştirici',
  'personal.titleEn': 'Software Developer',
  'personal.email': 'info@ihoflaz.com',
  'personal.phone': '+90 532 427 0449',
  'personal.locationTr': 'İstanbul, Türkiye',
  'personal.locationEn': 'Istanbul, Turkey',
  'personal.github': 'ihoflaz',
  'personal.linkedin': 'ihoflaz',
  'hero.taglineTr':
    "5 yılı aşkın süredir web, mobil, yapay zeka ve gömülü sistemler üzerine üretiyorum. \"Nasıl çalışır?\" kadar \"Nasıl daha verimli çalışır?\" sorusunu da önemsiyorum.",
  'hero.taglineEn':
    'Building web, mobile, AI and embedded systems for 5+ years. I care about "how can it work more efficiently?" as much as "how does it work?".',
  'about.bioTr':
    'Yaklaşık 5 yıldır yazılım geliştirme alanında çeşitli projelerde çalışıyorum. Yenilikçi teknolojileri öğrenmek ve kullanmak beni her zaman heyecanlandırıyor. Frontend’den gömülü sistemlere, mobil uygulamalardan yapay zeka araştırmalarına uzanan geniş bir yelpazede üretiyorum. TÜBİTAK destekli yapay zeka projesi ve TEKNOFEST kablosuz haberleşme yarışması gibi Ar-Ge yoğun projelerde yer aldım.',
  'about.bioEn':
    'I have been working in software development for about 5 years. Learning and using innovative technologies always excites me. My work spans a wide range from frontend to embedded systems, and from mobile apps to AI research — including an AI project funded by TÜBİTAK and the TEKNOFEST wireless communication competition.',
  'education.university': 'Fırat Üniversitesi',
  'education.degreeTr': 'Yazılım Mühendisliği',
  'education.degreeEn': 'Software Engineering',
  'education.date': '2023 – 2026',
  'about.languages': J([
    { tr: 'Türkçe', en: 'Turkish', levelTr: 'Ana Dil', levelEn: 'Native' },
    { tr: 'İngilizce', en: 'English', levelTr: 'B1', levelEn: 'B1' }
  ]),
  'seo.siteUrl': process.env.NEXT_PUBLIC_SITE_URL || 'https://ihoflaz.com',
  'seo.titleTr': 'İbrahim Hulusi Oflaz | Yazılım Geliştirici',
  'seo.titleEn': 'İbrahim Hulusi Oflaz | Software Developer',
  'seo.descTr':
    'Web, mobil, yapay zeka ve gömülü sistemler geliştiren yazılım geliştirici. Projeler, deneyim ve açık kaynak çalışmaları.',
  'seo.descEn':
    'Software developer building web, mobile, AI and embedded systems. Projects, experience and open-source work.',
  'seo.keywords':
    'İbrahim Hulusi Oflaz, ihoflaz, yazılım geliştirici, software developer, full stack, iOS, yapay zeka, AI, embedded, İstanbul',
  'seo.ogImage': '',
  'analytics.gaId': '',
  'analytics.gtmId': '',
  'analytics.metaPixelId': '',
  'analytics.yandexMetricaId': '',
  'analytics.hotjarId': '',
  'analytics.clarityId': '',
  'verify.google': '',
  'verify.bing': '',
  'verify.yandex': '',
  'github.username': 'ihoflaz',
  'github.token': '',
  'github.repoCount': '6',
  'github.excludeForks': '1'
};

async function main() {
  // Admin kullanıcı: hiç kullanıcı yoksa env'den oluştur
  const userCount = await prisma.user.count();
  if (userCount === 0) {
    const email = process.env.ADMIN_EMAIL || 'admin@ihoflaz.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.create({ data: { email, passwordHash } });
    console.log(`[seed] Admin kullanıcı oluşturuldu: ${email}`);
  }

  const settingCount = await prisma.setting.count();
  if (settingCount === 0) {
    await prisma.setting.createMany({
      data: Object.entries(settings).map(([key, value]) => ({ key, value }))
    });
    console.log(`[seed] ${Object.keys(settings).length} ayar eklendi`);
  }

  const projectCount = await prisma.project.count();
  if (projectCount === 0) {
    let order = 0;
    for (const p of projects) {
      await prisma.project.create({ data: { ...p, order: order++ } });
    }
    console.log(`[seed] ${projects.length} proje eklendi`);
  }

  const expCount = await prisma.experience.count();
  if (expCount === 0) {
    let order = 0;
    for (const e of experiences) {
      await prisma.experience.create({ data: { ...e, order: order++ } });
    }
    console.log(`[seed] ${experiences.length} deneyim eklendi`);
  }

  const skillCount = await prisma.skill.count();
  if (skillCount === 0) {
    let order = 0;
    const data = [];
    for (const [category, names] of skills) {
      for (const name of names) data.push({ name, category, order: order++ });
    }
    await prisma.skill.createMany({ data });
    console.log(`[seed] ${data.length} yetenek eklendi`);
  }

  const siteCount = await prisma.website.count();
  if (siteCount === 0) {
    await prisma.website.createMany({
      data: websites.map((url, i) => ({ url, order: i }))
    });
    console.log(`[seed] ${websites.length} site eklendi`);
  }

  console.log('[seed] Tamamlandı');
}

main()
  .catch((e) => {
    console.error('[seed] Hata:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
