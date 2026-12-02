export interface HighlightCard {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  variant: "ice" | "sky" | "gold" | "olive";
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: "book" | "users" | "compass" | "sparkles";
}

export interface ActivitySlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  ringVariant: "ocean" | "cyan" | "gold" | "olive";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const LIFE_OF_SAM_NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Academics", href: "/garden#academics" },
  { label: "Admissions", href: "/garden#admissions" },
  { label: "Campus Life", href: "/life-of-sam", active: true },
  { label: "Contact", href: "/contact-us" },
];

export const HERO_CONTENT = {
  eyebrow: "SRI AUROBINDO MIRA UNIVERSAL SCHOOL",
  heading: "Where Curious Minds Grow Into Confident Futures",
  description:
    "Discover everyday student life at SAM Universe—where thoughtful classroom inquiry, creative expression, outdoor sports, and warm friendships come together in a nurturing learning community.",
  primaryCta: { label: "Explore Our School", href: "/about-us" },
  secondaryCta: { label: "View School Gallery", href: "#school-gallery" },
  mainPhoto: {
    src: "/img/about/special-holistic.webp",
    alt: "SAM Universe students raising hands enthusiastically in an interactive classroom",
  },
  secondaryPhoto: {
    src: "/img/about/letter-reading.webp",
    alt: "SAM Universe students reading books together outdoors on campus",
  },
};

export const HIGHLIGHT_CARDS: HighlightCard[] = [
  {
    id: "academic",
    title: "Academic Excellence",
    description:
      "Interactive classrooms where students ask thoughtful questions, collaborate, and build lasting conceptual clarity.",
    image: "/img/about/special-holistic.webp",
    alt: "Students participating actively in a SAM classroom lesson",
    variant: "ice",
  },
  {
    id: "creative",
    title: "Creative Learning",
    description:
      "Studio arts, music, and stage expression that encourage every learner to imagine freely and create with confidence.",
    image: "/img/about/special-creative-arts.webp",
    alt: "Students painting and smiling in the SAM fine arts studio",
    variant: "sky",
  },
  {
    id: "sports",
    title: "Sports & Activities",
    description:
      "Outdoor athletics, archery, equestrian training, and team games that build stamina, focus, and sportsmanship.",
    image: "/img/about/special-beyond-classroom.webp",
    alt: "Students practising outdoor archery on the SAM campus lawn",
    variant: "gold",
  },
  {
    id: "holistic",
    title: "Holistic Development",
    description:
      "An inclusive, encouraging environment where empathy, curiosity, and personal growth matter every single day.",
    image: "/img/about/special-every-child.webp",
    alt: "SAM Universe students smiling together outdoors",
    variant: "olive",
  },
];

export const SCHOOL_FEATURES_SECTION = {
  eyebrow: "WHY LIFE AT SAM",
  heading: "A Balanced Rhythm of Learning, Care & Discovery",
  intro:
    "Every day on campus is thoughtfully shaped to balance academic depth with creativity, physical vitality, and emotional well-being.",
  description:
    "From morning arrival to afternoon clubs, supportive educators guide learners at a human pace—helping each child feel seen, encouraged, and inspired.",
  cta: { label: "Explore More", href: "/about-us" },
  cards: [
    {
      id: "quality-education",
      title: "Quality Education",
      description:
        "Inquiry-driven lessons and interactive smart classrooms designed for deep, joyful understanding.",
      iconName: "book",
    },
    {
      id: "experienced-faculty",
      title: "Experienced Faculty",
      description:
        "Dedicated educators who mentor with patience, warmth, and attention to every student's potential.",
      iconName: "users",
    },
    {
      id: "student-development",
      title: "Student Development",
      description:
        "Teamwork, leadership, and empathy nurtured through houses, assemblies, and shared projects.",
      iconName: "compass",
    },
    {
      id: "modern-environment",
      title: "Modern Learning Environment",
      description:
        "Bright classrooms, science labs, creative studios, and green outdoor spaces across campus.",
      iconName: "sparkles",
    },
  ] as FeatureItem[],
};

