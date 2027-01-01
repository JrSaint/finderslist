export type TestPrepCategory = "sat-act" | "gre-gmat" | "lsat" | "mcat" | "professional-certifications";

export interface TestPrepTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: TestPrepCategory;
  tags: string[];
  url: string;
  affiliateUrl?: string;
  pricing: "free" | "freemium" | "paid";
  featured: boolean;
  logo: string;
  domain?: string;
  pros?: string[];
  cons?: string[];
  useCases?: string[];
  lastReviewed?: string;
  startingPrice?: string;
  priceCurrency?: string;
  status?: "active" | "rebranded" | "acquired" | "shutdown";
}

export const TEST_PREP_CATEGORIES: Record<TestPrepCategory, { label: string; emoji: string; description: string; gradient: string; guide?: string }> = {
  "sat-act": {
    label: "SAT & ACT Prep",
    emoji: "📝",
    description: "Preparation courses and practice for college admissions exams",
    gradient: "from-blue-600/30 to-blue-800/40",
    guide: "SAT and ACT prep services offer structured study plans, practice tests, and instructional content to help high school students maximize their college admissions exam scores. They are best for students aiming for competitive universities where standardized test scores still play a significant role in admissions decisions. Look for programs with adaptive learning technology that focuses on your weakest areas, full-length timed practice tests, and a score improvement guarantee.",
  },
  "gre-gmat": {
    label: "GRE & GMAT Prep",
    emoji: "🎯",
    description: "Graduate and business school entrance exam preparation",
    gradient: "from-purple-600/30 to-purple-800/40",
    guide: "GRE and GMAT prep programs help aspiring graduate and business school students master the quantitative reasoning, verbal reasoning, and analytical writing sections required for admissions. They are ideal for working professionals who need flexible study schedules that fit around their jobs. Evaluate programs based on the quality of their adaptive practice tests, availability of live instruction, and whether they offer section-specific courses for targeted improvement.",
  },
  lsat: {
    label: "LSAT Prep",
    emoji: "⚖️",
    description: "Law School Admission Test study materials and courses",
    gradient: "from-amber-600/30 to-amber-800/40",
    guide: "LSAT prep services provide intensive training in logical reasoning, analytical reasoning, and reading comprehension, the three skill areas tested on the Law School Admission Test. They are essential for aspiring law students since the LSAT is the single most important factor in law school admissions. Prioritize programs with extensive libraries of real past LSAT questions, detailed answer explanations, and timed practice test simulations that mimic actual exam conditions.",
  },
  mcat: {
    label: "MCAT Prep",
    emoji: "🩺",
    description: "Medical College Admission Test review courses and practice",
    gradient: "from-red-600/30 to-red-800/40",
    guide: "MCAT prep courses cover the biological sciences, physical sciences, psychology, sociology, and critical analysis sections needed for medical school admissions. They are best for pre-med students who need a comprehensive review of two or more years of undergraduate science coursework condensed into an efficient study plan. Look for programs offering extensive passage-based practice, full-length scored practice exams from AAMC, and detailed performance analytics by topic area.",
  },
  "professional-certifications": {
    label: "Professional Certifications",
    emoji: "🏆",
    description: "Prep for CPA, PMP, IT certifications, and other professional exams",
    gradient: "from-emerald-600/30 to-emerald-800/40",
    guide: "Professional certification prep services help working adults prepare for career-advancing exams like the CPA, PMP, CFA, AWS, and CompTIA certifications. They are ideal for professionals looking to advance their careers or meet employer requirements for specific credentials. Compare programs based on pass rate guarantees, alignment with the latest exam blueprint, and whether they offer flexible self-paced or live instructor-led formats.",
  },
};

