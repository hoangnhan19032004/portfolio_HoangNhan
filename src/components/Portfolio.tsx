"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowRight,
  ArrowUp,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Facebook,
  FileText,
  Github,
  Languages,
  Layers3,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  Sun,
  User,
  X,
} from "lucide-react";
import { createPortal } from "react-dom";
import {
  siBootstrap,
  siC,
  siCplusplus,
  siCss,
  siDocker,
  siDotnet,
  siExpress,
  siFigma,
  siFirebase,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siKotlin,
  siLinux,
  siMongodb,
  siMysql,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siOpenjdk,
  siPostman,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProjectTitle, PROJECTS, type Locale, type Project } from "@/lib/projects";

const PROFILE = {
  name: "CodeWithHN",
  role: "Full-Stack Developer",
  location: "Ho Chi Minh City, Vietnam",
  email: "hoangnhan93204@gmail.com",
  phone: "+84 903 126 432",
  summary:
    "Lập trình viên web đam mê xây dựng sản phẩm hiệu năng cao, chú trọng UI/UX tinh gọn và kiến trúc bền vững. Luôn tìm hiểu về React, Node.js, .NET, SQL, quan tâm đến DevOps, Cloud-native và bảo mật, với mục tiêu tạo ra sản phẩm trải nghiệm tốt, vận hành ổn định và an toàn.",
  summaryEn:
    "A web developer passionate about building high-performance products with thoughtful UI/UX and sustainable architecture. I work with React, Node.js, .NET, and SQL, and I'm interested in DevOps, cloud-native technologies, and security.",
  socials: {
    github: "https://github.com/hoangnhan19032004",
    linkedin: "https://www.linkedin.com/in/nh%C3%A2n-ho%C3%A0ng-348a89380/",
    facebook: "https://www.facebook.com/hoangnhan.9304",
    website: "https://yourdomain.dev",
    cv: "/[en] CV-PhanNguyenHoangNhan.pdf",
  },
};

const SKILLS = [
  { subject: "React", A: 92 },
  { subject: "Node.js", A: 88 },
  { subject: ".NET", A: 80 },
  { subject: "SQL", A: 75 },
  { subject: "DevOps", A: 60 },
  { subject: "Security", A: 65 },
];

const TECH_STACK = [
  "React / Next.js",
  "Nuxt.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "C#",
  "Java",
  "Python",
  "C",
  "C++",
  "Kotlin",
  "ASP.NET Core",
  "Node.js / Express",
  "EF Core",
  "SQL Server",
  "MySQL",
  "MongoDB",
  "Firebase",
  "Supabase",
  "Linux",
  "VS Code",
  "Docker",
  "Git",
  "GitHub",
  "Netlify",
  "Postman",
  "Figma",
  "AI Agents",
];

const TECHNOLOGIES = [
  { name: "React", icon: siReact, color: "#61DAFB" },
  { name: "Next.js", icon: siNextdotjs, color: "#F8FAFC" },
  { name: "Nuxt.js", icon: siNuxt, color: "#00DC82" },
  { name: "TypeScript", icon: siTypescript, color: "#3178C6" },
  { name: "JavaScript", icon: siJavascript, color: "#F7DF1E" },
  { name: "HTML5", icon: siHtml5, color: "#E34F26" },
  { name: "CSS", icon: siCss, color: "#663399" },
  { name: "Tailwind CSS", icon: siTailwindcss, color: "#06B6D4" },
  { name: "Bootstrap", icon: siBootstrap, color: "#7952B3" },
  { name: "Node.js", icon: siNodedotjs, color: "#5FA04E" },
  { name: "Express", icon: siExpress, color: "#F8FAFC" },
  { name: "ASP.NET Core", icon: siDotnet, color: "#512BD4" },
  { name: "C#", icon: siDotnet, color: "#512BD4" },
  { name: "Java", icon: siOpenjdk, color: "#F89820" },
  { name: "Python", icon: siPython, color: "#3776AB" },
  { name: "C", icon: siC, color: "#A8B9CC" },
  { name: "C++", icon: siCplusplus, color: "#00599C" },
  { name: "Kotlin", icon: siKotlin, color: "#7F52FF" },
  { name: "SQL Server", icon: null, color: "#CC2927" },
  { name: "MySQL", icon: siMysql, color: "#4479A1" },
  { name: "MongoDB", icon: siMongodb, color: "#47A248" },
  { name: "Firebase", icon: siFirebase, color: "#FFCA28" },
  { name: "Supabase", icon: siSupabase, color: "#3FCF8E" },
  { name: "Linux", icon: siLinux, color: "#FCC624" },
  { name: "Docker", icon: siDocker, color: "#2496ED" },
  { name: "VS Code", icon: null, color: "#007ACC" },
  { name: "Git", icon: siGit, color: "#F05032" },
  { name: "GitHub", icon: siGithub, color: "#F8FAFC" },
  { name: "Netlify", icon: siNetlify, color: "#00C7B7" },
  { name: "Postman", icon: siPostman, color: "#FF6C37" },
  { name: "Figma", icon: siFigma, color: "#F24E1E" },
  { name: "AI Agents", icon: null, color: "#A78BFA" },
];

const TECHNOLOGY_ROW_SIZES = [9, 8, 8, 7];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const heroTextStagger = {
  hidden: {},
  show: { transition: { delayChildren: 0.08, staggerChildren: 0.11 } },
};

const heroTextReveal = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

const COPY = {
  vi: {
    navHome: "Trang chủ",
    navProjects: "Dự án",
    navExperience: "Kinh nghiệm",
    navContact: "Liên hệ",
    switchLanguage: "Switch language to English",
    switchThemeToLight: "Chuyển sang giao diện sáng",
    switchThemeToDark: "Chuyển sang giao diện tối",
    openCv: "Mở CV của Hoàng Nhân dạng PDF",
    available: "Đang mở nhận dự án thú vị",
    entryEyebrow: "FRONTEND DEVELOPER · CREATIVE CODING",
    entryTitle: "Khám phá thế giới số của",
    entryDescription: "Một không gian tương tác về giao diện, chuyển động và những trải nghiệm web mình yêu thích.",
    entryButton: "Khám phá portfolio",
    entryHint: "Tự động vào sau 15 giây · nhấn để vào ngay",
    introduction: "Tôi là",
    contactMe: "Liên hệ",
    viewCv: "Xem CV",
    skills: "Kỹ năng tổng quan",
    skillsSubtitle: "Ma trận năng lực cốt lõi",
    skillsStatus: "ĐANG HOẠT ĐỘNG",
    skillsIndex: "NĂNG LỰC",
    skillsModules: "6 NĂNG LỰC CỐT LÕI",
    projects: "Dự án nổi bật",
    projectsSubtitle: "Những sản phẩm mà tôi đã tham gia và học hỏi được nhiều nhất",
    technologies: "Công nghệ sử dụng",
    technologiesSubtitle: "Các ngôn ngữ, framework và công cụ mình sử dụng để xây dựng sản phẩm.",
    searchProjects: "Tìm theo tên dự án hoặc công nghệ...",
    allTechnologies: "Tất cả công nghệ",
    clearFilters: "Xóa bộ lọc",
    showingProjects: (count: number) => `Hiển thị ${count}/${PROJECTS.length} dự án`,
    noProjects: "Không tìm thấy dự án phù hợp. Hãy thử từ khóa hoặc bộ lọc khác.",
    projectDetails: "Xem chi tiết",
    caseStudy: "Case study",
    openCaseStudy: "Mở trang dự án",
    contextLabel: "Bối cảnh",
    approachLabel: "Cách tiếp cận",
    highlightsLabel: "Trọng tâm triển khai",
    close: "Đóng",
    project: "Dự án",
    demo: "Xem demo",
    source: "Mã nguồn",
    experience: "Kinh nghiệm",
    experienceSubtitle: "Hành trình từ dự án thực tế đến môi trường doanh nghiệp",
    contactTitle: "Liên hệ hợp tác",
    contactSubtitle: "Mình sẽ phản hồi trong 24h",
    contactDescription: "Bạn có dự án thú vị, cần tư vấn kiến trúc hay tối ưu hệ thống? Hãy nhắn mình nhé.",
    email: "Email",
    chatName: "Trợ lý của Hoàng Nhân",
    online: "Đang sẵn sàng",
    closeChat: "Đóng cửa sổ chat",
    startConversation: "Bắt đầu cuộc trò chuyện",
    chatIntro: "Vui lòng cung cấp họ tên và email để lưu lại phiên chat và nhận phản hồi.",
    fullName: "Họ và tên",
    emailAddress: "Địa chỉ email",
    creatingSession: "Đang tạo phiên...",
    startChat: "Bắt đầu chat",
    thinking: "Đang suy nghĩ...",
    chatInactivityWarning: "Thông báo: Nếu bạn không phản hồi, phiên chat sẽ tự động kết thúc sau 180 giây. Bộ đếm bắt đầu từ tin nhắn này.",
    chatEnded: "Phiên chat đã kết thúc do không có phản hồi. Bạn có thể bắt đầu cuộc trò chuyện mới.",
    chatSaveError: "Không thể đồng bộ tin nhắn. Vui lòng thử lại.",
    chatPlaceholder: "Đặt câu hỏi bất kỳ...",
    chatInput: "Tin nhắn",
    sendMessage: "Gửi tin nhắn",
    savedSession: "Phiên chat được lưu để Hoàng Nhân có thể tiếp tục phản hồi.",
    openChat: "Mở chat với trợ lý AI",
    backToTop: "Về đầu trang",
    allRightsReserved: "Bảo lưu mọi quyền.",
  },
  en: {
    navHome: "Home",
    navProjects: "Projects",
    navExperience: "Experience",
    navContact: "Contact",
    switchLanguage: "Chuyển ngôn ngữ sang tiếng Việt",
    switchThemeToLight: "Switch to light theme",
    switchThemeToDark: "Switch to dark theme",
    openCv: "Open Hoang Nhan's CV as a PDF",
    available: "Open to exciting opportunities",
    entryEyebrow: "FRONTEND DEVELOPER · CREATIVE CODING",
    entryTitle: "Explore the digital world of",
    entryDescription: "An interactive space for interfaces, motion, and the web experiences I love to build.",
    entryButton: "Enter portfolio",
    entryHint: "Entering automatically in 15 seconds · click to enter now",
    introduction: "I'm",
    contactMe: "Get in touch",
    viewCv: "View CV",
    skills: "Skills overview",
    skillsSubtitle: "Core competency matrix",
    skillsStatus: "SYSTEM ONLINE",
    skillsIndex: "SKILL INDEX",
    skillsModules: "6 CORE SKILLS",
    projects: "Featured projects",
    projectsSubtitle: "Selected projects I've built and learned from",
    technologies: "Technology stack",
    technologiesSubtitle: "Languages, frameworks, and tools I use to build products.",
    searchProjects: "Search projects or technologies...",
    allTechnologies: "All technologies",
    clearFilters: "Clear filters",
    showingProjects: (count: number) => `Showing ${count} of ${PROJECTS.length} projects`,
    noProjects: "No projects found. Try another search term or filter.",
    projectDetails: "View details",
    caseStudy: "Case study",
    openCaseStudy: "Open project page",
    contextLabel: "Project context",
    approachLabel: "Approach",
    highlightsLabel: "Key focus",
    close: "Close",
    project: "Project",
    demo: "Live demo",
    source: "Source code",
    experience: "Experience",
    experienceSubtitle: "From hands-on team projects to enterprise software",
    contactTitle: "Let's work together",
    contactSubtitle: "I usually respond within 24 hours",
    contactDescription: "Have an interesting project, need architecture advice, or want to improve a system? Let's talk.",
    email: "Email",
    chatName: "Hoang Nhan's assistant",
    online: "Online",
    closeChat: "Close chat window",
    startConversation: "Start a conversation",
    chatIntro: "Share your name and email to save this chat and receive a reply.",
    fullName: "Full name",
    emailAddress: "Email address",
    creatingSession: "Starting session...",
    startChat: "Start chat",
    thinking: "Thinking...",
    chatInactivityWarning: "Notice: If you don't reply, this chat will end automatically in 180 seconds. The timer starts with this message.",
    chatEnded: "This chat ended after a period of inactivity. You can start a new conversation.",
    chatSaveError: "Unable to sync your message. Please try again.",
    chatPlaceholder: "Ask me anything...",
    chatInput: "Message",
    sendMessage: "Send message",
    savedSession: "This chat is saved so Hoang Nhan can follow up with you.",
    openChat: "Open AI assistant",
    backToTop: "Back to top",
    allRightsReserved: "All rights reserved.",
  },
} as const;

