import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const translations = {
  en: {
    // Navbar
    nav: {
      home: 'Home',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
      resume: 'Resume',
      letsTalk: "Let's Talk",
      navigation: 'Navigation',
      downloadResume: 'Download Resume',
    },
    // Home
    home: {
      welcome: 'Welcome to my portfolio',
      availableFor: 'Available for',
      freelanceWork: 'Freelance Work',
      greeting: "Hi, I'm",
      name: 'Worku Teshome',
      intro: 'A passionate Full Stack Developer with expertise in building modern web applications. I specialize in creating scalable, user-friendly solutions using cutting-edge technologies like React, Node.js, and cloud platforms. With a focus on clean code and exceptional user experiences, I transform ideas into powerful digital products.',
      headline1: 'Building digital',
      headline2: 'experiences',
      tagline: 'Turning complex problems into elegant solutions through innovative development and design.',
      viewWork: 'View Work',
      downloadCV: 'Download CV',
      yearsExp: 'Years Experience',
      projectsBuilt: 'Projects Built',
      dedication: 'Dedication',
    },
    // Skills
    skills: {
      sectionTitle: 'Skills & Technologies',
      heading: 'Core',
      headingGradient: 'Technologies',
      description: 'Building modern, scalable, and high-performance applications with the tools and frameworks I trust most.',
      frontend: 'Frontend',
      backend: 'Backend',
      toolsDesign: 'Tools & Design',
    },
    // Experience
    experience: {
      sectionTitle: 'Career Path',
      heading: 'Professional',
      headingGradient: 'Experience',
      description: 'A timeline of my career growth, achievements, and key contributions',
      present: 'Present',
      achievements: 'Key Achievements',
      current: 'Current',
      experiences: [
        {
          role: 'Senior Full Stack Developer',
          company: 'Tech Solutions Inc.',
          period: '2023 - Present',
          description: 'Led a team of 4 developers to build a modern SaaS platform. Migrated legacy infrastructure to a scalable Next.js and Node.js microservices architecture, improving overall performance by 40%. Implemented CI/CD pipelines and established coding standards.',
          achievements: ['40% performance improvement', 'Led team of 4 developers', 'Microservices architecture']
        },
        {
          role: 'Frontend Engineer',
          company: 'Creative Studio',
          period: '2022 - 2023',
          description: 'Developed interactive web experiences and marketing sites for high-profile clients using React, Three.js, and GSAP. Ensured pixel-perfect designs and deep accessibility compliance. Collaborated with design team to create award-winning digital experiences.',
          achievements: ['Award-winning designs', '100% accessibility compliance', 'Interactive 3D experiences']
        },
        {
          role: 'Junior Web Developer',
          company: 'StartUp Hub',
          period: '2021 - 2022',
          description: 'Assisted in the development of various internal tools and client-facing dashboards. Gained strong foundational skills in JavaScript, REST APIs, and responsive CSS. Contributed to the development of 5+ successful client projects.',
          achievements: ['5+ client projects', 'REST API integration', 'Responsive design expertise']
        }
      ]
    },
    // Projects
    projects: {
      sectionTitle: 'Featured Projects',
      heading: 'Featured',
      headingGradient: 'Work',
      description: 'A showcase of my recent projects, experiments, and creative solutions',
      viewProject: 'View Project',
      viewCode: 'View Code',
      demo: 'Demo',
      code: 'Code',
      techStack: 'Tech Stack',
      buildSomething: "Let's Build Something Amazing",
      fallbackTitle: 'Your First Project',
      fallbackSubtitle: 'Add from Admin',
      fallbackDescription: 'Go to /admin to add your projects. You can import from GitHub or add manually with title, description, images, and more!',
    },
    // Contact
    contact: {
      sectionTitle: 'Get In Touch',
      heading: 'Let\'s build',
      headingGradient: 'something great.',
      description: 'I\'m available for freelance work and open to new opportunities. Let\'s discuss your next project!',
      name: 'Full Name',
      namePlaceholder: 'John Doe',
      email: 'Email Address',
      emailPlaceholder: 'john@example.com',
      message: 'Project Details',
      messagePlaceholder: 'Tell me about your project, timeline, and budget...',
      sendMessage: 'Send Message',
      sending: 'Sending...',
      connectWith: 'Follow me',
      quickContact: 'Quick Actions',
      sendEmail: 'Send Email',
      downloadCV: 'Download CV',
      successMessage: 'Message sent successfully! I\'ll get back to you soon.',
      errorMessage: 'Failed to send message. Please try again.',
      labels: {
        email: 'Email',
        telegram: 'Telegram',
        whatsapp: 'WhatsApp',
        location: 'Location'
      },
      formHeading: 'Send me a message',
      formSubtitle: 'I\'ll get back to you within 24 hours',
      required: '*'
    },
  },
  om: {
    // Navbar
    nav: {
      home: 'Mana',
      skills: 'Dandeettii',
      experience: 'Muuxannoo',
      projects: 'Pirojektii',
      contact: 'Quunnamtii',
      resume: 'Walfakkeessaa',
      letsTalk: 'Haa Haasofnu',
      navigation: 'Navigeeshinii',
      downloadResume: 'Walfakkeessaa Buufadhu',
    },
    // Home
    home: {
      welcome: 'Baga Gara Portfolio Koo Dhuftan!',
      availableFor: 'Qophii dha',
      freelanceWork: 'Hojii Bilisaa',
      greeting: 'Akkam, Ani',
      name: 'Worku Teshome',
      intro: 'Ani barataa Software Engineering fi Full Stack Developer ta\'uuf tattaafataa jiru, akkasumas teeknooloojii fi misooma application weebii irratti fedhii guddaa qabuudha. React.js, Node.js fi MySQL fayyadamuun application weebii ammayyaa, saffisaa, nageenya qabuufi salphaatti itti fayyadamuun danda\'amu ijaaruuf nan hojjedha. Kaayyoon koo rakkoolee jireenya dhugaa teeknooloojii fayyadamuun furuu, koodii qulqulluu barreessuu, fi furmaata dijitaalaa bu\'a qabeessa ta\'e uumuudha. Yeroo hunda ogummaa koo guddisuu, teeknooloojii haaraa barachuu, akkasumas pirojektoota kalaqaa fi hawaasa fayyadan irratti hojjechuuf nan carraaqa. Yaada gara furmaata dijitaalaatti jijjiiruun hojii koo isa guddaadha! 🚀',
      headline1: 'Dijitaalii',
      headline2: 'Muuxannoo ijaaruu',
      tagline: 'Rakkoolee walxaxaa gara furmaata bareedaatti jijjiiruudhaan misoomsa kalaqaa.',
      viewWork: 'Hojii Ilaali',
      downloadCV: 'CV Buufadhu',
      yearsExp: 'Waggaa Muuxannoo',
      projectsBuilt: 'Pirojektii Ijaarame',
      dedication: 'Kennumsaa',
    },
    // Skills
    skills: {
      sectionTitle: 'Dandeettii & Teknooloojii',
      heading: 'Teknooloojii',
      headingGradient: 'Bu\'uuraa',
      description: 'Meeshaalee teknooloojii koo kan aplikeeshinoota ammayyaa, bal\'ataa fi raawwii gaarii qaban ijaaruuf',
      frontend: 'Frontend',
      backend: 'Backend',
      toolsDesign: 'Meeshaalee & Dizaayinii',
    },
    // Experience
    experience: {
      sectionTitle: 'Karaa Hojii',
      heading: 'Muuxannoo',
      headingGradient: 'Ogummaa',
      description: 'Sararaa imala hojii koo, guddina, milkaa\'ina fi gumaacha ijoo',
      present: 'Ammaa',
      achievements: 'Milkaa\'ina Ijoo',
      current: 'Yeroo Ammaa',
      experiences: [
        {
          role: 'Misoomaa Full Stack Olaanaa',
          company: 'Tech Solutions Inc.',
          period: '2023 - Ammaa',
          description: 'Garee misoomtota 4 hoogganee waltajjii SaaS ammayyaa ijaare. Bu\'uuraalee durii gara arkitektarii tajaajila micro Next.js fi Node.js bal\'ataa jijjiiruudhaan raawwii waliigalaa 40%n fooyyesse. Maddisiisa CI/CD hojiirra oolchee ulaagaalee koodii hundeesse.',
          achievements: ['Fooyyessuu raawwii 40%', 'Garee misoomtota 4 hoogganuu', 'Arkitektarii microservices']
        },
        {
          role: 'Injinara Frontend',
          company: 'Creative Studio',
          period: '2022 - 2023',
          description: 'Muuxannoo weebii wal-qunnamtii fi marsariitii gabaa maamiltoota bebeekamoo ta\'aniif React, Three.js fi GSAP fayyadamuun misoome. Dizaayinii pixel-perfect fi akkaataa argachuu ni danda\'u guutuudhaan mirkaneesse. Garee dizaayinii waliin ta\'uudhaan muuxannoo dijitaalaa badhaasa mo\'ate uume.',
          achievements: ['Dizaayinii badhaasa mo\'ate', 'Akkaataa argachuu 100%', 'Muuxannoo 3D wal-qunnamtii']
        },
        {
          role: 'Misoomaa Weebii Jalqabaa',
          company: 'StartUp Hub',
          period: '2021 - 2022',
          description: 'Meeshaalee keessoo adda addaa fi dashboard maamiltoota ilaalan misoomsuu keessatti gargaare. Dandeettii bu\'uuraa cimaa JavaScript, REST APIs fi CSS deebii kennu keessatti argadhe. Pirojektii maamiltoota milkaa\'oo 5+ misoomsuutti hirmaadhe.',
          achievements: ['Pirojektii maamilaa 5+', 'Walitti makamuu REST API', 'Ogummaa dizaayinii deebii kennu']
        }
      ]
    },
    // Projects
    projects: {
      sectionTitle: 'Pirojektii Adda',
      heading: 'Pirojektii',
      headingGradient: 'Adda',
      description: 'Agarsiisa pirojektii, yaalii fi furmaata kalaqaa koo dhiheenya kana',
      viewProject: 'Pirojektii Ilaali',
      viewCode: 'Koodii Ilaali',
      demo: 'Agarsiisa',
      code: 'Koodii',
      techStack: 'Teknooloojii Fayyadame',
      buildSomething: 'Waliin Waan Ajaa\'ibsiisaa Haa Ijaarru',
      fallbackTitle: 'Pirojektii Jalqabaa Keessan',
      fallbackSubtitle: 'Dhaabbataa irraa Ida\'aa',
      fallbackDescription: 'Pirojektii keessan ida\'uuf gara dhaabbataatti deemaa. GitHub irraa galchuudhaan yookiin mataduree, ibsa, fakkii fi kan biroo fayyadamuun harkaan ida\'uu dandeessu!',
    },
    // Contact
    contact: {
      sectionTitle: 'Quunnamtii',
      heading: 'Waliin waan',
      headingGradient: 'guddaa haa ijaarru.',
      description: 'Hojii bilisaaf qophii dha, carraa haaraa argachuufis bana dha. Pirojektii itti aanu keessan haa mari\'annu!',
      name: 'Maqaa Guutuu',
      namePlaceholder: 'Fakkenyaaf: Chaala Badhaasaa',
      email: 'Teessoo Imeelii',
      emailPlaceholder: 'fakkenyaaf@example.com',
      message: 'Bal\'ina Pirojektii',
      messagePlaceholder: 'Waa\'ee pirojektii, yeroo fi baajata keessan natti himaa...',
      sendMessage: 'Ergaa Ergi',
      sending: 'Ergamaa jira...',
      connectWith: 'Naan walqunnamaa',
      quickContact: 'Gochaalee Saffisaa',
      sendEmail: 'Imeelii Ergi',
      downloadCV: 'CV Buufadhu',
      successMessage: 'Ergaan milkaa\'inaan ergame! Yeroo gabaabaa keessatti deebii siif kenna.',
      errorMessage: 'Ergaa erguu dadhabde. Maaloo irra deebi\'ii yaali.',
      labels: {
        email: 'Imeelii',
        telegram: 'Telegram',
        whatsapp: 'WhatsApp',
        location: 'Bakka'
      },
      formHeading: 'Ergaa naa ergaa',
      formSubtitle: 'Sa\'aatii 24 keessatti deebii siif kenna',
      required: '*'
    },
  },
  am: {
    // Navbar
    nav: {
      home: 'መነሻ',
      skills: 'ክህሎቶች',
      experience: 'ልምድ',
      projects: 'ፕሮጀክቶች',
      contact: 'ግንኙነት',
      resume: 'ሪዝዩሜ',
      letsTalk: 'እንነጋገር',
      navigation: 'አሰሳ',
      downloadResume: 'ሪዝዩሜ አውርድ',
    },
    // Home
    home: {
      welcome: 'ወደ ፖርትፎሊዮዬ እንኳን በደህና መጡ',
      availableFor: 'ዝግጁ ነኝ',
      freelanceWork: 'ነጻ ስራ',
      greeting: 'ሰላም፣ እኔ',
      name: 'ወርቁ ተሾመ',
      intro: 'ዘመናዊ ድር መተግበሪያዎችን በመገንባት ላይ ልምድ ያለው ፍቅረኛ ሙሉ ስታክ ገንቢ ነኝ። እንደ React፣ Node.js እና ክላውድ መድረኮች ያሉ ዘመናዊ ቴክኖሎጂዎችን በመጠቀም ሊመጠኑ የሚችሉ፣ ለተጠቃሚ ምቹ የሆኑ መፍትሄዎችን በመፍጠር ላይ ልዩ ችሎታ አለኝ። በንፁህ ኮድ እና ልዩ ተጠቃሚ ልምዶች ላይ በማተኮር፣ ሃሳቦችን ወደ ኃይለኛ ዲጂታል ምርቶች እቀይራለሁ።',
      headline1: 'ዲጂታል',
      headline2: 'ልምዶችን መገንባት',
      tagline: 'ውስብስብ ችግሮችን በፈጠራ ልማትና ዲዛይን በማቀላጠፍ ወደ የሚያምር መፍትሄ መቀየር።',
      viewWork: 'ሥራ ይመልከቱ',
      downloadCV: 'ሲቪ አውርድ',
      yearsExp: 'አመታት ልምድ',
      projectsBuilt: 'የተገነቡ ፕሮጀክቶች',
      dedication: 'ቁርጠኝነት',
    },
    // Skills
    skills: {
      sectionTitle: 'ክህሎቶች እና ቴክኖሎጂዎች',
      heading: 'ዋና',
      headingGradient: 'ቴክኖሎጂዎች',
      description: 'ዘመናዊ፣ ሊመጠኑ የሚችሉ እና ቀልጣፋ መተግበሪያዎችን ለመገንባት የእኔ የቴክኖሎጂ ስብስብ',
      frontend: 'ፊት ለፊት',
      backend: 'ጀርባ',
      toolsDesign: 'መሳሪያዎች እና ዲዛይን',
    },
    // Experience
    experience: {
      sectionTitle: 'የስራ መንገድ',
      heading: 'ሙያዊ',
      headingGradient: 'ልምድ',
      description: 'የስራ እድገቴ፣ ስኬቶች እና ቁልፍ አስተዋጽኦዎች የጊዜ መስመር',
      present: 'አሁን',
      achievements: 'ዋና ስኬቶች',
      current: 'አሁን',
      experiences: [
        {
          role: 'ሲኒየር ፉል ስታክ ገንቢ',
          company: 'Tech Solutions Inc.',
          period: '2023 - አሁን',
          description: '4 ገንቢዎችን ቡድን በመምራት ዘመናዊ SaaS መድረክ ገነባሁ። የቆየ መሰረተ ልማትን ወደ ሊመጠን የሚችል Next.js እና Node.js ማይክሮ አገልግሎቶች አርክቴክቸር በማስተላለፍ አጠቃላይ አፈጻጸምን በ40% አሻሽያለሁ። የCI/CD ቧንቧዎችን ተግባራዊ አድርጌ የኮድ ደረጃዎችን አቋቁሜያለሁ።',
          achievements: ['የ40% አፈጻጸም መሻሻል', '4 ገንቢዎችን ቡድን መምራት', 'ማይክሮሰርቪሰስ አርክቴክቸር']
        },
        {
          role: 'ፍሮንትኤንድ ኢንጂነር',
          company: 'Creative Studio',
          period: '2022 - 2023',
          description: 'React፣ Three.js እና GSAP በመጠቀም ለታዋቂ ደንበኞች በይነተገናኝ የድር ልምዶችን እና የግብይት ድረ-ገጾችን አዘጋጅቻለሁ። ፒክስል-ፍጹም ዲዛይኖችን እና ጥልቅ የተደራሽነት ማክበርን አረጋግጫለሁ። ሽልማት አሸናፊ ዲጂታል ልምዶችን ለመፍጠር ከዲዛይን ቡድን ጋር ተባብሬያለሁ።',
          achievements: ['ሽልማት አሸናፊ ዲዛይኖች', '100% የተደራሽነት ማክበር', 'በይነተገናኝ 3D ልምዶች']
        },
        {
          role: 'ጁኒየር ዌብ ገንቢ',
          company: 'StartUp Hub',
          period: '2021 - 2022',
          description: 'የተለያዩ ውስጣዊ መሳሪያዎችን እና ደንበኛን የሚመለከቱ ዳሽቦርዶችን በማዘጋጀት ረድቻለሁ። በJavaScript፣ REST APIs እና ምላሽ ሰጪ CSS ላይ ጠንካራ መሰረታዊ ክህሎቶችን አግኝቻለሁ። ከ5+ የተሳካ የደንበኛ ፕሮጀክቶች ልማት አስተዋጽዖ አድርጌያለሁ።',
          achievements: ['5+ የደንበኛ ፕሮጀክቶች', 'REST API ውህደት', 'ምላሽ ሰጪ ዲዛይን ብቃት']
        }
      ]
    },
    // Projects
    projects: {
      sectionTitle: 'ተለይተው የቀረቡ ፕሮጀክቶች',
      heading: 'ተለይተው',
      headingGradient: 'የቀረቡ ስራዎች',
      description: 'የቅርብ ጊዜ ፕሮጀክቶቼ፣ ሙከራዎች እና ፈጠራዊ መፍትሄዎች ማሳያ',
      viewProject: 'ፕሮጀክት ይመልከቱ',
      viewCode: 'ኮድ ይመልከቱ',
      demo: 'ማሳያ',
      code: 'ኮድ',
      techStack: 'የተጠቀምኩባቸው ቴክኖሎጂዎች',
      buildSomething: 'አስደናቂ ነገር በጋራ እንፍጠር',
      fallbackTitle: 'የመጀመሪያው ፕሮጀክትዎ',
      fallbackSubtitle: 'ከዳሽቦርድ ያክሉ',
      fallbackDescription: 'ፕሮጀክቶችዎን ለመጨመር ወደ ዳሽቦርድ ይሂዱ። ከGitHub ማስመጣት ወይም በርዕስ፣ መግለጫ፣ ምስሎች እና ሌሎችም በእጅ ማከል ይችላሉ!',
    },
    // Contact
    contact: {
      sectionTitle: 'ግንኙነት ፍጠር',
      heading: 'በጋራ ታላቅ',
      headingGradient: 'ነገር እንፍጠር።',
      description: 'ለነጻ ስራ ዝግጁ ነኝ እና ለአዳዲስ እድሎች ክፍት ነኝ። የሚቀጥለውን ፕሮጀክትዎን እንወያይ!',
      name: 'ሙሉ ስም',
      namePlaceholder: 'ለምሳሌ: አበበ ከበደ',
      email: 'የኢሜል አድራሻ',
      emailPlaceholder: 'abebe@example.com',
      message: 'የፕሮጀክት ዝርዝር',
      messagePlaceholder: 'ስለ ፕሮጀክትዎ፣ የጊዜ ሰሌዳ እና በጀት ይንገሩኝ...',
      sendMessage: 'መልእክት ላክ',
      sending: 'በመላክ ላይ...',
      connectWith: 'ከእኔ ጋር ተገናኝ',
      quickContact: 'ፈጣን ድርጊቶች',
      sendEmail: 'ኢሜል ላክ',
      downloadCV: 'ሲቪ አውርድ',
      successMessage: 'መልእክት በተሳካ ሁኔታ ተልኳል! በቅርቡ ልመልስልዎ።',
      errorMessage: 'መልእክት መላክ አልተቻለም። እባክዎ እንደገና ይሞክሩ።',
      labels: {
        email: 'ኢሜል',
        telegram: 'ቴሌግራም',
        whatsapp: 'ዋትስአፕ',
        location: 'አድራሻ'
      },
      formHeading: 'መልእክት ይላኩልኝ',
      formSubtitle: 'በ24 ሰዓታት ውስጥ መልስ እሰጣለሁ',
      required: '*'
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = translations[language];

  const changeLanguage = (lang) => {
    if (translations[lang]) {
      setLanguage(lang);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