export const TEST_PREP_EDITORIAL = {
  title: "How to Choose the Right Test Prep Service in 2026",
  intro: `Test preparation services help students and professionals achieve higher scores on standardized exams including the SAT, ACT, GRE, GMAT, LSAT, MCAT, and various professional certification exams. A strong test score can mean the difference between admission to a top-choice school and rejection, or between a scholarship worth tens of thousands of dollars and paying full price. The test prep industry generates over $1 billion annually because the stakes are genuinely that high.\n\nModern test prep has evolved well beyond thick prep books. Today's leading platforms use adaptive learning algorithms that identify your specific weaknesses, adjust question difficulty in real time, and create personalized study plans that maximize score improvement per hour studied. Options range from self-paced online courses ($100 to $400) to live group classes ($500 to $1,500) to private tutoring ($100 to $300+ per hour), with each format suiting different learning styles and budgets.\n\nThe most important factor in choosing a test prep service is not the brand name but how well the format matches your learning style and schedule. Self-motivated students with consistent study habits often do just as well with affordable self-paced platforms as they would with expensive private tutoring. Meanwhile, students who need accountability and real-time Q&A tend to benefit more from live instruction or one-on-one tutoring, even at a higher price point.`,
  buyerGuide: [
    "Score improvement guarantees -- Many companies offer score improvement guarantees (e.g., increase by X points or get a refund). Read the fine print carefully, as these guarantees often require completing 100% of the coursework and may only apply to specific programs.",
    "Adaptive learning technology -- The best platforms analyze your practice test results to create a personalized study plan that focuses on your weakest areas. This targeted approach is significantly more efficient than generic study guides that treat every student the same.",
    "Practice test quality and quantity -- Official practice tests from the test maker (ETS, LSAC, AAMC) are the gold standard. Check how many real practice tests are included versus how many are third-party approximations, as test-taking strategy is built through realistic practice.",
    "Study format flexibility -- Consider whether you learn better through video lectures, interactive practice, live instruction, or reading. The best services offer multiple formats so you can use what works and skip what does not.",
    "Instructor credentials -- For live courses and tutoring, verify that instructors have scored in the 95th percentile or above on the exam they teach and have actual teaching experience, not just high test scores.",
  ],
  faq: [
    {
      question: "How long should I study for a standardized test?",
      answer: "Most students need 2 to 4 months of consistent preparation for major exams like the SAT, GRE, or LSAT, studying 10 to 20 hours per week. The MCAT typically requires 3 to 6 months due to its breadth of content. Start with a diagnostic test to assess your baseline and determine how much improvement you need.",
    },
    {
      question: "Are expensive test prep courses worth it?",
      answer: "It depends on your learning style and starting point. Students who score well on diagnostic tests may only need a self-paced course and practice tests. Students who need significant improvement or struggle with self-motivation often see better results with structured courses or tutoring that provide accountability and personalized feedback.",
    },
    {
      question: "Should I take the SAT or ACT?",
      answer: "Take a practice test for both and compare your scores using a concordance table. Some students naturally perform better on one exam due to differences in timing, question style, and content emphasis. The ACT includes a science reasoning section while the SAT emphasizes data analysis. All colleges accept both tests equally.",
    },
  ],
};