type ExperienceProject = {
  name: string;
  href: string;
  linkLabel: string;
};

type ExperienceEntry = {
  period: string;
  role: string;
  organization: string;
  description: string;
  technologies: string[];
  projects?: ExperienceProject[];
};

const EXPERIENCE = {
  vi: [
    {
      period: "2026",
      role: "Thực tập sinh Lập trình",
      organization: "FPT Telecom · ISC – Trung tâm Hệ thống thông tin",
      description: "Phát triển API và giao diện web, tập trung xây dựng các tính năng với Nuxt và Vue.",
      technologies: ["Nuxt", "Vue", "API"],
    },
    {
      period: "2025",
      role: "Lập trình ứng dụng di động",
      organization: "Ứng dụng đặt lịch salon · Dự án nhóm",
      description: "Phát triển ứng dụng đặt lịch bằng Flutter, tích hợp Firebase Authentication và luồng đặt lịch cho khách hàng.",
      technologies: ["Flutter", "Firebase Authentication"],
    },
    {
      period: "2024",
      role: "Lập trình viên Web MVC",
      organization: "Website mua sắm sách điện tử · Dự án nhóm",
      description: "Xây dựng website bán sách theo mô hình MVC, tích hợp thanh toán MoMo, VNPay và chức năng quản lý đơn hàng.",
      technologies: ["MVC", "MoMo", "VNPay"],
    },
    {
      period: "2023",
      role: "UI/UX & Full-stack Developer",
      organization: "Website đặt lịch cắt tóc · Dự án nhóm",
      description: "Thiết kế giao diện, tối ưu trải nghiệm đặt lịch và phát triển website với React cùng Node.js.",
      technologies: ["UI/UX", "React", "Node.js"],
    },
    {
      period: "2022",
      role: "Phát triển Web & Ứng dụng Desktop",
      organization: "Swebi Coffee · Phần mềm quản lý thư viện",
      description: "Xây dựng website giới thiệu và bán hàng cho Swebi Coffee; đồng thời phát triển phần mềm quản lý thư viện bằng C#.",
      technologies: ["E-commerce", "C#", "Desktop App"],
    },
  ],
  en: [
    {
      period: "2026",
      role: "Software Developer",
      organization: "FPT Telecom · ISC – Information Systems Center",
      description: "Develop APIs and web interfaces, building product features with Nuxt and Vue.",
      technologies: ["Nuxt", "Vue", "APIs"],
    },
    {
      period: "2025",
      role: "Mobile App Developer",
      organization: "Salon Booking App · Team project",
      description: "Developed a booking app with Flutter, integrating Firebase Authentication and the customer appointment flow.",
      technologies: ["Flutter", "Firebase Authentication"],
    },
    {
      period: "2024",
      role: "Web MVC Developer",
      organization: "E-book Shopping Website · Team project",
      description: "Built an MVC-based book store with MoMo and VNPay payment integration and order management.",
      technologies: ["MVC", "MoMo", "VNPay"],
    },
    {
      period: "2023",
      role: "UI/UX & Full-stack Developer",
      organization: "Hair Salon Booking Website · Team project",
      description: "Designed the user experience and developed a salon booking website with React and Node.js.",
      technologies: ["UI/UX", "React", "Node.js"],
    },
    {
      period: "2022",
      role: "Web & Desktop Application Developer",
      organization: "Swebi Coffee · Library Management Software",
      description: "Built a brand and e-commerce website for Swebi Coffee, plus a C# desktop application for library management.",
      technologies: ["E-commerce", "C#", "Desktop App"],
      projects: [
        {
          name: "Swebi Coffee",
          href: "https://github.com/hoangnhan19032004/Web_CuaHangCafe_MainSwebi",
          linkLabel: "Swebi Coffee source",
        },
        {
          name: "Library Management",
          href: "https://github.com/hoangnhan19032004/QLTV",
          linkLabel: "QLTV source",
        },
      ],
    },
  ],
} satisfies Record<Locale, ExperienceEntry[]>;

function SectionTitle({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: any;
  title: string;
  subtitle?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="section-title mb-6 flex items-center gap-3"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.65 }}
      transition={prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-title-icon section-icon rounded-2xl border border-white/10 bg-white/5 p-2 shadow-lg shadow-sky-500/10">
        <Icon className="h-5 w-5 text-sky-300" />
      </div>
      <div className="section-title-copy">
        <h2 className="text-xl font-semibold tracking-tight text-white">{title}</h2>
        {subtitle && <p className="-mt-0.5 text-sm text-slate-300">{subtitle}</p>}
      </div>
    </motion.div>
  );
}

function ScrollRevealSection({
  id,
  className,
  children,
}: React.PropsWithChildren<{ id: string; className: string }>) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

function NavBar({
  locale,
  onLocaleChange,
}: {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}) {
  const [dark, setDark] = React.useState(true);

  React.useEffect(() => {
    const root = window.document.documentElement;
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const initialDark = savedTheme ? savedTheme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(initialDark);
    root.classList.toggle("dark", initialDark);
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    window.localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    window.document.documentElement.classList.toggle("dark", nextDark);
  };

  return (
    <div className="site-navbar fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-950/50 backdrop-blur-xl">
      <div className="site-navbar-inner mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-[0.2em] text-white uppercase">
          {PROFILE.name}
        </Link>
        <nav className="portfolio-nav" aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}>
          <Link className="nav-link" href="/home">{COPY[locale].navHome}</Link>
          <Link className="nav-link" href="/projects">{COPY[locale].navProjects}</Link>
          <Link className="nav-link" href="/experience">{COPY[locale].navExperience}</Link>
          <Link className="nav-link" href="/technologies">{COPY[locale].technologies}</Link>
          <Link className="nav-link" href="/contact">{COPY[locale].navContact}</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onLocaleChange(locale === "vi" ? "en" : "vi")}
            aria-label={COPY[locale].switchLanguage}
            className="gap-1.5 rounded-full px-2.5 text-xs font-bold text-white"
          >
            <Languages className="h-4 w-4" />
            {locale.toUpperCase()}
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? COPY[locale].switchThemeToLight : COPY[locale].switchThemeToDark}>
            {dark ? <Sun className="h-5 w-5 text-white" /> : <Moon className="h-5 w-5 text-white" />}
          </Button>
          <a className="hidden xl:block" href={PROFILE.socials.github} target="_blank" rel="noreferrer">
            <Button variant="ghost" size="icon" aria-label="GitHub">
              <Github className="h-5 w-5 text-white" />
            </Button>
          </a>
          <a className="hidden xl:block" href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">
            <Button variant="ghost" size="icon" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5 text-white" />
            </Button>
          </a>
          <a className="hidden xl:block" href={PROFILE.socials.facebook} target="_blank" rel="noreferrer">
            <Button variant="ghost" size="icon" aria-label="Facebook">
              <Facebook className="h-5 w-5 text-white" />
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}

type AssistantVoiceState = "idle" | "speaking" | "ended" | "unsupported" | "error";
type AssistantSceneBounds = Pick<DOMRect, "left" | "top" | "width" | "height">;

const PORTFOLIO_NARRATION = {
  vi: "Xin chào! Mình là trợ lý ảo của Hoàng Nhân. Chào mừng bạn đến với trang cá nhân của Hoàng Nhân, một lập trình viên ở Thành phố Hồ Chí Minh. Bạn có thể xem các dự án nổi bật, kỹ năng và công nghệ được sử dụng. Nếu muốn hợp tác, hãy xem mục Dự án và gửi lời nhắn qua phần Liên hệ. Chúc bạn có một trải nghiệm thật thú vị!",
  en: "Hello, I'm Hoang Nhan's virtual assistant. Welcome to the portfolio of Hoang Nhan, a Full-Stack Developer based in Ho Chi Minh City. Explore selected projects, skills, and technologies including React, Next.js, Node.js, .NET, and SQL. If you're looking for a developer to build something new with, take a look at the project case studies and get in touch through the Contact section. Enjoy exploring!",
} satisfies Record<Locale, string>;

type AssistantIntroductionSnapshot = {
  open: boolean;
  locale: Locale;
  voiceState: AssistantVoiceState;
  sceneBounds: AssistantSceneBounds | null;
};

const CLOSED_ASSISTANT_INTRODUCTION: AssistantIntroductionSnapshot = {
  open: false,
  locale: "vi",
  voiceState: "idle",
  sceneBounds: null,
};

let assistantIntroductionSnapshot = CLOSED_ASSISTANT_INTRODUCTION;
let assistantSpeechRequestId = 0;
const assistantIntroductionListeners = new Set<() => void>();

function subscribeToAssistantIntroduction(listener: () => void) {
  assistantIntroductionListeners.add(listener);
  return () => {
    assistantIntroductionListeners.delete(listener);
  };
}

function getAssistantIntroductionSnapshot() {
  return assistantIntroductionSnapshot;
}

function updateAssistantIntroduction(patch: Partial<AssistantIntroductionSnapshot>) {
  const next = { ...assistantIntroductionSnapshot, ...patch };
  const currentBounds = assistantIntroductionSnapshot.sceneBounds;
  const nextBounds = next.sceneBounds;
  const sameBounds = currentBounds === nextBounds || (
    currentBounds !== null &&
    nextBounds !== null &&
    currentBounds.left === nextBounds.left &&
    currentBounds.top === nextBounds.top &&
    currentBounds.width === nextBounds.width &&
    currentBounds.height === nextBounds.height
  );

  if (
    assistantIntroductionSnapshot.open === next.open &&
    assistantIntroductionSnapshot.locale === next.locale &&
    assistantIntroductionSnapshot.voiceState === next.voiceState &&
    sameBounds
  ) {
    return;
  }

  assistantIntroductionSnapshot = next;
  assistantIntroductionListeners.forEach((listener) => listener());
}