export const CROSS_DISCIPLINARY_SECTION = {
  eyebrow: "CROSS-DISCIPLINARY LEARNING",
  heading: "Learning That Connects Ideas, Hands & Heart",
  description:
    "At Sri Aurobindo Mira Universal School, learning moves naturally between books, laboratories, art studios, and open-air spaces—so curiosity never stops at the classroom door.",
  collage: [
    {
      src: "/img/about/letter-art-studio.webp",
      alt: "Students painting in the SAM Universe art studio",
    },
    {
      src: "/img/about/letter-tech-lab.webp",
      alt: "Students conducting experiments in the science and technology lab",
    },
    {
      src: "/img/about/letter-botany.webp",
      alt: "Students exploring plants during a botany walk in the school garden",
    },
    {
      src: "/img/about/letter-dance.webp",
      alt: "Students performing dance on the SAM campus stage",
    },
  ],
  pillars: [
    {
      title: "Inquiry-Based Classrooms",
      text: "Guided discussions and collaborative reading circles that spark independent thinking.",
    },
    {
      title: "Science & Technology Discovery",
      text: "Hands-on experimentation in dedicated labs where students test ideas firsthand.",
    },
    {
      title: "Creative Arts & Stage Expression",
      text: "Painting, music, and dance woven into everyday school life.",
    },
    {
      title: "Nature & Outdoor Exploration",
      text: "Botany walks, open lawns, and excursions that connect learning with the living world.",
    },
  ],
  cta: { label: "Explore More", href: "/why-sam-universe" },
};

export interface CourseOfferingSlide {
  id: string;
  title: string;
  image: string;
  alt: string;
  ringColor: string;
  blobShape: string;
}

export const ACTIVITY_CAROUSEL: ActivitySlide[] = [
  {
    id: "academic-activities",
    title: "Academic Activities",
    subtitle: "Collaborative reading & inquiry",
    image: "/img/about/letter-reading.webp",
    alt: "Students reading together in a collaborative circle",
    ringVariant: "ocean",
  },
  {
    id: "arts-culture",
    title: "Arts & Culture",
    subtitle: "Fine arts, dance & expression",
    image: "/img/about/letter-art-studio.webp",
    alt: "Students creating artwork in the fine arts studio",
    ringVariant: "gold",
  },
  {
    id: "sports",
    title: "Sports",
    subtitle: "Athletics, archery & equestrian",
    image: "/img/about/letter-archery.webp",
    alt: "Student practising archery outdoors",
    ringVariant: "olive",
  },
  {
    id: "science-tech",
    title: "Science & Technology",
    subtitle: "Hands-on lab exploration",
    image: "/img/about/letter-tech-lab.webp",
    alt: "Students working in the science and technology lab",
    ringVariant: "cyan",
  },
  {
    id: "celebrations",
    title: "Celebrations",
    subtitle: "Assemblies & shared joy",
    image: "/img/UNI - Photos/Christmas photots_/FRS09234.JPG",
    alt: "Students celebrating together at a campus gathering",
    ringVariant: "gold",
  },
];

export const COURSE_OFFERINGS: CourseOfferingSlide[] = [
  {
    id: "melody-makers",
    title: "Melody Makers",
    image: "/img/UNI - Photos/Christmas photots_/FRS09240.JPG",
    alt: "SAM students singing and performing on stage",
    ringColor: "#20709C",
    blobShape: "58% 42% 62% 38% / 44% 56% 44% 56%",
  },
  {
    id: "tiny-dancers",
    title: "Tiny Dancers",
    image: "/img/about/letter-dance.webp",
    alt: "SAM students performing dance on campus",
    ringColor: "#2EB0D7",
    blobShape: "42% 58% 48% 52% / 58% 42% 58% 42%",
  },
  {
    id: "science-explorers",
    title: "Science Explorers",
    image: "/img/about/letter-botany.webp",
    alt: "SAM students exploring botany and science outdoors",
    ringColor: "#57752E",
    blobShape: "64% 36% 45% 55% / 48% 60% 40% 52%",
  },
  {
    id: "math-wizard",
    title: "Math Wizard",
    image: "/img/about/special-holistic.webp",
    alt: "SAM students raising hands in an interactive classroom",
    ringColor: "#95D3E8",
    blobShape: "48% 52% 60% 40% / 55% 40% 60% 45%",
  },
  {
    id: "little-chefs",
    title: "Little Chefs",
    image: "/img/about/special-every-child.webp",
    alt: "SAM students enjoying hands-on creative activities",
    ringColor: "#C3C431",
    blobShape: "54% 46% 38% 62% / 46% 58% 42% 54%",
  },
  {
    id: "it-support",
    title: "IT Support",
    image: "/img/about/letter-tech-lab.webp",
    alt: "SAM students learning technology in the computer lab",
    ringColor: "#1C2D43",
    blobShape: "60% 40% 54% 46% / 42% 55% 45% 58%",
  },
];