export const TEST_PREP_TOOLS: TestPrepTool[] = [
  {
    slug: "kaplan",
    name: "Kaplan",
    tagline: "Comprehensive test prep with decades of proven results",
    description: "Kaplan is one of the most established names in test preparation, offering courses for virtually every major standardized exam. With live online classes, self-paced options, and an extensive question bank, Kaplan provides structured study plans and score improvement guarantees backed by over 80 years of experience.",
    category: "sat-act",
    tags: ["test prep", "SAT", "ACT", "GRE", "GMAT", "score guarantee", "live classes"],
    url: "https://www.kaptest.com",
    pricing: "paid",
    featured: true,
    logo: "📘",
    domain: "kaptest.com",
    pros: [
      "Covers nearly every major standardized test in one platform",
      "Score improvement guarantee or money back",
      "Live online and in-person class options available",
      "Extensive practice question bank with detailed explanations",
      "Structured study plans keep students on track",
    ],
    cons: [
      "Premium courses can be expensive compared to alternatives",
      "Self-paced materials sometimes feel less engaging",
      "Some students find the interface dated compared to newer platforms",
      "Live class schedules may not fit all time zones",
    ],
    useCases: [
      "High school students preparing for SAT or ACT with structured guidance",
      "Graduate school applicants needing comprehensive GRE or GMAT prep",
      "Students who want the security of a score improvement guarantee",
    ],
  },
  {
    slug: "princeton-review",
    name: "Princeton Review",
    tagline: "Expert tutors and adaptive technology for higher scores",
    description: "The Princeton Review combines adaptive learning technology with expert instructors to deliver personalized test prep experiences. Offering courses for SAT, ACT, GRE, GMAT, LSAT, and MCAT, the platform tailors practice to individual weaknesses and provides detailed performance analytics.",
    category: "sat-act",
    tags: ["adaptive learning", "tutoring", "SAT", "ACT", "MCAT", "LSAT", "personalized prep"],
    url: "https://www.princetonreview.com",
    pricing: "paid",
    featured: true,
    logo: "🎓",
    domain: "princetonreview.com",
    pros: [
      "Adaptive technology personalizes study plans to individual weaknesses",
      "High-quality instructors with strong test score credentials",
      "Comprehensive course options for all major exams",
      "Detailed score reports and performance analytics",
      "Both self-paced and live instruction formats available",
    ],
    cons: [
      "Full courses are among the most expensive in the industry",
      "Not affiliated with Princeton University despite the name",
      "Some online materials can feel repetitive",
      "Private tutoring rates are very high",
    ],
    useCases: [
      "Students wanting personalized adaptive study plans for the SAT or ACT",
      "MCAT candidates seeking structured long-term preparation",
      "Learners who benefit from detailed performance analytics to target weak areas",
    ],
  },
  {
    slug: "magoosh",
    name: "Magoosh",
    tagline: "Affordable online test prep with video lessons and practice",
    description: "Magoosh offers budget-friendly test prep for GRE, GMAT, SAT, ACT, LSAT, and more through video lessons and adaptive practice questions. The platform is entirely online with mobile access, making it convenient for students who prefer self-paced study without the high cost of traditional prep courses.",
    category: "gre-gmat",
    tags: ["affordable", "video lessons", "GRE", "GMAT", "mobile-friendly", "self-paced", "practice questions"],
    url: "https://magoosh.com",
    pricing: "paid",
    featured: true,
    logo: "🟢",
    domain: "magoosh.com",
    pros: [
      "Significantly more affordable than most competitors",
      "Score improvement guarantee with money-back option",
      "Clear and concise video explanations for every question",
      "Mobile app allows studying anywhere",
      "Covers multiple exams in one affordable subscription",
    ],
    cons: [
      "No live instruction or classroom interaction",
      "Practice question pool is smaller than premium competitors",
      "Limited personalized support without tutor add-on",
    ],
    useCases: [
      "Budget-conscious students preparing for the GRE or GMAT",
      "Self-disciplined learners who prefer video-based instruction",
      "Students who need mobile-friendly prep for studying on the go",
    ],
  },
  {
    slug: "khan-academy-sat",
    name: "Khan Academy SAT Prep",
    tagline: "Free official SAT practice in partnership with College Board",
    description: "Khan Academy offers completely free SAT preparation created in direct partnership with the College Board, makers of the SAT. The platform provides personalized practice recommendations based on PSAT scores or diagnostic quizzes, with thousands of practice problems and full-length practice tests.",
    category: "sat-act",
    tags: ["free", "College Board", "SAT", "personalized practice", "nonprofit", "video lessons", "official"],
    url: "https://www.khanacademy.org/sat",
    pricing: "free",
    featured: true,
    logo: "🟩",
    domain: "khanacademy.org",
    pros: [
      "Completely free with no hidden costs or upsells",
      "Official partnership with College Board ensures authentic practice material",
      "Personalized study plan based on PSAT results or diagnostic",
      "Thousands of practice problems with video explanations",
      "Full-length official practice tests available",
    ],
    cons: [
      "Only covers the SAT, not ACT or other exams",
      "No live instruction or tutor support",
      "Self-paced format requires strong self-motivation",
      "Limited advanced strategies compared to premium prep courses",
    ],
    useCases: [
      "High school students who want quality SAT prep without any cost",
      "Students looking to supplement paid prep with official College Board materials",
      "Families on a tight budget needing reliable SAT preparation resources",
    ],
  },
  {
    slug: "prepscholar",
    name: "PrepScholar",
    tagline: "Guaranteed score improvement with customized SAT/ACT plans",
    description: "PrepScholar uses diagnostic testing to build fully customized study plans for the SAT and ACT. The platform guarantees a specific point improvement or offers a full refund. Its algorithm continuously adapts to student performance, focusing study time on the areas with the greatest score potential.",
    category: "sat-act",
    tags: ["customized plans", "SAT", "ACT", "score guarantee", "adaptive", "diagnostic testing"],
    url: "https://www.prepscholar.com",
    pricing: "paid",
    featured: true,
    logo: "📊",
    domain: "prepscholar.com",
    pros: [
      "Specific point improvement guarantee with full refund option",
      "Diagnostic-driven customization targets individual weaknesses",
      "Algorithm adapts study plan as student progresses",
      "Detailed progress tracking and analytics",
    ],
    cons: [
      "Limited to SAT and ACT only",
      "No live instruction component",
      "Interface feels basic compared to newer platforms",
    ],
    useCases: [
      "Students wanting guaranteed score improvement on the SAT or ACT",
      "Learners who benefit from highly customized study plans",
      "Families wanting accountability through a refund guarantee",
    ],
  },
  {
    slug: "manhattan-prep",
    name: "Manhattan Prep",
    tagline: "Premium GMAT and GRE prep from top-scoring instructors",
    description: "Manhattan Prep is known for its elite instructors who have all scored in the 99th percentile on the exams they teach. Specializing in GMAT and GRE preparation, the company offers live classes, self-study materials, and private tutoring with a deep focus on strategy and critical thinking.",
    category: "gre-gmat",
    tags: ["GMAT", "GRE", "elite instructors", "strategy", "live classes", "private tutoring"],
    url: "https://www.manhattanprep.com",
    pricing: "paid",
    featured: false,
    logo: "🏙️",
    domain: "manhattanprep.com",
    pros: [
      "All instructors have scored in the 99th percentile on the exams they teach",
      "Deep focus on strategy and critical thinking rather than rote memorization",
      "Comprehensive study materials including Strategy Guides widely used independently",
      "Live classes, self-study, and private tutoring options available",
    ],
    cons: [
      "Premium pricing puts it among the most expensive test prep options",
      "Primarily focused on GMAT and GRE — limited offerings for other exams",
      "Private tutoring rates can exceed $200 per hour",
    ],
    useCases: [
      "Ambitious GMAT test-taker seeking 700+ score with elite instructor guidance",
      "GRE student wanting strategy-based preparation from top-scoring instructors",
      "Self-studier using Manhattan Prep Strategy Guides alongside practice exams",
    ],
  },
  {
    slug: "blueprint-lsat",
    name: "Blueprint LSAT",
    tagline: "Engaging LSAT prep with analytics-driven study plans",
    description: "Blueprint LSAT combines entertaining video lessons with data-driven study tools to make LSAT prep less daunting. The platform tracks performance across question types and adjusts recommendations accordingly, helping students focus their limited study time on high-impact areas.",
    category: "lsat",
    tags: ["LSAT", "law school", "analytics", "video lessons", "adaptive learning", "study plans"],
    url: "https://blueprintprep.com",
    pricing: "paid",
    featured: false,
    logo: "📐",
    domain: "blueprintprep.com",
    pros: [
      "Engaging video lessons make LSAT prep less tedious than traditional methods",
      "Data-driven analytics track performance across question types",
      "Adaptive recommendations focus study time on high-impact areas",
      "Both self-paced and live course options available",
    ],
    cons: [
      "Primarily focused on LSAT — not a multi-exam platform",
      "Full course pricing is comparable to other premium LSAT providers",
      "Self-paced students may miss the accountability of live instruction",
    ],
    useCases: [
      "Law school applicant wanting engaging LSAT prep with performance analytics",
      "Student who learns best through video instruction with adaptive practice",
      "LSAT taker wanting data-driven insights into which question types to prioritize",
    ],
  },
  {
    slug: "7sage",
    name: "7Sage",
    tagline: "Affordable LSAT prep with a passionate community",
    description: "7Sage offers highly rated LSAT preparation at a lower price point than most competitors. Founded by a Harvard Law graduate, the platform features detailed video explanations for every official LSAT question, a blind review method, and an active community forum for peer support.",
    category: "lsat",
    tags: ["LSAT", "affordable", "community", "blind review", "video explanations", "law school admissions"],
    url: "https://7sage.com",
    pricing: "paid",
    featured: false,
    logo: "🧠",
    domain: "7sage.com",
    pros: [
      "Highly affordable compared to other comprehensive LSAT prep courses",
      "Detailed video explanations for every official LSAT question",
      "Blind review method helps students distinguish between knowledge and guessing",
      "Active community forum provides peer support and discussion",
    ],
    cons: [
      "Self-paced only — no live instruction option",
      "Interface is functional but not as polished as larger competitors",
      "Primarily focused on LSAT with limited coverage of other exams",
    ],
    useCases: [
      "Budget-conscious law school applicant wanting comprehensive LSAT prep",
      "Self-motivated student who benefits from community support and peer discussion",
      "LSAT taker wanting the blind review methodology to improve accuracy",
    ],
  },
  {
    slug: "uworld",
    name: "UWorld",
    tagline: "High-quality practice questions with detailed explanations",
    description: "UWorld is renowned for its exceptionally detailed question explanations and high-fidelity practice exams. Originally popular for medical board prep, UWorld now covers MCAT, SAT, ACT, and various professional certification exams with its signature thorough explanation style.",
    category: "mcat",
    tags: ["practice questions", "MCAT", "detailed explanations", "medical", "SAT", "ACT", "board prep"],
    url: "https://www.uworld.com",
    pricing: "paid",
    featured: false,
    logo: "🌐",
    domain: "uworld.com",
    pros: [
      "Exceptionally detailed question explanations widely considered best-in-class",
      "High-fidelity practice exams closely simulate the real test experience",
      "Strong reputation in medical board prep extending to MCAT, SAT, and ACT",
      "Visual aids and illustrations enhance understanding of complex concepts",
    ],
    cons: [
      "Primarily a question bank — does not offer structured courses or video lessons",
      "No live instruction or tutoring component",
      "Works best as a supplement to other study materials rather than standalone prep",
    ],
    useCases: [
      "MCAT student wanting the highest-quality practice questions with detailed explanations",
      "Pre-med student using UWorld to supplement content review from other sources",
      "SAT or ACT student wanting realistic practice questions beyond official materials",
    ],
  },
  {
    slug: "varsity-tutors-test-prep",
    name: "Varsity Tutors Test Prep",
    tagline: "Live online tutoring and classes for every major exam",
    description: "Varsity Tutors connects students with expert tutors for one-on-one and small group test prep sessions. Covering SAT, ACT, GRE, GMAT, LSAT, and MCAT, the platform offers flexible scheduling and a proprietary learning platform for live interactive sessions.",
    category: "sat-act",
    tags: ["tutoring", "live sessions", "one-on-one", "flexible scheduling", "SAT", "ACT", "GRE"],
    url: "https://www.varsitytutors.com",
    pricing: "paid",
    featured: false,
    logo: "👨‍🏫",
    domain: "varsitytutors.com",
    pros: [
      "One-on-one and small group tutoring with expert test prep instructors",
      "Covers virtually every major standardized exam",
      "Flexible scheduling accommodates busy student and professional calendars",
      "Proprietary live learning platform for interactive sessions",
    ],
    cons: [
      "Private tutoring rates are among the highest in the industry",
      "Tutor quality can vary — not all tutors have 99th percentile scores",
      "No self-paced course option — all instruction is live",
    ],
    useCases: [
      "Student wanting personalized one-on-one tutoring for any major standardized exam",
      "Parent seeking flexible scheduling for their child's SAT or ACT preparation",
      "Professional needing evening or weekend tutoring sessions for the GRE or GMAT",
    ],
  },
  {
    slug: "barrons",
    name: "Barron's Test Prep",
    tagline: "Trusted test prep books and online resources since 1941",
    description: "Barron's has been a staple in test preparation publishing for decades, offering comprehensive study guides for SAT, ACT, AP exams, and professional certifications. Their online platform extends the brand with practice tests and video content alongside their well-known print materials.",
    category: "professional-certifications",
    tags: ["study guides", "books", "SAT", "ACT", "AP exams", "professional certifications", "practice tests"],
    url: "https://www.barronseduc.com",
    pricing: "paid",
    featured: false,
    logo: "📕",
    domain: "barronseduc.com",
    pros: [
      "Decades of trusted test prep publishing with comprehensive study guides",
      "Covers SAT, ACT, AP exams, and professional certifications",
      "Print and online materials available for flexible study approaches",
      "Affordable compared to course-based prep options",
    ],
    cons: [
      "Book-based approach may feel less interactive than modern digital platforms",
      "Online platform is newer and less mature than digital-first competitors",
      "No live instruction or tutoring component",
    ],
    useCases: [
      "Student who prefers traditional book-based study with comprehensive guides",
      "AP exam taker wanting reliable review materials across multiple subjects",
      "Professional certification candidate looking for affordable study resources",
    ],
  },
  {
    slug: "testmasters",
    name: "TestMasters",
    tagline: "Intensive LSAT course with a focus on logic and reasoning",
    description: "TestMasters offers a rigorous LSAT preparation course built around deep analytical training. The program is known for its intensive approach to logical reasoning and reading comprehension, with courses taught by instructors who have scored 172 or above on the LSAT.",
    category: "lsat",
    tags: ["LSAT", "intensive", "logical reasoning", "law school", "high-scoring instructors"],
    url: "https://www.testmasters.net",
    pricing: "paid",
    featured: false,
    logo: "⚡",
    domain: "testmasters.net",
    pros: [
      "Intensive analytical training builds deep logical reasoning skills",
      "Instructors have all scored 172 or above on the actual LSAT",
      "Rigorous approach prepares students for the most difficult LSAT questions",
      "Strong track record of significant score improvements",
    ],
    cons: [
      "Intensive format may be overwhelming for students wanting a gentler approach",
      "Limited to LSAT preparation only",
      "Course schedule may not accommodate all student availability",
    ],
    useCases: [
      "Serious law school applicant willing to commit to an intensive LSAT program",
      "Student who needs to build deep analytical skills for logical reasoning sections",
      "LSAT taker targeting a 170+ score who wants instruction from top scorers",
    ],
  },
  {
    slug: "powerscore",
    name: "PowerScore",
    tagline: "LSAT Bibles and courses trusted by law school applicants",
    description: "PowerScore is best known for its LSAT Bible trilogy covering Logic Games, Logical Reasoning, and Reading Comprehension. The company also offers full courses, tutoring, and admissions consulting for law school applicants seeking comprehensive support.",
    category: "lsat",
    tags: ["LSAT Bible", "logic games", "law school", "admissions consulting", "tutoring", "courses"],
    url: "https://www.powerscore.com",
    pricing: "paid",
    featured: false,
    logo: "💪",
    domain: "powerscore.com",
    pros: [
      "LSAT Bible trilogy is widely regarded as essential LSAT study material",
      "Comprehensive coverage of Logic Games, Logical Reasoning, and Reading Comprehension",
      "Full courses, private tutoring, and admissions consulting available",
      "Strong community and instructor expertise in LSAT strategy",
    ],
    cons: [
      "Books alone may not be sufficient without supplemental practice tests",
      "Full courses are priced at premium levels",
      "Primarily focused on LSAT — limited offerings for other exams",
    ],
    useCases: [
      "Law school applicant using the LSAT Bible trilogy as a self-study foundation",
      "Student seeking comprehensive LSAT preparation from books through tutoring and admissions help",
      "LSAT taker struggling with Logic Games who needs specialized strategy instruction",
    ],
  },
  {
    slug: "achievable",
    name: "Achievable",
    tagline: "Modern test prep for financial and professional exams",
    description: "Achievable provides streamlined online prep for professional certification exams including the SIE, Series 7, Series 63, and other FINRA exams. The platform uses spaced repetition and adaptive learning to help candidates pass on their first attempt.",
    category: "professional-certifications",
    tags: ["FINRA", "Series 7", "SIE", "financial certifications", "spaced repetition", "adaptive learning"],
    url: "https://achievable.me",
    pricing: "paid",
    featured: false,
    logo: "✅",
    domain: "achievable.me",
    pros: [
      "Spaced repetition algorithm optimizes retention of exam material",
      "Adaptive learning focuses study time on weakest areas",
      "Streamlined platform specifically designed for FINRA and financial exams",
      "Modern interface with mobile-friendly study experience",
    ],
    cons: [
      "Limited to financial certification exams — not a general test prep platform",
      "Smaller catalog of exams compared to broader competitors",
      "Less supplemental material like video lessons compared to larger platforms",
    ],
    useCases: [
      "Finance professional studying for the SIE or Series 7 exam",
      "Career changer needing to pass FINRA licensing exams efficiently",
      "Candidate wanting adaptive learning to maximize study time before an exam deadline",
    ],
  },
  {
    slug: "target-test-prep",
    name: "Target Test Prep",
    tagline: "Data-driven GMAT quant prep with smart analytics",
    description: "Target Test Prep specializes in GMAT quantitative preparation with a structured, analytics-driven approach. The platform breaks down quant concepts into manageable chapters and uses performance data to guide students through an efficient study progression.",
    category: "gre-gmat",
    tags: ["GMAT", "quantitative", "analytics", "structured study", "GRE", "data-driven"],
    url: "https://www.targettestprep.com",
    pricing: "paid",
    featured: false,
    logo: "🎯",
    domain: "targettestprep.com",
    pros: [
      "Specialized in GMAT quantitative preparation with deep concept coverage",
      "Structured chapter-by-chapter progression builds skills systematically",
      "Analytics-driven approach identifies weak areas and guides study order",
      "Strong track record of quant score improvements for dedicated students",
    ],
    cons: [
      "Focused primarily on quantitative — does not cover verbal sections in the same depth",
      "Self-paced format requires discipline and self-motivation",
      "Less known than larger brands despite strong results",
    ],
    useCases: [
      "GMAT test-taker wanting to maximize their quantitative score with structured prep",
      "Student struggling with GMAT math who needs systematic concept building",
      "GRE quant student seeking data-driven study progression through analytics",
    ],
  },
  {
    slug: "grindsat",
    name: "GrindSAT",
    tagline: "Free SAT practice with topic filters, explanations and games",
    description: "GrindSAT is a free practice site for SAT Math and Reading & Writing, built by an independent developer. You can filter questions by topic and difficulty, read explanations and practise through question-based games, with a built-in graphing calculator. It is not affiliated with College Board and offers no full-length adaptive tests or tutoring, so use it for drilling alongside official practice exams.",
    category: "sat-act",
    tags: ["sat","practice questions","free","test prep","study games"],
    url: "https://www.grindsat.com/",
    pricing: "free",
    featured: false,
    logo: "📝",
    domain: "grindsat.com",
    pros: [
          "Completely free",
          "Filter questions by topic and difficulty",
          "Explanations for practice questions",
          "Game modes make drilling less tedious"
    ],
    cons: [
          "No full-length adaptive practice tests",
          "No ACT coverage",
          "Independent project with no instruction or tutoring"
    ],
    useCases: [
          "Drilling a weak SAT Math topic",
          "Squeezing in short practice sessions between classes",
          "Supplementing official practice tests with extra questions"
    ],
  },
  {
    slug: "certsprint",
    name: "CertSprint",
    tagline: "Independent IT certification practice tests with explanations and diagnostics",
    description: "CertSprint offers independent practice questions for IT certifications including CompTIA A+, Network+, Security+ and CySA+, Microsoft SC-200 and BTL1, with explanations and performance-based exercises. A free diagnostic of 20 questions per certification helps find study gaps before you pay for one-time access. It is not an official provider, its questions are not real exam items, and it makes no pass guarantee.",
    category: "professional-certifications",
    tags: ["it certification","comptia","practice tests","security+","exam prep"],
    url: "https://getcertsprint.com/",
    pricing: "freemium",
    featured: false,
    logo: "🎓",
    domain: "getcertsprint.com",
    pros: [
          "Free 20-question diagnostic per certification with no account",
          "One-time pricing instead of a subscription",
          "Includes performance-based question practice",
          "Available in several languages"
    ],
    cons: [
          "Covers only six certifications",
          "Practice questions only, with no video courses or labs",
          "Newer provider with no pass guarantee"
    ],
    useCases: [
          "Finding weak areas before booking a CompTIA exam",
          "Drilling Security+ or Network+ practice questions",
          "Adding low-cost practice alongside an official study guide"
    ],
  },
  {
    slug: "lsat-lens",
    name: "LSAT Lens",
    tagline: "Turn LawHub practice test reports into a list of question types to study",
    description: "LSAT Lens reads a completed LawHub score report and shows which Logical Reasoning and Reading Comprehension question types cost you the most points. You can upload the PDF or use an optional browser extension, then follow recent and lifetime accuracy. Three saved tests are free, and unlimited history costs $7.99 a month. It is independent of LSAC and does not claim to raise scores.",
    category: "lsat",
    tags: ["lsat","practice test analysis","lawhub","study plan","law school"],
    url: "https://www.lsatlens.store",
    pricing: "freemium",
    featured: false,
    logo: "🔍",
    domain: "lsatlens.store",
    pros: [
          "Breaks results down by question type",
          "Three saved tests are free",
          "Tracks accuracy over time",
          "Low monthly price"
    ],
    cons: [
          "Needs completed LawHub tests to work",
          "Does not include lessons or practice questions",
          "The company says score gains have not been proven"
    ],
    useCases: [
          "Finding weak question types after a practice test",
          "Self-studying student planning the next week",
          "Tutor reviewing a student's recent tests"
    ],
  },
];