function getAssistantVoice(locale: Locale) {
  const language = locale === "vi" ? "vi" : "en";
  const localizedVoices = window.speechSynthesis.getVoices().filter((voice) => {
    const voiceLanguage = voice.lang.toLowerCase().replace("_", "-");
    return voiceLanguage === language || voiceLanguage.startsWith(`${language}-`);
  });

  if (locale === "vi") {
    return localizedVoices.find((voice) => /hoaimy|female/i.test(voice.name))
      ?? localizedVoices.find((voice) => voice.lang.toLowerCase().replace("_", "-") === "vi-vn")
      ?? localizedVoices[0];
  }

  return localizedVoices.find((voice) => voice.lang.toLowerCase().replace("_", "-") === "en-us")
    ?? localizedVoices[0];
}

function startAssistantIntroduction(locale: Locale, sceneBounds: AssistantSceneBounds | null) {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    updateAssistantIntroduction({ open: true, locale, sceneBounds, voiceState: "unsupported" });
    return;
  }

  const requestId = ++assistantSpeechRequestId;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(PORTFOLIO_NARRATION[locale]);
  utterance.lang = locale === "vi" ? "vi-VN" : "en-US";
  const voice = getAssistantVoice(locale);
  if (voice) utterance.voice = voice;
  utterance.rate = locale === "vi" ? 0.86 : 0.94;
  utterance.pitch = 1;
  utterance.onstart = () => {
    if (assistantSpeechRequestId === requestId) updateAssistantIntroduction({ voiceState: "speaking" });
  };
  utterance.onend = () => {
    if (assistantSpeechRequestId === requestId) updateAssistantIntroduction({ voiceState: "ended" });
  };
  utterance.onerror = () => {
    if (assistantSpeechRequestId === requestId) updateAssistantIntroduction({ voiceState: "error" });
  };

  updateAssistantIntroduction({ open: true, locale, sceneBounds, voiceState: "speaking" });
  window.speechSynthesis.speak(utterance);
}

function closeAssistantIntroduction() {
  assistantSpeechRequestId += 1;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  updateAssistantIntroduction({ open: false, voiceState: "idle", sceneBounds: null });
}