export const GALLERY_SECTION = {
  eyebrow: "CAMPUS GALLERY",
  heading: "Our School: A Journey of Learning and Growth",
  viewMoreHref: "/garden#gallery",
  featured: {
    src: "/img/about/campus-entrance.webp",
    alt: "Sri Aurobindo Mira Universal School campus entrance in morning sunlight",
    caption: "Campus Entrance",
  },
  items: [
    {
      src: "/img/s1.jpg",
      alt: "Students participating in outdoor sports and playground athletics",
      caption: "Outdoor Athletics",
    },
    {
      src: "/img/s6.JPG",
      alt: "SAM Universe students smiling together on campus",
      caption: "Campus Friendships",
    },
    {
      src: "/img/about/letter-equestrian.webp",
      alt: "Student riding in protective gear at the campus equestrian arena",
      caption: "Equestrian Training",
    },
    {
      src: "/img/s2.JPG",
      alt: "Students sharing teamwork and joy during campus activities",
      caption: "Team Spirit",
    },
    {
      src: "/img/about/letter-campus-aerial.webp",
      alt: "Aerial view of the Sri Aurobindo Mira Universal School campus",
      caption: "Our Green Campus",
    },
  ],
};

export const FAQ_SECTION = {
  eyebrow: "GET TO KNOW US",
  heading: "Get to Know Our School",
  intro:
    "Clear answers about everyday student life, learning opportunities, and how we support every child at Sri Aurobindo Mira Universal School.",
  photo: {
    src: "/img/about/special-educators.webp",
    alt: "Dedicated SAM Universe educators smiling together on campus",
  },
  items: [
    {
      id: "unique",
      question: "What makes our school unique?",
      answer:
        "Sri Aurobindo Mira Universal School blends strong foundational academics with creative arts, outdoor sports, and value-based mentorship—ensuring every child learns in an encouraging, unhurried, and supportive environment.",
    },
    {
      id: "opportunities",
      question: "What learning opportunities are available?",
      answer:
        "Students experience interactive smart-board classrooms, collaborative reading circles, hands-on science and technology labs, botany walks, and cross-disciplinary projects that connect ideas to the real world.",
    },
    {
      id: "extracurricular",
      question: "What extracurricular activities are offered?",
      answer:
        "Beyond academics, students participate in fine arts, classical and contemporary dance, athletics, archery, equestrian training, outdoor trekking, and vibrant campus assemblies and celebrations.",
    },
    {
      id: "development",
      question: "How does the school support student development?",
      answer:
        "Experienced educators partner closely with learners across houses and classrooms to nurture curiosity, empathy, teamwork, and self-confidence—helping every student grow both academically and personally.",
    },
  ] as FaqItem[],
};

export const CONTACT_CTA_SECTION = {
  eyebrow: "STAY CONNECTED WITH SAM",
  heading: "Plan a Visit or Connect With Our Admissions Team",
  description:
    "Have questions about student life, campus facilities, or admissions? Reach out directly to our school office or write to us.",
  photo: {
    src: "/img/about/letter-trekking.webp",
    alt: "SAM Universe students smiling during an outdoor learning excursion",
  },
};

export const FOOTER_CONTENT = {
  schoolName: "Sri Aurobindo Mira Universal School",
  description:
    "Nurturing curious minds and confident futures through thoughtful academics, creative arts, outdoor sports, and value-based mentorship in Madurai.",
  phone: "+91 90470 77677",
  phoneHref: "tel:+919047077677",
  email: "universal@sriaurobindomira.org",
  emailHref: "mailto:universal@sriaurobindomira.org",
  address: "Melakkal Main Road, Keelamathur, Madurai - 625 019.",
  addressHref: "https://maps.google.com/?q=School+Melakkal+Main+Road+Keelamathur+Madurai+625+019",
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Academics", href: "/garden#academics" },
    { label: "Leadership Team", href: "/leadership-team" },
    { label: "School News", href: "/school-news" },
  ],
  campusLinks: [
    { label: "Why Sam Universe", href: "/why-sam-universe" },
    { label: "Our Journey", href: "/our-journey" },
    { label: "Admissions", href: "/garden#admissions" },
    { label: "Sports", href: "/sports" },
    { label: "Transport", href: "/transport" },
    { label: "Contact Us", href: "/contact-us" },
  ],
  recentHighlights: [
    {
      title: "Interactive Classroom Inquiry & Reading",
      meta: "Campus Life · Academics",
      image: "/img/about/special-holistic.webp",
      alt: "Students engaging in an interactive classroom lesson at SAM Universe",
      href: "/about-us",
    },
    {
      title: "Archery, Athletics & Outdoor Discovery",
      meta: "Campus Life · Sports",
      image: "/img/about/letter-archery.webp",
      alt: "Student practising archery outdoors at SAM Universe School",
      href: "/sports",
    },
  ],
};
