// All homepage text, projects and programmes live here, so the site can be updated without touching the
// section components. Entries marked "sample" are placeholders: replace them with real K Creative work.

const u = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const site = {
  name: "K Creative",
  tagline: "Creative agency & video-editing academy",
  email: "hello@kcreative.example", // TODO: real address
  phone: "+91 00000 00000", // TODO: real number
  location: "India", // TODO: city
  showreelUrl: "", // TODO: 30–45 s intro video (MP4 or hosted link)
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "Our Work", href: "#work" },
  { label: "Academy", href: "#academy" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const intro = {
  eyebrow: "The agency",
  statement:
    "We are a creative studio that makes brands move — through cinematic video, websites that work hard, and an academy that trains the next generation of editors.",
  stats: [
    { value: "100+", label: "Video projects delivered" },
    { value: "4", label: "Core offerings" },
    { value: "30", label: "Day live mentorship" },
    { value: "6 mo", label: "Course access" },
  ],
};

export type Offering = {
  no: string;
  title: string;
  group: "Our Work" | "Academy";
  summary: string;
  points: string[];
  href: string;
  cta: string;
  image: string;
};

export const offerings: Offering[] = [
  {
    no: "01",
    title: "Video Production",
    group: "Our Work",
    summary: "Brand films, commercials and social content shot and edited to stop the scroll.",
    points: ["Brand films & commercials", "Product videos", "Café & restaurant films", "Social media content"],
    href: "#video-work",
    cta: "See video work",
    image: u("photo-1492691527719-9d1e07e534b4", 900),
  },
  {
    no: "02",
    title: "Website Design",
    group: "Our Work",
    summary: "Fast, beautiful websites for cafés, food brands, studios and businesses.",
    points: ["Cafés & restaurants", "Food & beverage brands", "Photography studios", "Corporate businesses"],
    href: "#web-work",
    cta: "See websites",
    image: u("photo-1559028012-481c04fa702d", 900),
  },
  {
    no: "03",
    title: "Recorded Courses",
    group: "Academy",
    summary: "Self-paced video-editing courses with six months of access and weekly doubt sessions.",
    points: ["Structured modules & lessons", "Progress tracking", "Weekly group doubt-clearing", "Private student community"],
    href: "#courses",
    cta: "Browse courses",
    image: u("photo-1574717024653-61fd2cf4d44d", 900),
  },
  {
    no: "04",
    title: "Live Training",
    group: "Academy",
    summary: "A 30-day instructor-led group mentorship, ending in a final project evaluation.",
    points: ["Live classes & assignments", "Instructor feedback", "Final project evaluation", "Client-project opportunities"],
    href: "#live",
    cta: "View programme",
    image: u("photo-1485846234645-a62644f84728", 900),
  },
];

export const videoCategories = [
  "All",
  "Brand Films",
  "Commercials",
  "Product",
  "Café & Restaurant",
  "Social Media",
  "Behind the Scenes",
] as const;
export type VideoCategory = Exclude<(typeof videoCategories)[number], "All">;

export type VideoProject = {
  title: string;
  client: string;
  category: VideoCategory;
  year: string;
  duration: string;
  thumbnail: string;
  /** MP4 or embeddable URL. Leave empty until the final file is uploaded. */
  videoUrl?: string;
  description: string;
};

export const videoProjects: VideoProject[] = [
  { title: "Morning Rituals", client: "Sample café client", category: "Café & Restaurant", year: "2026", duration: "1:12", thumbnail: u("photo-1554118811-1e0d58224f24"), description: "A slow, warm brand film capturing the first hour of a neighbourhood café." },
  { title: "Built to Last", client: "Sample product brand", category: "Product", year: "2026", duration: "0:45", thumbnail: u("photo-1523275335684-37898b6baf30"), description: "Macro product film with precision lighting and rhythmic cuts." },
  { title: "The Table", client: "Sample restaurant", category: "Café & Restaurant", year: "2025", duration: "1:30", thumbnail: u("photo-1517248135467-4c7edcad34c4"), description: "Dinner-service story told through the kitchen and the guests." },
  { title: "Behind the Lens", client: "K Creative", category: "Behind the Scenes", year: "2026", duration: "2:05", thumbnail: u("photo-1485846234645-a62644f84728"), description: "How a two-day commercial shoot comes together." },
  { title: "Taste in Motion", client: "Sample F&B brand", category: "Commercials", year: "2025", duration: "0:30", thumbnail: u("photo-1504674900247-0877df9cc836"), description: "A 30-second spot built for TV and pre-roll." },
  { title: "Stories, Daily", client: "Sample lifestyle brand", category: "Social Media", year: "2026", duration: "0:20", thumbnail: u("photo-1492691527719-9d1e07e534b4"), description: "A month of vertical reels with a consistent visual system." },
  { title: "Who We Are", client: "Sample corporate client", category: "Brand Films", year: "2025", duration: "2:40", thumbnail: u("photo-1542744173-8e7e53415bb0"), description: "Company culture film for hiring and investor decks." },
  { title: "Frame by Frame", client: "Sample photo studio", category: "Brand Films", year: "2026", duration: "1:05", thumbnail: u("photo-1516035069371-29a1b244cc32"), description: "Brand film for a photography studio's relaunch." },
];

export type WebProject = {
  title: string;
  client: string;
  industry: string;
  description: string;
  desktop: string;
  mobile: string;
  url?: string;
};

export const webProjects: WebProject[] = [
  { title: "Brew House", client: "Sample café client", industry: "Café & Restaurant", description: "Menu, table booking and Instagram-fed gallery, built to load fast on mobile.", desktop: u("photo-1501339847302-ac426a4a7cbb", 1400), mobile: u("photo-1554118811-1e0d58224f24", 600), url: "" },
  { title: "Studio North", client: "Sample photography studio", industry: "Photography", description: "Portfolio-first site with client galleries and session enquiries.", desktop: u("photo-1516035069371-29a1b244cc32", 1400), mobile: u("photo-1492691527719-9d1e07e534b4", 600), url: "" },
  { title: "Meridian Group", client: "Sample corporate client", industry: "Corporate", description: "Clear service pages, case studies and a careers section.", desktop: u("photo-1460925895917-afdab827c52f", 1400), mobile: u("photo-1531297484001-80022131f5a1", 600), url: "" },
];

export type Course = {
  title: string;
  level: string;
  lessons: number;
  hours: string;
  price: string;
  image: string;
  curriculum: string[];
};

export const academy = {
  intro:
    "K Creative Academy teaches video editing the way we work for clients — practical, project-based and built for real briefs.",
  recorded: {
    title: "Recorded Courses",
    summary: "Learn at your own pace with structured modules, lesson-by-lesson progress and secure streaming.",
    features: [
      "Six months of access after activation",
      "Course modules, lessons and progress tracking",
      "Weekly group doubt-clearing sessions",
      "Private student community",
      "Secure video streaming",
      "Online payment via Razorpay",
    ],
  },
  courses: [
    { title: "Video Editing Foundations", level: "Beginner", lessons: 32, hours: "8 h", price: "₹ —", image: u("photo-1574717024653-61fd2cf4d44d", 800), curriculum: ["Interface & workflow", "Cutting for story", "Colour basics", "Sound & export"] },
    { title: "Reels & Social Editing", level: "Intermediate", lessons: 24, hours: "6 h", price: "₹ —", image: u("photo-1531297484001-80022131f5a1", 800), curriculum: ["Hooks & pacing", "Captions & motion text", "Transitions", "Platform exports"] },
    { title: "Commercial Editing", level: "Advanced", lessons: 28, hours: "9 h", price: "₹ —", image: u("photo-1485846234645-a62644f84728", 800), curriculum: ["Brief to edit", "Grading for brands", "Sound design", "Client revisions"] },
  ] as Course[],
  live: {
    title: "Live Video Editing Training",
    duration: "30 days",
    format: "Instructor-led group mentorship",
    nextBatch: "Next batch dates announced soon",
    seats: "Limited seats per batch",
    price: "Pricing on enquiry",
    schedule: [
      { week: "Week 1", topic: "Editing fundamentals & workflow" },
      { week: "Week 2", topic: "Story, pacing and sound" },
      { week: "Week 3", topic: "Colour, motion text and social formats" },
      { week: "Week 4", topic: "Final project & evaluation" },
    ],
    features: [
      "Live class links for every session",
      "Assignment submissions with instructor feedback",
      "Progress tracking and private batch community",
      "Final project evaluation",
      "Selected students work on real client projects",
    ],
  },
};

export const about = {
  title: "A studio that creates — and teaches what it creates.",
  body: [
    "K Creative began as a video production studio working with cafés, restaurants and growing brands. As the work grew, so did the craft: websites, campaigns and full brand stories.",
    "The Academy is how we give that craft back. Everything we teach comes from real client work, and our strongest students get the chance to join live projects.",
  ],
  values: [
    { title: "Craft first", text: "Every frame and every pixel is considered." },
    { title: "Clear process", text: "Simple briefs, honest timelines, no confusion." },
    { title: "Learn by doing", text: "Students edit real briefs, not just tutorials." },
  ],
};

export const enquiryTopics = ["Video Production", "Website Design", "Recorded Courses", "Live Training", "Something else"];