function AssistantIntroExperience({
  open,
  locale,
  voiceState,
  sceneBounds,
  onClose,
}: {
  open: boolean;
  locale: Locale;
  voiceState: AssistantVoiceState;
  sceneBounds: AssistantSceneBounds | null;
  onClose: () => void;
}) {
  const dialogRef = React.useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    dialog?.focus();

    return () => {
      if (
        previousFocus instanceof HTMLElement &&
        (document.activeElement === dialog || document.activeElement === document.body)
      ) {
        previousFocus.focus();
      }
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, open]);

  const voiceStatus = {
    idle: locale === "vi" ? "Trợ lý đã sẵn sàng" : "The assistant is ready",
    speaking: locale === "vi" ? "Trợ lý đang giới thiệu portfolio" : "The assistant is introducing the portfolio",
    ended: locale === "vi" ? "Đã phát xong lời giới thiệu" : "Introduction finished",
    unsupported: locale === "vi" ? "Trình duyệt này chưa hỗ trợ giọng đọc" : "Speech is not supported in this browser",
    error: locale === "vi" ? "Không thể phát giọng đọc lúc này" : "Voice playback is unavailable right now",
  }[voiceState];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="assistant-intro-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.32 }}
          style={{ pointerEvents: "none" }}
        >
          <motion.section
            ref={dialogRef}
            className="assistant-intro-dialog"
            role="dialog"
            aria-modal="false"
            aria-label={locale === "vi" ? "Trợ lý ảo 3D của Hoàng Nhân" : "Hoang Nhan's 3D virtual assistant"}
            tabIndex={-1}
            onClick={onClose}
          >
            <span className="sr-only" role="status" aria-live="polite">{voiceStatus}</span>

            <div
              className="assistant-intro-visual"
              style={{
                ...(sceneBounds ? {
                  left: `${sceneBounds.left}px`,
                  top: `${sceneBounds.top}px`,
                  width: `${sceneBounds.width}px`,
                  height: `${sceneBounds.height}px`,
                } : {}),
                pointerEvents: sceneBounds ? "auto" : "none",
              }}
              aria-hidden="true"
            >
              <motion.div
                className="assistant-character-stage"
                initial={prefersReducedMotion ? false : {
                  opacity: 0,
                  scale: 0.84,
                  y: 22,
                  rotateX: 7,
                  rotateY: -12,
                }}
                animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0, rotateY: 0 }}
                transition={prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 190, damping: 24, mass: 0.85 }}
              >
                <div
                  className={`assistant-3d-composition ${voiceState === "speaking" ? "assistant-avatar-speaking" : ""}`}
                  style={{
                    "--assistant-character-scale": Math.min(
                      sceneBounds ? sceneBounds.width / 360 : 1,
                      sceneBounds ? sceneBounds.height / 350 : 1,
                    ) * 0.94,
                  } as React.CSSProperties}
                >
                  <Image
                    className="assistant-robot-art"
                    src="/images/assistant-robot-pixabay-9716649.png"
                    alt=""
                    width={640}
                    height={426}
                    draggable={false}
                    sizes="300px"
                  />

                  <div className="assistant-projector-beam" aria-hidden="true" />
                  <div className="assistant-projector-emitter" aria-hidden="true" />

                  <motion.div
                    className="assistant-portrait-arrival"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -24, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.85, delay: 2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="assistant-portrait-card">
                      <Image
                        className="assistant-portrait-image"
                        src="/images/hoang-nhan-portrait.webp"
                        alt=""
                        width={768}
                        height={1365}
                        draggable={false}
                        sizes="160px"
                      />
                      <span className="assistant-portrait-glass" />
                      <span className="assistant-portrait-name"><i /> HOÀNG NHÂN <b>·</b> DEVELOPER</span>
                    </div>
                  </motion.div>
                  <div className="assistant-portrait-orbit assistant-portrait-orbit-one" />
                  <div className="assistant-portrait-orbit assistant-portrait-orbit-two" />
                  <div className="assistant-portrait-platform" />
                </div>
              </motion.div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Hero({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const prefersReducedMotion = useReducedMotion();
  const summary = locale === "vi" ? PROFILE.summary : PROFILE.summaryEn;
  const summaryCharacters = Array.from(summary);
  const [visibleSummaryCharacters, setVisibleSummaryCharacters] = React.useState(0);
  const activeHeroTextStagger = prefersReducedMotion
    ? { hidden: {}, show: { transition: { delayChildren: 0, staggerChildren: 0 } } }
    : heroTextStagger;
  const activeHeroTextReveal = prefersReducedMotion
    ? {
        hidden: heroTextReveal.hidden,
        show: {
          ...heroTextReveal.show,
          transition: { duration: 0, ease: [0.22, 1, 0.36, 1] },
        },
      }
    : heroTextReveal;
  const assistantIntroduction = React.useSyncExternalStore(
    subscribeToAssistantIntroduction,
    getAssistantIntroductionSnapshot,
    () => CLOSED_ASSISTANT_INTRODUCTION,
  );

  React.useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleSummaryCharacters(summaryCharacters.length);
      return;
    }

    let visibleCharacters = 0;
    setVisibleSummaryCharacters(0);
    const intervalId = window.setInterval(() => {
      visibleCharacters += 1;
      setVisibleSummaryCharacters(visibleCharacters);
      if (visibleCharacters >= summaryCharacters.length) {
        window.clearInterval(intervalId);
      }
    }, 18);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion, summaryCharacters.length, summary]);
  const [portalRoot, setPortalRoot] = React.useState<HTMLElement | null>(null);
  const [skillsPullY, setSkillsPullY] = React.useState(0);
  const [isSkillsPulling, setIsSkillsPulling] = React.useState(false);
  const [skillsHidden, setSkillsHidden] = React.useState(false);
  const [skillsCardHeight, setSkillsCardHeight] = React.useState(0);
  const skillsCardTrack = React.useRef<HTMLDivElement>(null);
  const skillsPullStart = React.useRef<{ pointerY: number; pullY: number; maxUp: number } | null>(null);
  const getSkillsCardHeight = () => {
    const card = skillsCardTrack.current?.querySelector(".skills-dashboard-card");
    return card instanceof HTMLElement ? card.offsetHeight : 0;
  };
  const getMaxSkillsPull = () => getSkillsCardHeight();
  const clampSkillsPull = (value: number, maxUp: number) => Math.max(-maxUp, Math.min(70, value));
  const settleSkillsPull = (value: number, maxUp: number) => {
    const hideThreshold = Math.min(90, maxUp * 0.25);
    const shouldHide = maxUp > 0 && (
      skillsHidden
        ? value <= -maxUp + hideThreshold
        : value <= -hideThreshold
    );
    setSkillsHidden(shouldHide);
    setSkillsPullY(shouldHide ? -maxUp : 0);
    setIsSkillsPulling(false);
  };
  const skillsPullScale = skillsCardHeight > 0
    ? 1 - Math.min(Math.abs(skillsPullY) / skillsCardHeight, 1) * 0.035
    : 1;
  const averageSkill = Math.round(
    SKILLS.reduce((total, skill) => total + skill.A, 0) / SKILLS.length,
  );

  React.useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  const toggleAssistantIntroduction = React.useCallback(() => {
    if (skillsHidden) return;
    if (assistantIntroduction.open) {
      closeAssistantIntroduction();
    } else {
      const card = skillsCardTrack.current?.querySelector(".skills-dashboard-card");
      let sceneBounds: AssistantSceneBounds | null = null;
      if (card instanceof HTMLElement) {
        const { left, top, width, height } = card.getBoundingClientRect();
        sceneBounds = { left, top, width, height };
      }
      startAssistantIntroduction(locale, sceneBounds);
    }
  }, [assistantIntroduction.open, locale, skillsHidden]);

  React.useEffect(() => {
    const card = skillsCardTrack.current?.querySelector(".skills-dashboard-card");
    if (!(card instanceof HTMLElement)) return;

    const updateCardHeight = () => setSkillsCardHeight(card.offsetHeight);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(updateCardHeight);
    observer?.observe(card);
    window.addEventListener("resize", updateCardHeight);
    updateCardHeight();
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateCardHeight);
    };
  }, []);

  React.useEffect(() => {
    if (!assistantIntroduction.open) return;

    const card = skillsCardTrack.current?.querySelector(".skills-dashboard-card");
    if (!(card instanceof HTMLElement)) return;

    const updateSceneBounds = () => {
      const { left, top, width, height } = card.getBoundingClientRect();
      updateAssistantIntroduction({ sceneBounds: { left, top, width, height } });
    };
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(updateSceneBounds);
    observer?.observe(card);
    window.addEventListener("resize", updateSceneBounds);
    window.addEventListener("scroll", updateSceneBounds, { passive: true });
    updateSceneBounds();

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateSceneBounds);
      window.removeEventListener("scroll", updateSceneBounds);
    };
  }, [assistantIntroduction.open]);

  return (
    <>
    <ScrollRevealSection id="home" className="portfolio-section hero-section relative overflow-hidden pb-20 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="hero-layout grid min-w-0 grid-cols-1 items-center gap-10 md:grid-cols-[1.1fr_0.9fr]"
        >
          <motion.div
            className="hero-copy min-w-0"
            variants={activeHeroTextStagger}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={activeHeroTextReveal} className="hero-availability inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200 shadow-lg shadow-sky-500/10">
              <Rocket className="h-3.5 w-3.5" />
              {copy.available}
            </motion.div>

            <motion.h1 variants={activeHeroTextReveal} className="hero-title mt-5 break-words text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl md:text-6xl">
              {copy.introduction} <span className="text-sky-400">{PROFILE.name}</span>
            </motion.h1>

            <motion.div variants={activeHeroTextReveal} className="hero-role mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              {PROFILE.role}
            </motion.div>

            <motion.p variants={activeHeroTextReveal} className="hero-summary mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              <span aria-hidden="true">
                {summaryCharacters.slice(0, visibleSummaryCharacters).join("")}
                {visibleSummaryCharacters < summaryCharacters.length && (
                  <span className="hero-summary-caret" />
                )}
              </span>
              <span className="sr-only">{summary}</span>
            </motion.p>

            <motion.div variants={activeHeroTextReveal} className="hero-actions mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${PROFILE.email}`}>
                <Button className="h-11 min-w-[132px] justify-center gap-2 rounded-full bg-sky-500 px-5 py-3 text-white shadow-lg shadow-sky-500/30 hover:bg-sky-400">
                  <Mail className="h-4 w-4" /> {copy.contactMe}
                </Button>
              </a>
              <a href={PROFILE.socials.cv} target="_blank" rel="noreferrer" aria-label={copy.openCv}>
                <Button variant="secondary" className="h-11 min-w-[132px] justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-white hover:bg-white/10">
                  <FileText className="h-4 w-4" /> {copy.viewCv}
                </Button>
              </a>
            </motion.div>

            <motion.div variants={activeHeroTextReveal} className="hero-meta mt-7 flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <span className="hero-meta-item inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <MapPin className="h-4 w-4 text-sky-300" /> {PROFILE.location}
              </span>
              <span className="hero-meta-item inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <Phone className="h-4 w-4 text-sky-300" /> {PROFILE.phone}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual relative"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 18, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute -left-6 top-8 h-24 w-24 rounded-full bg-sky-400/30 blur-3xl" />
            <div className="absolute -right-8 bottom-10 h-24 w-24 rounded-full bg-fuchsia-500/25 blur-3xl" />

            <div className="hero-agent-scene" aria-hidden="true">
              <div className="hero-tech-environment">
                <div className="hero-tech-platform" />
                <svg className="hero-tech-connections" viewBox="0 0 390 310" aria-hidden="true">
                  <path d="M22 78h76l34 26h46m70-28h66M18 218h64l32-39h42m72 44h75M74 32v35l36 26m116 159v-38l32-32h42" />
                  <path d="M38 152h54l27-26h39m88-67h55m-195 173h44m116-70h68" />
                  <circle cx="98" cy="78" r="3" />
                  <circle cx="248" cy="76" r="3" />
                  <circle cx="82" cy="218" r="3" />
                  <circle cx="228" cy="223" r="3" />
                  <circle cx="116" cy="126" r="3" />
                  <circle cx="282" cy="91" r="3" />
                </svg>
                <span className="hero-tech-orbit hero-tech-orbit-one"><i /></span>
                <span className="hero-tech-orbit hero-tech-orbit-two"><i /></span>
                <span className="hero-tech-orbit hero-tech-orbit-three"><i /></span>
                <span className="hero-tech-ai-core">
                  <span className="hero-tech-ai-grid" />
                  <span className="hero-tech-ai-mark">AI</span>
                </span>
                <span className="hero-tech-data-chip hero-tech-data-chip-code">&lt;/&gt;</span>
                <span className="hero-tech-data-chip hero-tech-data-chip-node">NODE 01</span>
                <span className="hero-tech-data-node hero-tech-data-node-one" />
                <span className="hero-tech-data-node hero-tech-data-node-two" />
              </div>
              <div className="hero-3d-cube">
                <span className="hero-3d-face hero-3d-face-front"><Bot /></span>
                <span className="hero-3d-face hero-3d-face-back">AI</span>
                <span className="hero-3d-face hero-3d-face-right">{"{ }"}</span>
                <span className="hero-3d-face hero-3d-face-left">&lt;/&gt;</span>
                <span className="hero-3d-face hero-3d-face-top">3D</span>
                <span className="hero-3d-face hero-3d-face-bottom">DEV</span>
              </div>
            </div>

            <div
              className={`skills-hanging-rig ${isSkillsPulling ? "is-pulling" : ""} ${skillsPullY < 0 ? "is-retracted" : ""}`}
              style={{
                "--skills-pull-y": `${skillsPullY}px`,
                "--skills-pull-scale": `${skillsPullScale}`,
              } as React.CSSProperties}
            >
              <span className="skills-rope-cord" aria-hidden="true" />
              <button
                type="button"
                className="skills-rope-handle"
                aria-label={skillsHidden
                  ? (locale === "vi" ? "Kéo dây xuống để hiện lại bảng kỹ năng" : "Pull down to reveal the skills dashboard")
                  : (locale === "vi" ? "Kéo dây lên để thu gọn bảng kỹ năng" : "Pull up to retract the skills dashboard")}
                aria-keyshortcuts="ArrowUp ArrowDown"
                title={skillsHidden
                  ? (locale === "vi" ? "Kéo xuống hoặc nhấn ↓ để hiện lại bảng" : "Pull down or press ↓ to reveal the dashboard")
                  : (locale === "vi" ? "Kéo lên hoặc nhấn ↑ để thu gọn bảng" : "Pull up or press ↑ to retract the dashboard")}
                onPointerDown={(event) => {
                  event.preventDefault();
                  event.currentTarget.setPointerCapture(event.pointerId);
                  const cardHeight = getSkillsCardHeight();
                  setSkillsCardHeight(cardHeight);
                  skillsPullStart.current = {
                    pointerY: event.clientY,
                    pullY: skillsPullY,
                    maxUp: cardHeight,
                  };
                  setIsSkillsPulling(true);
                }}
                onPointerMove={(event) => {
                  const start = skillsPullStart.current;
                  if (!start || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
                  const nextPull = clampSkillsPull(start.pullY + event.clientY - start.pointerY, start.maxUp);
                  setSkillsPullY(nextPull);
                }}
                onPointerUp={(event) => {
                  if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                    event.currentTarget.releasePointerCapture(event.pointerId);
                  }
                  const start = skillsPullStart.current;
                  if (start) {
                    const finalPull = clampSkillsPull(
                      start.pullY + event.clientY - start.pointerY,
                      start.maxUp,
                    );
                    settleSkillsPull(finalPull, start.maxUp);
                  }
                  skillsPullStart.current = null;
                }}
                onPointerCancel={() => {
                  const start = skillsPullStart.current;
                  skillsPullStart.current = null;
                  setIsSkillsPulling(false);
                  setSkillsPullY(start && skillsHidden ? -start.maxUp : 0);
                }}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
                  event.preventDefault();
                  const cardHeight = getSkillsCardHeight();
                  setSkillsCardHeight(cardHeight);
                  const maxUp = cardHeight;
                  const shouldHide = event.key === "ArrowUp" && maxUp > 0;
                  setIsSkillsPulling(false);
                  setSkillsHidden(shouldHide);
                  setSkillsPullY(shouldHide ? -maxUp : 0);
                }}
                onBlur={() => {
                  if (!skillsPullStart.current) return;
                  skillsPullStart.current = null;
                  settleSkillsPull(skillsPullY, getMaxSkillsPull());
                }}
              >
                <span className="skills-rope-grip" aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="skills-rope-hint">
                  {skillsHidden
                    ? (locale === "vi" ? "KÉO XUỐNG" : "PULL DOWN")
                    : (locale === "vi" ? "KÉO LÊN" : "PULL UP")}
                </span>
              </button>
              <div
                ref={skillsCardTrack}
                className="skills-card-track"
                style={skillsCardHeight > 0 ? { height: `${skillsCardHeight}px` } : undefined}
              >
              <Card
                className={`hero-skills-card hero-console skills-dashboard-card relative overflow-hidden ${assistantIntroduction.open ? "skills-assistant-open" : ""}`}
                role="button"
                tabIndex={skillsHidden || assistantIntroduction.open ? -1 : 0}
                aria-hidden={skillsHidden || assistantIntroduction.open}
                aria-label={assistantIntroduction.open
                  ? (locale === "vi" ? "Đóng phần giới thiệu và quay lại bảng kỹ năng" : "Close the assistant introduction and return to skills")
                  : (locale === "vi" ? "Mở phần giới thiệu trợ lý ảo 3D" : "Open the 3D virtual assistant introduction")}
                aria-pressed={assistantIntroduction.open}
                onClick={toggleAssistantIntroduction}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleAssistantIntroduction();
                  }
                }}
                onPointerMove={(event) => {
                  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                  const bounds = event.currentTarget.getBoundingClientRect();
                  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                  event.currentTarget.style.setProperty("--skills-tilt-x", `${(-y * 5).toFixed(2)}deg`);
                  event.currentTarget.style.setProperty("--skills-tilt-y", `${(x * 7).toFixed(2)}deg`);
                  event.currentTarget.style.setProperty("--skills-glow-x", `${((x + 0.5) * 100).toFixed(0)}%`);
                  event.currentTarget.style.setProperty("--skills-glow-y", `${((y + 0.5) * 100).toFixed(0)}%`);
                }}
                onPointerLeave={(event) => {
                  event.currentTarget.style.setProperty("--skills-tilt-x", "0deg");
                  event.currentTarget.style.setProperty("--skills-tilt-y", "0deg");
                  event.currentTarget.style.setProperty("--skills-glow-x", "50%");
                  event.currentTarget.style.setProperty("--skills-glow-y", "50%");
                }}
              >
                <div className={`skills-flip-inner ${assistantIntroduction.open ? "is-flipped" : ""}`}>
              <CardContent className="skills-dashboard-content skills-card-face skills-card-front">
                <header className="skills-dashboard-header">
                  <div className="skills-dashboard-title">
                    <span className="skills-dashboard-kicker">CORE SYSTEM / 01</span>
                    <div className="skills-dashboard-heading">
                      <Cpu aria-hidden="true" />
                      <h3>{copy.skills}</h3>
                    </div>
                    <p>{copy.skillsSubtitle}</p>
                  </div>
                  <span className="skills-dashboard-status">
                    <span aria-hidden="true" />
                    {copy.skillsStatus}
                  </span>
                </header>

                <div className="skills-dashboard-body">
                  <div className="skills-gauge" role="img" aria-label={`${copy.skillsIndex}: ${averageSkill}%`}>
                    <svg aria-hidden="true" viewBox="0 0 100 100">
                      <circle className="skills-gauge-track" cx="50" cy="50" r="42" />
                      <circle
                        className="skills-gauge-value"
                        cx="50"
                        cy="50"
                        r="42"
                        style={{ strokeDasharray: `${Math.round((averageSkill / 100) * 264)} 264` }}
                      />
                    </svg>
                    <div className="skills-gauge-copy">
                      <strong>{averageSkill}<span>%</span></strong>
                      <span>{copy.skillsIndex}</span>
                    </div>
                    <span aria-hidden="true" className="skills-gauge-orbit" />
                  </div>

                  <div className="skills-meter-list">
                    {SKILLS.map((skill, index) => (
                      <div className="skills-meter" key={skill.subject}>
                        <div className="skills-meter-label">
                          <span><i>{String(index + 1).padStart(2, "0")}</i>{skill.subject}</span>
                          <strong>{skill.A}%</strong>
                        </div>
                        <div
                          className="skills-meter-track"
                          role="meter"
                          aria-label={skill.subject}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={skill.A}
                          aria-valuetext={`${skill.A}%`}
                        >
                          <span style={{ width: `${skill.A}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <footer className="skills-dashboard-footer">
                  <span className="skills-footer-signal" />
                  <span>{copy.skillsModules}</span>
                  <span className="skills-footer-code">HN · 0{SKILLS.length}</span>
                </footer>
              </CardContent>
              <div className="skills-card-face skills-card-back">
                <div className="skills-back-orbit" aria-hidden="true">
                  <Bot />
                </div>
                <span className="skills-back-kicker">AI EXPERIENCE / HN</span>
                <h3>{locale === "vi" ? "Trợ lý ảo đang chờ bạn" : "Your virtual guide is ready"}</h3>
                <p>
                  {locale === "vi"
                    ? "Màn giới thiệu 3D đang mở bên ngoài bảng kỹ năng."
                    : "The 3D introduction is open outside the skills dashboard."}
                </p>
                <span className="skills-back-status"><i /> {locale === "vi" ? "ĐANG KẾT NỐI" : "CONNECTED"}</span>
              </div>
                </div>
              </Card>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </ScrollRevealSection>
    {portalRoot && createPortal(
      <AssistantIntroExperience
        open={assistantIntroduction.open}
        locale={assistantIntroduction.locale}
        voiceState={assistantIntroduction.voiceState}
        sceneBounds={assistantIntroduction.sceneBounds}
        onClose={closeAssistantIntroduction}
      />,
      portalRoot,
    )}
    </>
  );
}

function Projects({ locale }: { locale: Locale }) {
  const [search, setSearch] = React.useState("");
  const [technology, setTechnology] = React.useState("");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const copy = COPY[locale];
  const technologies = Array.from(new Set(PROJECTS.flatMap((project) => project.tech))).sort();
  const filteredProjects = PROJECTS.filter((project) => {
    const matchesSearch = normalizeVietnamese(
      `${getProjectTitle(project, locale)} ${project.title} ${project.description} ${project.descriptionEn} ${project.tech.join(" ")}`,
    ).includes(normalizeVietnamese(search.trim()));
    return matchesSearch && (!technology || project.tech.includes(technology));
  });

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setSelectedProject(null);
      return;
    }

    if (event.key !== "Tab" || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!first || !last) {
      event.preventDefault();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  React.useEffect(() => {
    if (!selectedProject) return;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [selectedProject]);

  return (
    <ScrollRevealSection id="projects" className="portfolio-section projects-section relative py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle icon={Code2} title={copy.projects} subtitle={copy.projectsSubtitle} />

        <div className="project-filters mt-8 flex flex-col gap-3 sm:flex-row">
          <label className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={copy.searchProjects}
              aria-label={copy.searchProjects}
              className="project-search-input w-full rounded-2xl border border-white/10 bg-slate-950/60 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-400 focus:border-sky-400/60"
            />
          </label>
          <label className="sm:w-64">
            <span className="sr-only">{copy.allTechnologies}</span>
            <select
              value={technology}
              onChange={(event) => setTechnology(event.target.value)}
              className="technology-filter w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none focus:border-sky-400/60"
            >
              <option value="">{copy.allTechnologies}</option>
              {technologies.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="project-results mt-3 flex min-h-7 flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <span aria-live="polite">{copy.showingProjects(filteredProjects.length)}</span>
          {(search || technology) && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setTechnology("");
              }}
              className="font-semibold text-sky-300 hover:text-sky-200"
            >
              {copy.clearFilters}
            </button>
          )}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="project-card group h-full overflow-hidden rounded-[26px] border border-white/10 bg-slate-900/60 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`${copy.projectDetails}: ${getProjectTitle(project, locale)}`}
                    className="project-media relative block aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-slate-950 text-left"
                  >
                    <img
                      src={project.image}
                      alt={getProjectTitle(project, locale)}
                      className="project-image h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-slate-950/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-200 backdrop-blur-sm">
                      #{PROJECTS.indexOf(project) + 1}
                    </span>
                    <span className="project-type-badge absolute bottom-4 right-4 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur-sm">
                      {copy.project}
                    </span>
                  </button>

                  <CardContent className="p-5">
                    <h4 className="text-lg font-bold text-white">{getProjectTitle(project, locale)}</h4>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-300">
                      {locale === "vi" ? project.description : project.descriptionEn}
                    </p>

                    <div className="project-tech-tags mt-3 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <Badge key={item} variant="outline" className="rounded-full border-white/10 bg-white/5 text-[10px] font-medium tracking-wide text-slate-200">
                          {item}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        onClick={() => setSelectedProject(project)}
                        className="gap-1 rounded-full bg-sky-500 text-white hover:bg-sky-400"
                      >
                        {copy.projectDetails} <ArrowRight className="h-4 w-4" />
                      </Button>
                      <a href={project.links.demo} target="_blank" rel="noreferrer">
                        <Button size="sm" variant="secondary" className="rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10">
                          {copy.demo}
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-12 text-center text-sm text-slate-300">
            {copy.noProjects}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-dialog-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: "easeOut" }}
            data-lenis-prevent
            className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm"
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedProject(null);
            }}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              tabIndex={-1}
              data-lenis-prevent
              onKeyDown={handleDialogKeyDown}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96, y: prefersReducedMotion ? 0 : 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.97, y: prefersReducedMotion ? 0 : 8 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 320, damping: 28 }
              }
              className="case-study-dialog my-auto max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-slate-900 shadow-2xl shadow-slate-950/60 outline-none"
            >
              <div className="relative aspect-[16/7] bg-slate-950">
                <img src={selectedProject.image} alt={getProjectTitle(selectedProject, locale)} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />
                <span className="absolute bottom-4 left-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:bottom-6 sm:left-7">
                  <Code2 className="h-3.5 w-3.5 text-sky-300" />
                  {copy.caseStudy}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedProject(null)}
                  aria-label={copy.close}
                  className="absolute right-3 top-3 rounded-full bg-slate-950/70 text-white hover:bg-slate-950"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="p-5 sm:p-7">
                <h3 id="project-dialog-title" className="text-2xl font-bold text-white">
                  {getProjectTitle(selectedProject, locale)}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                  {locale === "vi" ? selectedProject.description : selectedProject.descriptionEn}
                </p>

                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  <section className="case-study-panel rounded-2xl border border-white/10 bg-white/[0.035] p-4 sm:p-5">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                        <Lightbulb className="h-4 w-4" />
                      </span>
                      {copy.contextLabel}
                    </h4>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      {selectedProject.caseStudy.context[locale]}
                    </p>
                  </section>

                  <section className="case-study-panel rounded-2xl border border-white/10 bg-white/[0.035] p-4 sm:p-5">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                        <Layers3 className="h-4 w-4" />
                      </span>
                      {copy.approachLabel}
                    </h4>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      {selectedProject.caseStudy.approach[locale]}
                    </p>
                  </section>
                </div>

                <section className="mt-6">
                  <h4 className="text-sm font-semibold text-white">{copy.highlightsLabel}</h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {selectedProject.caseStudy.highlights[locale].map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-sm leading-6 text-slate-300">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-300" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {locale === "vi" ? "Công nghệ sử dụng" : "Technologies"}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.tech.map((item) => (
                      <Badge key={item} variant="outline" className="rounded-full border-sky-400/20 bg-sky-500/10 text-sky-100">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={`/projects/${selectedProject.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    {copy.openCaseStudy} <ExternalLink className="h-4 w-4" />
                  </a>
                  <a href={selectedProject.links.demo} target="_blank" rel="noreferrer">
                    <Button className="gap-2 rounded-full bg-sky-500 text-white hover:bg-sky-400">
                      {copy.demo} <ExternalLink className="h-4 w-4" />
                    </Button>
                  </a>
                  <a href={selectedProject.links.source} target="_blank" rel="noreferrer">
                    <Button variant="secondary" className="gap-2 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10">
                      {copy.source} <Github className="h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScrollRevealSection>
  );
}

function Experience({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const prefersReducedMotion = useReducedMotion();
  const items: ExperienceEntry[] = EXPERIENCE[locale];

  return (
    <ScrollRevealSection id="experience" className="portfolio-section experience-section relative py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          icon={Rocket}
          title={copy.experience}
          subtitle={copy.experienceSubtitle}
        />

        <div className="experience-timeline relative pl-12">
          <div className="absolute left-12 top-0 bottom-0 z-0 w-px bg-white/10" />
          <div className="space-y-6">
            {items.map((it, index) => (
              <motion.div
                key={`${it.period}-${it.role}`}
                className="relative"
                initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="absolute -left-[7px] top-2 z-10 h-3.5 w-3.5 rounded-full bg-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.9)]" />
                <Card className="experience-card relative z-10 ml-4 border border-white/10 bg-slate-900/60 backdrop-blur-sm">
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="experience-organization">{it.organization}</p>
                        <h4 className="mt-1 text-lg font-semibold text-white">{it.role}</h4>
                      </div>
                      <span className="experience-period">{it.period}</span>
                    </div>
                    <p className="experience-description">{it.description}</p>
                    <div className="experience-tech-stack" aria-label={locale === "vi" ? "Công nghệ sử dụng" : "Technologies used"}>
                      {it.technologies.map((technology) => (
                        <span className="experience-tech-tag" key={technology}>{technology}</span>
                      ))}
                    </div>
                    {it.projects && (
                      <div className="experience-project-links">
                        {it.projects.map((project) => (
                          <a
                            className="experience-project-link"
                            href={project.href}
                            key={project.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Github aria-hidden="true" className="h-4 w-4" />
                            {project.linkLabel}
                            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </ScrollRevealSection>
  );
}

function TechnologyItem({ technology }: { technology: (typeof TECHNOLOGIES)[number] }) {
  return (
    <li className="technology-card">
      <span className="technology-icon" style={{ color: technology.color }}>
        {technology.icon ? (
          <svg
            aria-hidden="true"
            className="technology-logo"
            focusable="false"
            viewBox="0 0 24 24"
          >
            <path d={technology.icon.path} fill="currentColor" />
          </svg>
        ) : technology.name === "SQL Server" ? (
          <Database aria-hidden="true" className="technology-logo" />
        ) : technology.name === "AI Agents" ? (
          <Bot aria-hidden="true" className="technology-logo" />
        ) : (
          <Code2 aria-hidden="true" className="technology-logo" />
        )}
      </span>
      <span className="technology-name">{technology.name}</span>
    </li>
  );
}

function Technologies({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const rows: (typeof TECHNOLOGIES)[] = [];
  let offset = 0;
  for (const size of TECHNOLOGY_ROW_SIZES) {
    rows.push(TECHNOLOGIES.slice(offset, offset + size));
    offset += size;
  }

  return (
    <ScrollRevealSection id="technologies" className="portfolio-section technologies-section relative py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          icon={Layers3}
          title={copy.technologies}
          subtitle={copy.technologiesSubtitle}
        />

        <div className="technology-pyramid technology-marquee">
          {rows.map((row, rowIndex) => (
            <div
              className={`technology-marquee-row ${rowIndex % 2 === 0 ? "technology-marquee-forward" : "technology-marquee-reverse"}`}
              key={rowIndex}
            >
              <div className="technology-marquee-track">
                <ul className="technology-marquee-group">
                  {row.map((technology) => (
                    <TechnologyItem key={technology.name} technology={technology} />
                  ))}
                </ul>
                <ul className="technology-marquee-group" aria-hidden="true">
                  {row.map((technology) => (
                    <TechnologyItem key={technology.name} technology={technology} />
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScrollRevealSection>
  );
}

function Contact({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  return (
    <ScrollRevealSection id="contact" className="portfolio-section contact-section py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Card className="contact-card relative isolate overflow-hidden rounded-[30px] border border-white/10 bg-slate-900/60 shadow-[0_20px_80px_rgba(14,165,233,0.15)]">
          <CardContent className="p-6 md:p-8">
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div>
                <SectionTitle icon={Mail} title={copy.contactTitle} subtitle={copy.contactSubtitle} />
                <p className="text-sm leading-7 text-slate-300">
                  {copy.contactDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={`mailto:${PROFILE.email}`}>
                    <Button className="gap-2 rounded-full bg-sky-500 text-white hover:bg-sky-400">
                      <Mail className="h-4 w-4" /> {copy.email}
                    </Button>
                  </a>
                  <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">
                    <Button variant="secondary" className="gap-2 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10">
                      <Linkedin className="h-4 w-4" /> LinkedIn
                    </Button>
                  </a>
                  <a href={PROFILE.socials.github} target="_blank" rel="noreferrer">
                    <Button variant="outline" className="gap-2 rounded-full border border-white/10 bg-transparent text-white hover:bg-white/10">
                      <Github className="h-4 w-4" /> GitHub
                    </Button>
                  </a>
                </div>
              </div>

              <div className="grid gap-3 text-sm">
                <a href={`mailto:${PROFILE.email}`} className="contact-detail flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-slate-200">
                  <Mail className="h-4 w-4 text-sky-300" /> {PROFILE.email}
                </a>
                <a href={`tel:${PROFILE.phone.replace(/[^\d+]/g, "")}`} className="contact-detail flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-slate-200">
                  <Phone className="h-4 w-4 text-sky-300" /> {PROFILE.phone}
                </a>
                <div className="contact-detail flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-slate-200">
                  <MapPin className="h-4 w-4 text-sky-300" /> {PROFILE.location}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollRevealSection>
  );
}

function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="portfolio-footer py-7 text-sm text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:text-left">
        <Link href="/home" className="font-semibold tracking-[0.12em] text-white uppercase">{PROFILE.name}</Link>
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label={locale === "vi" ? "Điều hướng chân trang" : "Footer navigation"}>
          <Link className="nav-link" href="/projects">{COPY[locale].navProjects}</Link>
          <Link className="nav-link" href="/experience">{COPY[locale].navExperience}</Link>
          <Link className="nav-link" href="/technologies">{COPY[locale].technologies}</Link>
          <Link className="nav-link" href="/contact">{COPY[locale].navContact}</Link>
        </nav>
        <span>© {new Date().getFullYear()} {PROFILE.name}. {COPY[locale].allRightsReserved}</span>
      </div>
    </footer>
  );
}

type ChatMessage = {
  id: string | number;
  role: "user" | "assistant" | "admin" | "system";
  content: string;
  created_at: string;
};

function getInactivityTimestamps(messages: ChatMessage[]) {
  let lastUserIndex = -1;
  for (let index = 0; index < messages.length; index += 1) {
    if (messages[index].role === "user") lastUserIndex = index;
  }

  if (lastUserIndex < 0) return { lastUserAt: null, warningAt: null };
  const lastUserAt = Date.parse(messages[lastUserIndex].created_at);
  let warningAt: number | null = null;
  for (let index = lastUserIndex + 1; index < messages.length; index += 1) {
    if (messages[index].role === "system") warningAt = Date.parse(messages[index].created_at);
  }

  return {
    lastUserAt: Number.isFinite(lastUserAt) ? lastUserAt : null,
    warningAt: warningAt !== null && Number.isFinite(warningAt) ? warningAt : null,
  };
}

const QUICK_QUESTIONS = {
  vi: [
    "Hoàng Nhân chuyên về công nghệ gì?",
    "Bạn có nhận dự án freelance không?",
    "Cho mình xem các dự án nổi bật",
  ],
  en: [
    "What technologies does Hoang Nhan use?",
    "Are you available for freelance projects?",
    "Show me your featured projects",
  ],
};

function normalizeVietnamese(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function getLocalChatReply(message: string, locale: Locale) {
  const normalized = normalizeVietnamese(message.trim());

  if (locale === "en") {
    if (/^(hello|hi|hey)\b/.test(normalized)) {
      return "Hi! I'm Hoang Nhan's assistant. Would you like to learn about the technologies I use, my projects, or discuss a new project?";
    }
    if (normalized.includes("technology") || normalized.includes("technologies") || normalized.includes("skills") || normalized.includes("tech stack")) {
      return `I work with ${TECH_STACK.join(", ")}. My main focus is React/Next.js, Node.js, ASP.NET Core, and SQL Server, with a strong interest in performance, DevOps, and security.`;
    }
    if (normalized.includes("react") || normalized.includes("next.js") || normalized.includes("nextjs")) {
      return "I use React and Next.js to build clear, responsive interfaces and reusable components, with a focus on maintainability and SSR/ISR.";
    }
    if (normalized.includes("node") || normalized.includes(".net") || normalized.includes("asp.net") || normalized.includes("backend") || normalized.includes("api")) {
      return "For backend development, I build APIs with Node.js/Express or ASP.NET Core, using SQL Server and Entity Framework Core. I also focus on authorization, validation, performance, and API security.";
    }
    if (normalized.includes("experience") || normalized.includes("work")) {
      return "I'm a Full-Stack Developer with experience building e-commerce websites, booking systems, APIs, and admin interfaces—from requirements analysis through delivery and optimization.";
    }
    if (normalized.includes("project") || normalized.includes("portfolio") || normalized.includes("built")) {
      return `My featured projects include ${PROJECTS.map((project) => getProjectTitle(project, locale)).join(", ")}. Explore the Projects section for details, technologies, demos, and source code.`;
    }
    if (normalized.includes("price") || normalized.includes("cost") || normalized.includes("quote")) {
      return "I don't have a fixed rate because each project has a different scope. Share your requirements, key features, and timeline, and I'll provide a suitable quote.";
    }
    if (normalized.includes("freelance") || normalized.includes("available") || normalized.includes("collaborat")) {
      return "I'm open to suitable projects. Send me your goals, key features, and timeline, and I'll get back to you here.";
    }
    if (normalized.includes("cv") || normalized.includes("resume")) {
      return "You can open my CV using the View CV button in the introduction section. Leave a message in the chat if you need any additional information.";
    }
    if (normalized.includes("location") || normalized.includes("where")) {
      return `I'm based in ${PROFILE.location}. I'm also happy to discuss work online through chat or the contact links on this portfolio.`;
    }
    if (normalized.includes("contact") || normalized.includes("email") || normalized.includes("facebook") || normalized.includes("github") || normalized.includes("linkedin")) {
      return `You can reach me at ${PROFILE.email}, or find me on GitHub, LinkedIn, or Facebook. If you leave a question here, I can follow up in this chat.`;
    }
    return "I don't have a reliable answer for that yet. Try rephrasing your question or leave a message for Hoang Nhan, and he'll follow up in this chat.";
  }

  if (/^(xin chao|chao|hello|hi|hey)\b/.test(normalized)) {
    return "Chào bạn, mình là Trợ lý của Hoàng Nhân. Bạn muốn tìm hiểu về công nghệ mình sử dụng, các dự án đã làm hay trao đổi một dự án mới?";
  }

  if (normalized.includes("cong nghe") || normalized.includes("ky nang") || normalized.includes("skill") || normalized.includes("tech stack")) {
    return `Mình thường làm việc với ${TECH_STACK.join(", ")}. Phần mình tập trung nhiều nhất là React/Next.js, Node.js, ASP.NET Core và SQL Server; ngoài ra mình cũng quan tâm đến hiệu năng, DevOps và bảo mật.`;
  }

  if (normalized.includes("react") || normalized.includes("next.js") || normalized.includes("nextjs")) {
    return "Mình dùng React và Next.js để xây dựng giao diện, component dùng lại và các ứng dụng có SSR/ISR. Mình ưu tiên giao diện rõ ràng, responsive và dễ bảo trì.";
  }

  if (normalized.includes("node") || normalized.includes(".net") || normalized.includes("asp.net") || normalized.includes("backend") || normalized.includes("api")) {
    return "Ở phần backend, mình làm API với Node.js/Express hoặc ASP.NET Core, kết nối SQL Server và Entity Framework Core. Mình cũng chú ý đến phân quyền, validation, hiệu năng và bảo mật API.";
  }

  if (normalized.includes("kinh nghiem") || normalized.includes("experience") || normalized.includes("lam viec")) {
    return "Mình là Full-Stack Developer, từng xây dựng website thương mại điện tử, hệ thống đặt lịch, API và giao diện quản trị. Mình thường tham gia từ lúc phân tích yêu cầu, xây dựng tính năng đến tối ưu và hoàn thiện sản phẩm.";
  }

  if (normalized.includes("du an") || normalized.includes("project") || normalized.includes("portfolio") || normalized.includes("da lam") || normalized.includes("noi bat")) {
    return `Các dự án nổi bật của mình gồm ${PROJECTS.map((project) => project.title).join(", ")}. Bạn có thể xem phần Dự án nổi bật để xem mô tả, công nghệ, demo và mã nguồn của từng sản phẩm.`;
  }

  if (normalized.includes("gia") || normalized.includes("chi phi") || normalized.includes("bao gia")) {
    return "Mình chưa có bảng giá cố định vì mỗi dự án có phạm vi khác nhau. Bạn gửi mình yêu cầu, số tính năng và thời gian mong muốn; sau khi trao đổi rõ phạm vi, mình sẽ báo giá phù hợp.";
  }

  if (normalized.includes("nhan du an") || normalized.includes("freelance") || normalized.includes("con trong") || normalized.includes("hop tac") || normalized.includes("thoi gian")) {
    return "Hiện mình đang mở nhận dự án phù hợp. Bạn cứ gửi mục tiêu, các tính năng chính và thời gian cần hoàn thành; mình sẽ xem qua và phản hồi trực tiếp trong khung chat này.";
  }

  if (normalized.includes("cv") || normalized.includes("resume") || normalized.includes("ho so")) {
    return "Bạn có thể bấm nút Xem CV ở phần giới thiệu. Nếu cần mình gửi thêm CV hoặc thông tin kinh nghiệm, bạn cứ để lại câu hỏi trong khung chat.";
  }

  if (normalized.includes("o dau") || normalized.includes("dia diem") || normalized.includes("location")) {
    return `Mình đang ở ${PROFILE.location}. Mình có thể trao đổi công việc online qua chat hoặc các kênh liên hệ trên portfolio.`;
  }

  if (normalized.includes("lien he") || normalized.includes("email") || normalized.includes("facebook") || normalized.includes("github") || normalized.includes("linkedin")) {
    return `Bạn có thể liên hệ với mình qua email ${PROFILE.email}, GitHub, LinkedIn hoặc Facebook. Nếu bạn để lại câu hỏi trong chat, mình có thể phản hồi trực tiếp tại đây.`;
  }

  return "Mình chưa có thông tin chính xác cho câu hỏi này. Bạn có thể viết rõ hơn một chút hoặc gửi câu hỏi cho Hoàng Nhân; mình sẽ xem và phản hồi trực tiếp trong chat.";
}

function ChatWidget({ locale, onScrollToTop }: { locale: Locale; onScrollToTop: () => void }) {
  const warningDelay = 60_000;
  const idleTimeout = 180_000;
  const copy = COPY[locale];
  const [isOpen, setIsOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [visitorName, setVisitorName] = React.useState("");
  const [visitorEmail, setVisitorEmail] = React.useState("");
  const [questionStatus, setQuestionStatus] = React.useState("");
  const [questionSession, setQuestionSession] = React.useState<{ id: string; token: string } | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [lastUserAt, setLastUserAt] = React.useState<number | null>(null);
  const [warningAt, setWarningAt] = React.useState<number | null>(null);
  const [closeRetryAt, setCloseRetryAt] = React.useState<number | null>(null);
  const [showBackToTop, setShowBackToTop] = React.useState(false);
  const closingSessionId = React.useRef<string | null>(null);
  const closeRetryCount = React.useRef(0);
  const warningWriteKey = React.useRef<string | null>(null);

  const resetSession = React.useCallback((sessionId: string) => {
    window.localStorage.removeItem("portfolio-chat-session");
    window.sessionStorage.removeItem("portfolio-chat-session");
    setQuestionSession((current) => current?.id === sessionId ? null : current);
    setVisitorName("");
    setVisitorEmail("");
    setMessages([]);
    setInput("");
    setLastUserAt(null);
    setWarningAt(null);
    setCloseRetryAt(null);
    closeRetryCount.current = 0;
    warningWriteKey.current = null;
    setIsLoading(false);
    setQuestionStatus(copy.chatEnded);
  }, [copy.chatEnded]);

  const saveMessage = React.useCallback(async (
    session: { id: string; token: string },
    role: "user" | "assistant" | "system",
    content: string,
  ) => {
    const response = await fetch("/api/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "message", ...session, role, content }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || copy.chatSaveError);
    return (data.messages as Omit<ChatMessage, "id">[]).map((message, index) => ({
      ...message,
      id: `${message.created_at}-${index}`,
    }));
  }, [copy.chatSaveError]);

  React.useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 500);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  React.useEffect(() => {
    window.localStorage.removeItem("portfolio-chat-session");
    window.sessionStorage.removeItem("portfolio-chat-session");
  }, []);

  React.useEffect(() => {
    if (!questionSession) return;

    const checkReply = async () => {
      try {
        const response = await fetch(`/api/questions?id=${encodeURIComponent(questionSession.id)}&token=${encodeURIComponent(questionSession.token)}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || copy.chatSaveError);
        if (data.status === "closed") {
          resetSession(questionSession.id);
          return;
        }
        if (Array.isArray(data.messages)) {
          const updatedMessages = data.messages.map((message: { role: ChatMessage["role"]; content: string; created_at: string }, index: number) => ({ ...message, id: `${message.created_at}-${index}` }));
          setMessages(updatedMessages);
          if (!isLoading) {
            const timing = getInactivityTimestamps(updatedMessages);
            warningWriteKey.current = timing.warningAt === null ? warningWriteKey.current : null;
            setWarningAt(timing.warningAt);
            setLastUserAt(timing.warningAt === null ? timing.lastUserAt : null);
          }
        }
      } catch (error) {
        setQuestionStatus(error instanceof Error ? error.message : copy.chatSaveError);
      }
    };

    checkReply();
    const interval = window.setInterval(checkReply, 3000);
    return () => window.clearInterval(interval);
  }, [copy.chatSaveError, isLoading, questionSession, resetSession]);

  const activateInactivityWarning = React.useCallback(async (
    session: { id: string; token: string },
    expectedLastUserAt: number,
  ) => {
    const writeKey = `${session.id}-${expectedLastUserAt}`;
    if (warningWriteKey.current === writeKey) return;
    warningWriteKey.current = writeKey;
    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "warning",
          ...session,
          lastUserAt: expectedLastUserAt,
          content: copy.chatInactivityWarning,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || copy.chatSaveError);
      if (Array.isArray(data.messages)) {
        const updatedMessages = data.messages.map((message: Omit<ChatMessage, "id">, index: number) => ({
          ...message,
          id: `${message.created_at}-${index}`,
        }));
        setMessages(updatedMessages);
        const timing = getInactivityTimestamps(updatedMessages);
        setWarningAt(timing.warningAt);
        setLastUserAt(timing.warningAt === null ? timing.lastUserAt : null);
      }
      warningWriteKey.current = null;
    } catch (error) {
      setQuestionStatus(error instanceof Error ? error.message : copy.chatSaveError);
      warningWriteKey.current = null;
    }
  }, [copy.chatInactivityWarning, copy.chatSaveError]);

  const endIdleSession = React.useCallback(async (
    session: { id: string; token: string },
    expectedWarningAt: number,
  ) => {
    if (closingSessionId.current === session.id) return;
    closingSessionId.current = session.id;
    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "close",
          ...session,
          warningAt: expectedWarningAt,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || copy.chatSaveError);
      if (data.closed) {
        resetSession(session.id);
      } else {
        closeRetryCount.current = 0;
        setCloseRetryAt(null);
        setWarningAt(null);
      }
    } catch (error) {
      setQuestionStatus(error instanceof Error ? error.message : copy.chatSaveError);
      if (closeRetryCount.current === 0) {
        closeRetryCount.current = 1;
        setCloseRetryAt(Date.now() + 5_000);
      } else {
        closeRetryCount.current = 0;
        setCloseRetryAt(null);
        setWarningAt(null);
        setLastUserAt(null);
      }
    } finally {
      closingSessionId.current = null;
    }
  }, [copy.chatSaveError, resetSession]);

  React.useEffect(() => {
    if (!questionSession) return;
    if (warningAt !== null) {
      const closeAt = closeRetryAt ?? warningAt + idleTimeout;
      const remaining = closeAt - Date.now();
      const timeout = window.setTimeout(
        () => void endIdleSession(questionSession, warningAt),
        Math.max(remaining, 0),
      );
      return () => window.clearTimeout(timeout);
    }
    if (lastUserAt !== null) {
      const remaining = lastUserAt + warningDelay - Date.now();
      const timeout = window.setTimeout(
        () => void activateInactivityWarning(questionSession, lastUserAt),
        Math.max(remaining, 0),
      );
      return () => window.clearTimeout(timeout);
    }
  }, [activateInactivityWarning, closeRetryAt, endIdleSession, idleTimeout, lastUserAt, messages, questionSession, warningAt, warningDelay]);

  const startSession = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!visitorName.trim() || !visitorEmail.includes("@") || isLoading) {
      setQuestionStatus(locale === "vi" ? "Vui lòng nhập họ tên và email hợp lệ." : "Enter your name and a valid email address.");
      return;
    }

    setIsLoading(true);
    setQuestionStatus("");
    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: visitorName, email: visitorEmail }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(locale === "en" ? "Unable to start the chat. Please try again later." : data.error || "Không thể bắt đầu phiên chat.");
      }
      const session = { id: data.id as string, token: data.token as string };
      closeRetryCount.current = 0;
      setCloseRetryAt(null);
      setQuestionSession(session);
      setMessages([]);
      setLastUserAt(null);
      setWarningAt(null);
    } catch (error) {
      setQuestionStatus(error instanceof Error ? error.message : locale === "vi" ? "Không thể gửi câu hỏi lúc này." : "Unable to start the chat right now.");
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async (event?: React.FormEvent, preset?: string) => {
    event?.preventDefault();
    const content = (preset ?? input).trim();
    if (!content || isLoading || !questionSession) return;

    const userMessage: ChatMessage = { id: Date.now(), role: "user", content, created_at: new Date().toISOString() };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsLoading(true);
    setLastUserAt(null);
    setWarningAt(null);
    closeRetryCount.current = 0;
    setCloseRetryAt(null);

    try {
      const visitorMessages = await saveMessage(questionSession, "user", content);
      setMessages(visitorMessages);
      const visitorTiming = getInactivityTimestamps(visitorMessages);
      setLastUserAt(visitorTiming.lastUserAt);
      setWarningAt(visitorTiming.warningAt);
      let assistantContent: string;
      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lang: locale,
            messages: [...messages.filter((message) => message.role !== "system"), userMessage]
              .map(({ role, content: text }) => ({ role, content: text })),
          }),
        });
        assistantContent = response.ok ? (await response.json()).message : getLocalChatReply(content, locale);
      } catch {
        assistantContent = getLocalChatReply(content, locale);
      }
      const updatedMessages = await saveMessage(questionSession, "assistant", assistantContent);
      setMessages(updatedMessages);
      setQuestionStatus("");
    } catch (error) {
      setQuestionStatus(error instanceof Error ? error.message : copy.chatSaveError);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {isOpen && (
        <Card className="chat-panel w-[calc(100vw-2.5rem)] max-w-[390px] overflow-hidden rounded-[26px] border-white/15 bg-slate-950/95 shadow-2xl shadow-sky-950/40 backdrop-blur-xl">
          <div className="chat-header flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-sky-400/15 p-2 text-sky-300"><Bot className="h-5 w-5" /></div>
              <div>
                <p className="chat-title text-sm font-bold text-white">{copy.chatName}</p>
                <p className="flex items-center gap-1 text-[11px] text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {copy.online}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} aria-label={copy.closeChat}><X className="chat-close h-4 w-4 text-slate-300" /></Button>
          </div>

          {!questionSession ? <form onSubmit={startSession} className="space-y-3 p-5"><div><p className="text-sm font-semibold text-white">{copy.startConversation}</p><p className="mt-1 text-xs leading-5 text-slate-400">{copy.chatIntro}</p></div><input required value={visitorName} onChange={(event) => setVisitorName(event.target.value)} placeholder={copy.fullName} className="chat-input w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-400/60" /><input required type="email" value={visitorEmail} onChange={(event) => setVisitorEmail(event.target.value)} placeholder={copy.emailAddress} className="chat-input w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-400/60" /><Button type="submit" disabled={isLoading} className="w-full rounded-xl bg-sky-500 text-white">{isLoading ? copy.creatingSession : copy.startChat}</Button>{questionStatus && <p className="text-xs text-rose-300">{questionStatus}</p>}</form> : <>
          <div data-lenis-prevent className="chat-messages flex max-h-[min(55vh,420px)] min-h-[260px] flex-col gap-3 overflow-y-auto p-4">
            {messages.map((message) => (
              message.role === "system" ? (
                <p key={message.id} role="status" className="chat-system-notice mx-auto max-w-[92%] rounded-xl px-3 py-2 text-center text-xs leading-5">
                  {message.content}
                </p>
              ) : (
                <div key={message.id} className={`flex items-end gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  {message.role === "assistant" && <div className="mb-0.5 rounded-lg bg-sky-400/15 p-1.5 text-sky-300"><Bot className="h-3.5 w-3.5" /></div>}
                  {message.role === "admin" && (
                    <div className="chat-admin-avatar mb-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full text-sky-100" title={locale === "vi" ? "Admin" : "Admin"}>
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                  )}
                  <div className={`chat-bubble max-w-[82%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${
                    message.role === "user"
                      ? "chat-user-bubble rounded-br-md bg-sky-500 text-white"
                      : message.role === "admin"
                        ? "chat-admin-bubble rounded-bl-md border border-sky-400/30 text-white"
                        : "chat-assistant-bubble rounded-bl-md border border-white/10 bg-white/5 text-slate-200"
                  }`}>
                    {message.content}
                  </div>
                  {message.role === "user" && <div className="mb-0.5 rounded-lg bg-white/10 p-1.5 text-slate-300"><User className="h-3.5 w-3.5" /></div>}
                </div>
              )
            ))}
            {isLoading && <div className="flex items-center gap-2 text-xs text-slate-400"><Bot className="h-4 w-4 text-sky-300" /> {copy.thinking}</div>}
          </div>

          {questionStatus && <p role="alert" className="px-4 pb-2 text-xs text-rose-300">{questionStatus}</p>}

          {!messages.some((message) => message.role !== "system") && <div className="scrollbar-hide flex gap-2 overflow-x-auto px-4 pb-3">{QUICK_QUESTIONS[locale].map((question) => <button key={question} type="button" onClick={() => sendMessage(undefined, question)} className="shrink-0 rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1.5 text-left text-[11px] text-sky-200 transition hover:bg-sky-400/20">{question}</button>)}</div>}

          <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-white/10 p-3">
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder={copy.chatPlaceholder} aria-label={copy.chatInput} className="chat-input min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-400/60" />
            <Button type="submit" size="icon" disabled={!input.trim() || isLoading} aria-label={copy.sendMessage} className="shrink-0 rounded-xl bg-sky-500 text-white hover:bg-sky-400 disabled:opacity-40"><Send className="h-4 w-4" /></Button>
          </form>
          <p className="border-t border-white/10 px-4 py-3 text-center text-[11px] text-slate-500">{copy.savedSession}</p>
          </>}
        </Card>
      )}
      <Button onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? copy.closeChat : copy.openChat} className="chat-launcher h-14 w-14 rounded-full bg-sky-500 p-0 text-white shadow-xl shadow-sky-500/35 hover:scale-105 hover:bg-sky-400">
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>
      {showBackToTop && (
        <Button
          type="button"
          onClick={onScrollToTop}
          aria-label={copy.backToTop}
          title={copy.backToTop}
          className="back-to-top-button h-12 w-12 rounded-full border border-white/15 bg-slate-900/80 p-0 text-white shadow-xl shadow-slate-950/30 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-sky-500"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      )}
    </div>
  );
}

function PortfolioEntry({
  locale,
  onLocaleChange,
  onEnter,
}: {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onEnter: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const enterTriggered = React.useRef(false);
  const enterOnce = React.useCallback(() => {
    if (enterTriggered.current) return;
    enterTriggered.current = true;
    onEnter();
  }, [onEnter]);

  React.useEffect(() => {
    const timeoutId = window.setTimeout(enterOnce, 15_000);
    return () => window.clearTimeout(timeoutId);
  }, [enterOnce]);

  const handleScenePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 18;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * -14;
    const glowX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 28;
    const glowY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 24;
    event.currentTarget.style.setProperty("--entry-tilt-x", `${x}deg`);
    event.currentTarget.style.setProperty("--entry-tilt-y", `${y}deg`);
    event.currentTarget.style.setProperty("--entry-glow-x", `${glowX}px`);
    event.currentTarget.style.setProperty("--entry-glow-y", `${glowY}px`);
  };

  const resetScenePointer = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--entry-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--entry-tilt-y", "0deg");
    event.currentTarget.style.setProperty("--entry-glow-x", "0px");
    event.currentTarget.style.setProperty("--entry-glow-y", "0px");
  };

  return (
    <motion.main
      className="entry-screen"
      aria-labelledby="entry-title"
      initial={false}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.025 }}
      transition={{ duration: prefersReducedMotion ? 0.12 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="entry-backdrop-grid" aria-hidden="true" />
      <div className="entry-ambient entry-ambient-one" aria-hidden="true" />
      <div className="entry-ambient entry-ambient-two" aria-hidden="true" />

      <header className="entry-header">
        <Link href="/" className="entry-brand" aria-label="CodeWithHN home">
          <span className="entry-brand-mark"><Code2 className="h-4 w-4" /></span>
          <span>CODEWITHHN</span>
        </Link>
        <div className="entry-header-meta">
          <span className="entry-header-status"><i /> {locale === "vi" ? "PORTFOLIO TƯƠNG TÁC" : "INTERACTIVE PORTFOLIO"}</span>
          <button
            type="button"
            className="entry-language-button"
            onClick={() => onLocaleChange(locale === "vi" ? "en" : "vi")}
            aria-label={COPY[locale].switchLanguage}
          >
            <Languages className="h-4 w-4" />
            {locale.toUpperCase()}
          </button>
        </div>
      </header>

      <div className="entry-layout">
        <section className="entry-copy">
          <p className="entry-eyebrow"><span />{COPY[locale].entryEyebrow}</p>
          <h1 id="entry-title">
            {COPY[locale].entryTitle}
            <span>CodeWithHN</span>
          </h1>
          <p className="entry-description">{COPY[locale].entryDescription}</p>
          <div className="entry-stack" aria-label="Frontend technologies">
            <span>React</span>
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>UI / UX</span>
          </div>
          <button type="button" className="entry-cta" onClick={enterOnce}>
            <span>{COPY[locale].entryButton}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <p className="entry-hint">{COPY[locale].entryHint}</p>
        </section>

        <div
          className="entry-visual"
          aria-hidden="true"
          onPointerMove={handleScenePointerMove}
          onPointerLeave={resetScenePointer}
        >
          <div className="entry-visual-frame" />
          <div className="entry-visual-label">
            <span>INTERACTIVE SYSTEM</span>
            <i />
            <span>01 / 03</span>
          </div>
          <div className="entry-visual-status"><i /> LIVE RENDER</div>
          <div className="entry-visual-glow" />
          <div className="entry-grid-plane" />
          <div className="entry-orbit entry-orbit-one" />
          <div className="entry-orbit entry-orbit-two" />
          <div className="entry-3d-object entry-3d-code">
            <div className="entry-object-face"><Code2 /><span>CODE</span></div>
          </div>
          <div className="entry-3d-object entry-3d-cpu">
            <div className="entry-object-face"><Cpu /><span>CORE</span></div>
          </div>
          <div className="entry-3d-object entry-3d-data">
            <div className="entry-object-face"><Database /><span>DATA</span></div>
          </div>
          <div className="entry-cube-shadow" />
          <div className="entry-cube-wrap">
            <div className="entry-cube">
              <div className="entry-cube-face entry-cube-front">
                <Code2 />
                <span>BUILD</span>
              </div>
              <div className="entry-cube-face entry-cube-back"><span>{"</>"}</span></div>
              <div className="entry-cube-face entry-cube-right"><span>TS</span></div>
              <div className="entry-cube-face entry-cube-left"><span>{"{ }"}</span></div>
              <div className="entry-cube-face entry-cube-top"><span>UI</span></div>
              <div className="entry-cube-face entry-cube-bottom"><span>UX</span></div>
            </div>
          </div>
          <div className="entry-code-panel">
            <div className="entry-code-panel-header">
              <span><i /><i /><i /></span>
              <span>portfolio.tsx</span>
            </div>
            <div className="entry-code-line"><span>01</span><code><b>const</b> craft = <em>&quot;with intent&quot;</em>;</code></div>
            <div className="entry-code-line"><span>02</span><code><b>return</b> &lt;Experience /&gt;;</code></div>
          </div>
          <div className="entry-tech-tags">
            <span className="entry-tech-tag">React</span>
            <span className="entry-tech-tag">Next.js</span>
            <span className="entry-tech-tag">TypeScript</span>
            <span className="entry-tech-tag">CSS · 3D</span>
          </div>
          <div className="entry-scene-index"><span>01</span><i /> DIGITAL EXPERIENCE</div>
        </div>
      </div>

      <footer className="entry-footer">
        <span>© {new Date().getFullYear()} CodeWithHN</span>
        <span>{PROFILE.role}</span>
      </footer>
    </motion.main>
  );
}

type PortfolioSection = "home" | "projects" | "experience" | "technologies" | "contact";

export default function Portfolio({ initialSection }: { initialSection?: PortfolioSection }) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const lenisRef = React.useRef<Lenis | null>(null);
  const [locale, setLocale] = React.useState<Locale>("vi");
  const [hasEntered, setHasEntered] = React.useState(Boolean(initialSection));
  const enterPortfolio = React.useCallback(() => {
    setHasEntered(true);
    if (!initialSection) router.replace("/home", { scroll: false });
  }, [initialSection, router]);

  React.useEffect(() => {
    const savedLocale = window.localStorage.getItem("portfolio-language");
    const initialLocale: Locale = savedLocale === "en" ? "en" : "vi";
    setLocale(initialLocale);
    document.documentElement.lang = initialLocale;
  }, []);

  const changeLocale = (nextLocale: Locale) => {
    setLocale(nextLocale);
    window.localStorage.setItem("portfolio-language", nextLocale);
    document.documentElement.lang = nextLocale;
  };

  React.useEffect(() => {
    if (!hasEntered) return;

    const lenis = new Lenis({
      anchors: true,
      autoRaf: true,
      lerp: 0.1,
      respectReducedMotion: true,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      if (lenisRef.current === lenis) lenisRef.current = null;
    };
  }, [hasEntered]);

  const scrollToTop = React.useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [prefersReducedMotion]);

  React.useEffect(() => {
    if (!hasEntered || !initialSection) return;
    const frameId = window.requestAnimationFrame(() => {
      const target = document.getElementById(initialSection);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target);
      } else {
        target.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "start",
        });
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [hasEntered, initialSection]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {!hasEntered ? (
        <PortfolioEntry
          key="portfolio-entry"
          locale={locale}
          onLocaleChange={changeLocale}
          onEnter={enterPortfolio}
        />
      ) : (
        <motion.div
          key="portfolio-content"
          className="portfolio-shell min-h-dvh bg-slate-950 text-white selection:bg-sky-500/30 selection:text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <NavBar locale={locale} onLocaleChange={changeLocale} />
          <main className="relative">
            <Hero locale={locale} />
            <Projects locale={locale} />
            <Experience locale={locale} />
            <Technologies locale={locale} />
            <Contact locale={locale} />
          </main>
          <ChatWidget locale={locale} onScrollToTop={scrollToTop} />
          <Footer locale={locale} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
