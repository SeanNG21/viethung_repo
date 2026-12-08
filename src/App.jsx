import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Github, Linkedin, Mail, ExternalLink,
  ChevronDown, Menu, X, ArrowUpRight,
  Server, Cloud, Database, Network, Activity, Settings2,
  Sun, Moon
} from "lucide-react";

const Facebook = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const SKILLS = [
  {
    icon: "Cloud", label: "AWS & Infrastructure", labelVi: "AWS & Hạ tầng",
    tags: ["IAM", "EC2", "EKS", "VPC", "NAT Gateway", "Security Groups", "S3", "CloudFront", "ALB/NLB", "RDS", "Cognito", "Linux", "Google Cloud Platform", "VMware ESXi", "vSphere", "vCenter"],
  },
  {
    icon: "Server", label: "Containers & Autoscaling", labelVi: "Container & Tự động mở rộng",
    tags: ["Docker", "Kubernetes", "Helm", "Karpenter", "HPA", "KEDA", "containerd", "PDB"],
    extraTags: ["Resource management", "Scheduling"],
    extraTagsVi: ["Quản lý tài nguyên", "Lập lịch"],
  },
  {
    icon: "Activity", label: "Monitoring & Logging", labelVi: "Giám sát & Nhật ký",
    tags: ["Prometheus", "Prometheus Operator", "kube-prometheus-stack", "Thanos", "Grafana", "Alertmanager", "Elasticsearch", "Kibana", "Sentry"],
  },
  {
    icon: "Settings2", label: "CI/CD, GitOps & Automation", labelVi: "CI/CD, GitOps & Tự động hóa",
    tags: ["GitLab CI/CD", "Jenkins", "ArgoCD", "GitOps", "Terraform", "Ansible", "Bash", "Python"],
  },
  {
    icon: "Network", label: "Networking & Security", labelVi: "Mạng & Bảo mật",
    tags: ["Nginx/OpenResty", "HAProxy", "DNS", "TCP/IP", "TLS", "RBAC", "NetworkPolicy", "Keepalived (VRRP)", "Cloudflare", "VPN", "pfSense", "Vault", "Emissary-ingress", "IDS/IPS"],
    extraTags: ["Load balancing", "Server hardening"],
    extraTagsVi: ["Cân bằng tải", "Gia cố máy chủ"],
  },
  {
    icon: "Database", label: "Databases & Messaging", labelVi: "Cơ sở dữ liệu & Hàng đợi",
    tags: ["MySQL/RDS", "PostgreSQL", "MariaDB", "SQL Server", "Redis", "RabbitMQ"],
  },
];

const SKILL_ICONS = {
  Server:    <Server size={18} />,
  Settings2: <Settings2 size={18} />,
  Activity:  <Activity size={18} />,
  Cloud:     <Cloud size={18} />,
  Database:  <Database size={18} />,
  Network:   <Network size={18} />,
};

const EXPERIENCES = [
  {
    role: "DevOps Engineer", company: "OpenCommerce Group (OCG)",
    period: "08/2026 – Present", color: "#c6a77d",
    roleVi: "Kỹ sư DevOps", periodVi: "08/2026 – Hiện tại",
    bullets: [
      "Operate production Kubernetes clusters on AWS EKS and trace pod failures through application state, scheduling constraints, and node capacity.",
      "Analyze workload demand to recommend CPU, memory, and node group sizing, including where Graviton instances are a fit.",
      "Assess autoscaling from RabbitMQ workers to cluster capacity, including how node changes affect service availability.",
      "Review AWS infrastructure against traffic flows and service dependencies to identify opportunities to improve resource utilization.",
      "Correlate metrics, logs, and Kubernetes events during production incidents to narrow down causes across application, network, and database layers.",
      "Analyze resource usage trends and review production log collection, rotation, and retention.",
      "Work with GitLab CI/CD and ArgoCD on application delivery. Investigate Kubernetes access and review network policies.",
    ],
    bulletsVi: [
      "Vận hành cụm Kubernetes trên AWS EKS và truy nguyên sự cố Pod bằng cách đối chiếu trạng thái ứng dụng, điều kiện lập lịch và tài nguyên trên node.",
      "Phân tích mức sử dụng CPU và bộ nhớ để đề xuất cấu hình phù hợp cho ứng dụng và nhóm node, bao gồm đánh giá các loại máy chủ Graviton.",
      "Đánh giá khả năng tự động mở rộng từ worker RabbitMQ đến cụm Kubernetes, đồng thời xem xét ảnh hưởng của việc thay đổi node đến tính sẵn sàng của dịch vụ.",
      "Rà soát hạ tầng AWS theo luồng lưu lượng và phụ thuộc giữa các dịch vụ để đề xuất phương án sử dụng tài nguyên hiệu quả hơn.",
      "Đối chiếu metrics, log và sự kiện Kubernetes để khoanh vùng nguyên nhân sự cố production qua các tầng ứng dụng, mạng và cơ sở dữ liệu.",
      "Phân tích xu hướng sử dụng tài nguyên và rà soát quy trình thu thập, luân chuyển và lưu giữ nhật ký hệ thống.",
      "Tham gia vận hành luồng triển khai với GitLab CI/CD và ArgoCD, điều tra quyền truy cập Kubernetes và rà soát chính sách mạng.",
    ],
  },
  {
    role: "DevOps & System Engineer", company: "PayTech JSC", location: "Cau Giay, Ha Noi",
    period: "02/2026 – 08/2026", color: "#a08060",
    note: "Products: VitaPay & eMoney (Digital Wallet Applications)",
    roleVi: "Kỹ sư DevOps & Hệ thống", locationVi: "Cầu Giấy, Hà Nội",
    periodVi: "02/2026 – 08/2026",
    noteVi: "Sản phẩm: VitaPay & eMoney (Ứng dụng ví điện tử)",
    bullets: [
      "Operated Linux and VMware infrastructure for two digital wallet platforms, from VM provisioning to ongoing server maintenance.",
      "Maintained highly available MariaDB and PostgreSQL clusters and handled backups and restores to support service recovery.",
      "Built Jenkins pipelines and delivered containerized services on Kubernetes using Helm and ArgoCD.",
      "Set up centralized monitoring and logging, configured network failover, and managed public traffic through Cloudflare.",
      "Coordinated with telecom providers on VAS infrastructure, covering server installation, hardening, and monitoring.",
    ],
    bulletsVi: [
      "Vận hành hạ tầng Linux và VMware cho hai nền tảng ví điện tử, từ cấp phát máy ảo đến duy trì hệ thống máy chủ.",
      "Vận hành cụm MariaDB và PostgreSQL có tính sẵn sàng cao, thực hiện sao lưu và phục hồi để hỗ trợ khôi phục dịch vụ.",
      "Xây dựng pipeline Jenkins và triển khai dịch vụ container trên Kubernetes với Helm và ArgoCD.",
      "Triển khai giám sát và log tập trung, cấu hình chuyển đổi dự phòng ở tầng mạng và quản lý lưu lượng qua Cloudflare.",
      "Phối hợp với các nhà mạng triển khai hạ tầng dịch vụ VAS, từ lắp đặt máy chủ đến gia cố bảo mật và giám sát.",
    ],
  },
  {
    role: "DevOps & System Admin", company: "MPSolutions Company", location: "Me Tri, Ha Noi",
    period: "05/2024 – 09/2025", color: "#a08060",
    roleVi: "DevOps & Quản trị hệ thống", locationVi: "Mễ Trì, Hà Nội",
    periodVi: "05/2024 – 09/2025",
    bullets: [
      "Deployed applications on on-premises Linux and managed virtual servers on VMware ESXi.",
      "Set up and maintained Testing, Staging, and Production environments to support the release process.",
      "Automated builds and deployments with Jenkins and operated services packaged with Docker Compose.",
      "Managed database backups, recovery, and load balancing, and monitored system health with Prometheus and Grafana.",
    ],
    bulletsVi: [
      "Triển khai ứng dụng trên hạ tầng Linux tại chỗ và quản lý máy chủ ảo trên VMware ESXi.",
      "Thiết lập và duy trì các môi trường Testing, Staging và Production phục vụ quy trình phát hành.",
      "Tự động hóa quy trình biên dịch và triển khai với Jenkins, đồng thời vận hành các dịch vụ container bằng Docker Compose.",
      "Phụ trách sao lưu, phục hồi và cân bằng tải cho cơ sở dữ liệu, theo dõi tình trạng hệ thống với Prometheus và Grafana.",
    ],
  },
  {
    role: "Frontend Intern", company: "Remote",
    period: "03/2024 – 05/2024", color: "#7a6a5a",
    roleVi: "Thực tập sinh Frontend", companyVi: "Làm việc từ xa",
    periodVi: "03/2024 – 05/2024",
    bullets: [
      "Contributed to the Arobid web application using Next.js and TypeScript.",
      "Integrated backend APIs and resolved issues in the interface and application logic.",
    ],
    bulletsVi: [
      "Tham gia phát triển ứng dụng web Arobid bằng Next.js và TypeScript.",
      "Tích hợp API backend và xử lý lỗi giao diện, logic ứng dụng.",
    ],
  },
];

const PROJECTS = [
  {
    name: "Linux Kernel Packet Processing Monitoring",
    link: "https://github.com/SeanNG21/kernel-packet-tracer/",
    tags: ["eBPF", "Kernel", "Observability", "Go"],
    desc: "A monitoring system built using eBPF to trace and visualize network packet processing inside the Linux kernel in real time, enabling low-overhead observability and deep inspection of kernel-level network behavior.",
    nameVi: "Giám sát xử lý gói tin trong Linux Kernel",
    descVi: "Hệ thống giám sát sử dụng eBPF để theo dõi và trực quan hóa quá trình xử lý gói tin mạng bên trong Linux kernel theo thời gian thực, mang lại khả năng quan sát với chi phí thấp và phân tích sâu hành vi mạng ở cấp kernel.",
  },
  {
    name: "Autoscaling Databases in Kubernetes",
    link: null,
    tags: ["Kubernetes", "Autoscaling", "Cost Optimization", "Helm"],
    desc: "A functionality enabling a cluster to autonomously adjust node count and allocate/deallocate pod resources based on demand, optimizing resource utilization and performance.",
    nameVi: "Tự động mở rộng cơ sở dữ liệu trên Kubernetes",
    descVi: "Tính năng cho phép cluster tự động điều chỉnh số lượng node, cấp phát hoặc thu hồi tài nguyên pod theo nhu cầu, qua đó tối ưu mức sử dụng tài nguyên và hiệu năng.",
  },
  {
    name: "Transportation & Delivery Website",
    link: null,
    tags: ["DMS", "Web", "Logistics", "Docker"],
    desc: "A delivery management software (DMS) for coordinating, overseeing, and executing delivery tasks efficiently across logistics operations.",
    nameVi: "Website vận tải & giao nhận",
    descVi: "Phần mềm quản lý giao nhận (DMS) hỗ trợ điều phối, giám sát và thực hiện hiệu quả các tác vụ giao hàng trong hoạt động logistics.",
  },
];

const COPY = {
  en: {
    nav: [
      { id: "about", label: "About" },
      { id: "experience", label: "Experience" },
      { id: "skills", label: "Skills" },
      { id: "projects", label: "Projects" },
      { id: "contact", label: "Contact" },
    ],
    location: "Ha Noi, Vietnam · DevOps Engineer",
    intro: "I operate cloud infrastructure on AWS and Kubernetes, automate software delivery, and troubleshoot production systems.",
    heroStats: [["2+", "Years"], [PROJECTS.length, "Selected projects"], ["3", "Companies"]],
    scroll: "Scroll",
    description: "Nguyễn Việt Hùng is a DevOps Engineer working with AWS EKS, Kubernetes, observability, CI/CD automation, and production troubleshooting.",
    aboutEyebrow: "About",
    aboutTitle: <>Engineering<br /><em>reliable</em><br />systems.</>,
    aboutParagraphs: [
      "At OpenCommerce Group, I use telemetry to trace incidents across application and infrastructure layers and recommend changes to resource allocation and capacity.",
      "I bring a background in Linux and VMware operations, database high availability and recovery, and automating application delivery across environments.",
    ],
    education: "Education",
    university: "University of Engineering and Technology",
    major: "Vietnam National University · Computer Networking & Data Communications",
    gpa: "GPA",
    stats: [
      { num: PROJECTS.length, suffix: "", label: "Selected projects" },
      { num: 3, suffix: "", label: "Companies" },
      { num: 10, suffix: "+", label: "Tech Stack" },
      { num: 2, suffix: "+ yrs", label: "Experience" },
    ],
    career: "Career",
    experienceTitle: <>Work <em>Experience</em></>,
    expertise: "Expertise",
    skillsTitle: <>Technical <em>Skills</em></>,
    exploringTitle: "Currently exploring",
    exploring: [
      "Distributed tracing with OpenTelemetry, Elastic APM, Tempo, and Jaeger.",
      "Cilium/Hubble, AWS VPC CNI chaining, and L3/L4 traffic visibility.",
      "k6 performance testing with scenarios based on real traffic and logs.",
    ],
    work: "Work",
    projectsTitle: <>Selected <em>Projects</em></>,
    projectLink: "Link",
    contactEyebrow: "Get In Touch",
    contactTitle: <>Let's connect<br /><em>& collaborate.</em></>,
    contactText: "Open to DevOps roles, infrastructure consulting, and interesting cloud-native projects.",
    footer: "© 2026 Nguyễn Việt Hùng · Built with React & Framer Motion",
    backToTop: "Back to top ↑",
    themeLabel: "Toggle theme",
    languageLabel: "Chuyển sang tiếng Việt",
    menuLabel: "Toggle navigation",
  },
  vi: {
    nav: [
      { id: "about", label: "Giới thiệu" },
      { id: "experience", label: "Kinh nghiệm" },
      { id: "skills", label: "Kỹ năng" },
      { id: "projects", label: "Dự án" },
      { id: "contact", label: "Liên hệ" },
    ],
    location: "Hà Nội, Việt Nam · Kỹ sư DevOps",
    intro: "Tôi tập trung vào vận hành hạ tầng AWS và Kubernetes, tự động hóa triển khai và xử lý sự cố trên hệ thống đang phục vụ người dùng.",
    heroStats: [["2+", "Năm"], [PROJECTS.length, "Dự án tiêu biểu"], ["3", "Công ty"]],
    scroll: "Cuộn xuống",
    description: "Nguyễn Việt Hùng, kỹ sư DevOps tập trung vào AWS EKS, Kubernetes, quan sát hệ thống, tự động hóa CI/CD và xử lý sự cố production.",
    aboutEyebrow: "Giới thiệu",
    aboutTitle: <>Kiến tạo<br />hệ thống <em>tin cậy.</em></>,
    aboutParagraphs: [
      "Tại OpenCommerce Group, tôi phân tích dữ liệu giám sát để xác định nguyên nhân gốc của sự cố ở tầng ứng dụng và hạ tầng, đồng thời đề xuất phương án phân bổ tài nguyên và mở rộng hệ thống.",
      "Tôi có nền tảng vận hành Linux và VMware, duy trì tính sẵn sàng và khả năng phục hồi của cơ sở dữ liệu, cũng như tự động hóa triển khai qua nhiều môi trường.",
    ],
    education: "Học vấn",
    university: "Trường Đại học Công nghệ",
    major: "Đại học Quốc gia Hà Nội · Mạng máy tính & Truyền thông dữ liệu",
    gpa: "Điểm GPA",
    stats: [
      { num: PROJECTS.length, suffix: "", label: "Dự án tiêu biểu" },
      { num: 3, suffix: "", label: "Công ty" },
      { num: 10, suffix: "+", label: "Công nghệ" },
      { num: 2, suffix: "+ năm", label: "Kinh nghiệm" },
    ],
    career: "Sự nghiệp",
    experienceTitle: <>Kinh nghiệm <em>làm việc</em></>,
    expertise: "Chuyên môn",
    skillsTitle: <>Kỹ năng <em>kỹ thuật</em></>,
    exploringTitle: "Đang tìm hiểu",
    exploring: [
      "Truy vết phân tán với OpenTelemetry, Elastic APM, Tempo và Jaeger.",
      "Cilium/Hubble, AWS VPC CNI chaining và quan sát lưu lượng L3/L4.",
      "Kiểm thử hiệu năng bằng k6, chọn kịch bản dựa trên lưu lượng và log thực tế.",
    ],
    work: "Sản phẩm",
    projectsTitle: <>Dự án <em>tiêu biểu</em></>,
    projectLink: "Xem",
    contactEyebrow: "Kết nối",
    contactTitle: <>Hãy kết nối<br /><em>& cùng hợp tác.</em></>,
    contactText: "Sẵn sàng cho các vị trí DevOps, tư vấn hạ tầng và những dự án cloud-native thú vị.",
    footer: "© 2026 Nguyễn Việt Hùng · Xây dựng với React & Framer Motion",
    backToTop: "Lên đầu trang ↑",
    themeLabel: "Chuyển giao diện sáng/tối",
    languageLabel: "Switch to English",
    menuLabel: "Mở hoặc đóng điều hướng",
  },
};

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

function Counter({ to, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const step = to / (1800 / 16);
    const iv = setInterval(() => {
      i += step;
      if (i >= to) { setCount(to); clearInterval(iv); }
      else setCount(Math.floor(i));
    }, 16);
    return () => clearInterval(iv);
  }, [inView, to]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [navScrolled, setNavScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [language, setLanguage] = useState("en");
  const content = COPY[language];
  const isVietnamese = language === "vi";

  // ─── Theme tokens ────────────────────────────────────────────────────────────
  const T = dark ? {
    bg: "#0f0f0f",
    bgCard: "#171717",
    bgCardHover: "#1c1c1c",
    bgEdu: "#171717",
    bgPeriod: "rgba(255,255,255,0.04)",
    text: "#c8d0e0",
    textHeading: "#e7e5e4",
    textMuted: "rgba(231,229,228,0.58)",
    textFaint: "rgba(231,229,228,0.46)",
    textVeryFaint: "rgba(231,229,228,0.28)",
    textNav: "rgba(231,229,228,0.45)",
    accent: "#c6a77d",
    accentR: "198,167,125",
    borderCard: "rgba(198,167,125,0.09)",
    borderCardHover: "rgba(198,167,125,0.3)",
    borderPeriod: "rgba(255,255,255,0.07)",
    borderEdu: "rgba(198,167,125,0.12)",
    borderStat: "rgba(198,167,125,0.22)",
    borderDivider: "rgba(198,167,125,0.22)",
    borderFooter: "rgba(198,167,125,0.1)",
    navBg: "rgba(15,15,15,0.96)",
    menuBg: "rgba(15,15,15,0.97)",
    menuBorder: "rgba(198,167,125,0.12)",
    menuItemBorder: "rgba(255,255,255,0.04)",
    tagBorder: "rgba(198,167,125,0.25)",
    tagBg: "rgba(198,167,125,0.06)",
    tagColor: "rgba(198,167,125,0.7)",
    glassCardBg: "rgba(20,18,14,0.78)",
    glassCardBorder: "rgba(198,167,125,0.15)",
    contactBorder: "rgba(198,167,125,0.1)",
    contactColor: "rgba(231,229,228,0.5)",
    contactHoverBg: "rgba(198,167,125,0.05)",
    projRadial: "rgba(198,167,125,0.055)",
    toggleBg: "rgba(198,167,125,0.12)",
    toggleBorder: "rgba(198,167,125,0.2)",
    scrollbarTrack: "#0f0f0f",
    scrollbarThumb: "#c6a77d44",
    heroBg: "linear-gradient(145deg, #1e1a14, #2a221a)",
    heroOverlay: "linear-gradient(to top, rgba(15,15,15,0.4) 0%, transparent 55%)",
    grainOpacity: 0.45,
    glow1: "rgba(198,167,125,0.05)",
    glow2: "rgba(198,167,125,0.04)",
    footerText: "rgba(231,229,228,0.18)",
    footerLink: "rgba(198,167,125,0.45)",
    scrollLabel: "rgba(231,229,228,0.22)",
    scrollChevron: "rgba(198,167,125,0.38)",
    navBorder: "rgba(198,167,125,0.08)",
  } : {
    bg: "#f7f5f2",
    bgCard: "#ffffff",
    bgCardHover: "#f5f0e8",
    bgEdu: "#f7f5f2",
    bgPeriod: "rgba(0,0,0,0.04)",
    text: "#4a4540",
    textHeading: "#1a1714",
    textMuted: "rgba(26,23,20,0.65)",
    textFaint: "rgba(26,23,20,0.52)",
    textVeryFaint: "rgba(26,23,20,0.38)",
    textNav: "rgba(26,23,20,0.45)",
    accent: "#9a7348",
    accentR: "154,115,72",
    borderCard: "rgba(154,115,72,0.14)",
    borderCardHover: "rgba(154,115,72,0.38)",
    borderPeriod: "rgba(0,0,0,0.08)",
    borderEdu: "rgba(154,115,72,0.15)",
    borderStat: "rgba(154,115,72,0.25)",
    borderDivider: "rgba(154,115,72,0.18)",
    borderFooter: "rgba(154,115,72,0.15)",
    navBg: "rgba(247,245,242,0.96)",
    menuBg: "rgba(247,245,242,0.98)",
    menuBorder: "rgba(154,115,72,0.15)",
    menuItemBorder: "rgba(0,0,0,0.06)",
    tagBorder: "rgba(154,115,72,0.28)",
    tagBg: "rgba(154,115,72,0.08)",
    tagColor: "rgba(154,115,72,0.85)",
    glassCardBg: "rgba(245,242,237,0.92)",
    glassCardBorder: "rgba(154,115,72,0.2)",
    contactBorder: "rgba(154,115,72,0.18)",
    contactColor: "rgba(26,23,20,0.5)",
    contactHoverBg: "rgba(154,115,72,0.06)",
    projRadial: "rgba(154,115,72,0.055)",
    toggleBg: "rgba(154,115,72,0.1)",
    toggleBorder: "rgba(154,115,72,0.22)",
    scrollbarTrack: "#f7f5f2",
    scrollbarThumb: "#9a734844",
    heroBg: "linear-gradient(145deg, #ede8df, #e0d5c5)",
    heroOverlay: "linear-gradient(to top, rgba(247,245,242,0.35) 0%, transparent 55%)",
    grainOpacity: 0.18,
    glow1: "rgba(154,115,72,0.07)",
    glow2: "rgba(154,115,72,0.05)",
    footerText: "rgba(26,23,20,0.28)",
    footerLink: "rgba(154,115,72,0.6)",
    scrollLabel: "rgba(26,23,20,0.28)",
    scrollChevron: "rgba(154,115,72,0.5)",
    navBorder: "rgba(154,115,72,0.1)",
  };

  useEffect(() => {
    const ids = ["home", "about", "experience", "skills", "projects", "contact"];
    const onScroll = () => {
      setNavScrolled(window.scrollY > 50);
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 130) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.querySelector('meta[name="description"]').content = COPY[language].description;
  }, [language]);

  return (
    <div lang={language} style={{ background: T.bg, color: T.text, minHeight: "100vh", overflowX: "hidden", transition: "background 0.35s, color 0.35s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600&family=Lora:ital,wght@0,600;0,700;1,500&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${T.scrollbarTrack}; }
        ::-webkit-scrollbar-thumb { background: ${T.scrollbarThumb}; border-radius: 2px; }

        @keyframes float0 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-9px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }

        .grain {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          opacity: ${T.grainOpacity};
        }
        .nav-link {
          font-family: 'Be Vietnam Pro', sans-serif;
          font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase;
          color: ${T.textNav}; text-decoration: none; cursor: pointer;
          transition: color 0.25s; background: none; border: none; padding: 0;
        }
        .nav-link:hover, .nav-link.active { color: ${T.accent}; }
        .tag-pill {
          font-family: 'Be Vietnam Pro', sans-serif;
          font-size: 11.5px; font-weight: 400; letter-spacing: 0.03em;
          padding: 4px 12px; border-radius: 100px;
          border: 1px solid ${T.tagBorder};
          color: ${T.tagColor};
          background: ${T.tagBg};
          overflow-wrap: anywhere;
          max-width: 100%;
          transition: border-color 0.25s, background 0.25s;
        }
        .glass {
          background: ${T.glassCardBg};
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid ${T.glassCardBorder};
        }
        .hero-inner { max-width: 1200px; margin: 0 auto; padding: 120px 40px 80px; width: 100%; position: relative; }
        .hero-grid {
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-template-areas: "identity portrait" "summary portrait";
          grid-template-rows: 1fr 1fr; column-gap: 64px;
        }
        .hero-identity { grid-area: identity; align-self: end; min-width: 0; }
        .hero-name { font-size: clamp(48px, 6.5vw, 84px); margin: 0 0 18px; }
        .hero-summary { grid-area: summary; align-self: start; }
        .hero-img-col { grid-area: portrait; align-self: center; display: flex; justify-content: center; min-width: 0; }
        .hero-stats { display: flex; gap: 28px; flex-wrap: wrap; }
        .hero-photo { position: relative; width: min(350px, calc(100% - 48px)); }
        .hero-intro { margin: 0 0 36px; }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }
        @media (max-width: 600px) { .skills-grid { grid-template-columns: 1fr; } }
        .skill-card {
          background: ${T.bgCard}; border: 1px solid ${T.borderCard};
          border-radius: 10px; padding: 22px 24px;
          display: flex; flex-direction: column; gap: 14px;
          transition: border-color 0.3s, background 0.3s;
          height: 100%;
        }
        .skill-card:hover { border-color: ${T.borderCardHover}; background: ${T.bgCardHover}; }
        .skill-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        @media (max-width: 680px) { .projects-grid { grid-template-columns: 1fr; } }
        .proj-card {
          background: ${T.bgCard}; border: 1px solid ${T.borderCard};
          border-radius: 10px; padding: 26px 28px;
          display: flex; flex-direction: column; gap: 12px;
          transition: border-color 0.35s, transform 0.35s, background 0.35s;
          position: relative; overflow: hidden; height: 100%;
        }
        .proj-card::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse at top left, ${T.projRadial}, transparent 65%);
          opacity: 0; transition: opacity 0.35s;
        }
        .proj-card:hover { border-color: ${T.borderCardHover}; transform: translateY(-3px); }
        .proj-card:hover::before { opacity: 1; }
        .exp-card {
          position: relative; border-left: 2px solid;
          padding: 22px 0 22px 32px;
          transition: padding-left 0.25s;
        }
        .exp-card:hover { padding-left: 40px; }
        .divider-line {
          height: 1px;
          background: linear-gradient(to right, transparent, ${T.borderDivider}, transparent);
          max-width: 900px; margin: 0 auto;
        }
        .contact-link {
          display: flex; align-items: center; gap: 10px;
          font-family: 'Be Vietnam Pro', sans-serif; font-size: 14px;
          color: ${T.contactColor}; text-decoration: none;
          padding: 14px 18px; border: 1px solid ${T.contactBorder};
          border-radius: 8px; transition: border-color 0.25s, color 0.25s, background 0.25s;
        }
        .contact-link:hover { border-color: ${T.borderCardHover}; color: ${T.accent}; background: ${T.contactHoverBg}; }
        .theme-toggle {
          display: flex; align-items: center; justify-content: center;
          width: 36px; height: 36px; border-radius: 50%;
          background: ${T.toggleBg}; border: 1px solid ${T.toggleBorder};
          cursor: pointer; color: ${T.accent};
          transition: background 0.25s, border-color 0.25s, transform 0.2s;
        }
        .theme-toggle:hover { transform: scale(1.1); background: ${T.contactHoverBg}; }
        .language-toggle {
          display: flex; align-items: center; justify-content: center;
          min-width: 42px; height: 36px; padding: 0 10px; border-radius: 18px;
          background: ${T.toggleBg}; border: 1px solid ${T.toggleBorder};
          cursor: pointer; color: ${T.accent};
          font-family: 'Be Vietnam Pro', sans-serif; font-size: 11px; font-weight: 500;
          letter-spacing: 0.08em;
          transition: background 0.25s, border-color 0.25s, transform 0.2s;
        }
        .language-toggle:hover { transform: translateY(-1px); background: ${T.contactHoverBg}; }
        .section-title em { color: ${T.accent}; }
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: minmax(0, 1fr) minmax(0, 38%);
            grid-template-areas: "identity portrait" "summary summary";
            grid-template-rows: auto auto; gap: 22px 14px;
          }
          .hero-inner { padding: 82px clamp(16px, 5vw, 32px) 76px; }
          .hero-identity { align-self: center; }
          .hero-name { font-size: clamp(29px, 8.7vw, 62px); margin-bottom: 0; }
          .hero-photo { width: min(100%, 216px); }
          .hero-stats { gap: 14px 20px; }
          .hero-img-col .glass { display: none; }
          .hero-intro { margin-bottom: 20px; }
          #about, #experience, #skills, #projects, #contact { padding: 72px 24px !important; }
          .exp-card, .exp-card:hover { padding-left: 18px; }
          .about-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .stats-row { grid-template-columns: repeat(2, 1fr) !important; }
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>

      <div className="grain" />

      {/* Ambient glows */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 650, height: 650, borderRadius: "50%", background: T.glow1, filter: "blur(90px)", top: -220, left: -200 }} />
        <div style={{ position: "absolute", width: 480, height: 480, borderRadius: "50%", background: T.glow2, filter: "blur(80px)", bottom: "5%", right: -160 }} />
      </div>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: navScrolled ? T.navBg : "transparent",
        backdropFilter: navScrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: navScrolled ? "blur(12px)" : "none",
        borderBottom: navScrolled ? `1px solid ${T.navBorder}` : "none",
        transition: "background 0.3s, border-color 0.3s",
        padding: "14px 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ fontFamily: "'Lora', serif", fontSize: 20, fontWeight: 700, color: T.textHeading }}>
          NVH<span style={{ color: T.accent }}>.</span>
        </div>
        <div className="desktop-nav" style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {content.nav.map(item => (
            <a key={item.id} className={`nav-link${activeSection === item.id ? " active" : ""}`}
              href={`#${item.id}`}>{item.label}</a>
          ))}
          <button className="language-toggle" onClick={() => setLanguage(isVietnamese ? "en" : "vi")}
            aria-label={content.languageLabel} title={content.languageLabel}>
            {isVietnamese ? "EN" : "VI"}
          </button>
          {/* Light / Dark toggle */}
          <button className="theme-toggle" onClick={() => setDark(!dark)}
            aria-label={content.themeLabel} title={content.themeLabel}>
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="language-toggle hamburger-btn" onClick={() => setLanguage(isVietnamese ? "en" : "vi")}
            style={{ display: "none" }} aria-label={content.languageLabel} title={content.languageLabel}>
            {isVietnamese ? "EN" : "VI"}
          </button>
          {/* Mobile theme toggle */}
          <button className="theme-toggle hamburger-btn" onClick={() => setDark(!dark)}
            style={{ display: "none" }} aria-label={content.themeLabel} title={content.themeLabel}>
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button className="hamburger-btn" onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", background: "none", border: "none", color: T.textHeading, cursor: "pointer", alignItems: "center", justifyContent: "center" }}
            aria-label={content.menuLabel}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{ position: "fixed", top: 58, left: 0, right: 0, zIndex: 99,
              background: T.menuBg, borderBottom: `1px solid ${T.menuBorder}`,
              display: "flex", flexDirection: "column" }}>
            {content.nav.map(item => (
              <a key={item.id} className="nav-link" href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                style={{ padding: "15px 24px", borderBottom: `1px solid ${T.menuItemBorder}`, fontSize: 13 }}>
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", zIndex: 1 }}>
        <div className="hero-inner">
          <div className="hero-grid">
            <div className="hero-identity">
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.15 }}>
                <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: T.accent, marginBottom: 16 }}>
                  {content.location}
                </div>
              </motion.div>
              <motion.h1 className="hero-name" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ fontFamily: "'Lora', serif", fontWeight: 700, lineHeight: 1.1, color: T.textHeading }}>
                Nguyễn<br /><em style={{ color: T.accent }}>Việt Hùng</em>
              </motion.h1>
            </div>

            <motion.div className="hero-summary" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}>
              <div style={{ height: 1, width: 52, background: `linear-gradient(to right, ${T.accent}55, transparent)`, marginBottom: 18 }} />
              <p className="hero-intro" style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 15, lineHeight: 1.9, color: T.textMuted, maxWidth: 430 }}>
                {content.intro}
              </p>
              <div className="hero-stats">
                {content.heroStats.map(([val, label]) => (
                  <div key={label}>
                    <div style={{ fontFamily: "'Lora', serif", fontSize: 34, fontWeight: 700, color: T.accent, lineHeight: 1 }}>{val}</div>
                    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: T.textVeryFaint, marginTop: 5 }}>{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* HERO PHOTO */}
            <div className="hero-img-col">
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }} className="hero-photo">
                <div style={{
                  aspectRatio: "350 / 460", borderRadius: 14,
                  border: `1px solid rgba(${T.accentR},0.22)`,
                  boxShadow: `0 32px 70px rgba(0,0,0,${dark ? 0.55 : 0.18})`,
                  background: T.heroBg,
                  overflow: "hidden", position: "relative"
                }}>
                  <img
                    src={`${import.meta.env.BASE_URL}profile.jpg`}
                    alt="Nguyễn Việt Hùng"
                    style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: T.heroOverlay }} />
                </div>
                {[
                  { text: "Kubernetes", pos: { top: 30, right: -52 }, anim: "float0", dur: "5.5s" },
                  { text: "Prometheus", pos: { bottom: 90, right: -60 }, anim: "float1", dur: "7s" },
                  { text: "Jenkins",    pos: { bottom: 30, left: -44 }, anim: "float2", dur: "6.5s" },
                ].map(({ text, pos, anim, dur }) => (
                  <div key={text} className="glass" style={{ position: "absolute", ...pos, padding: "8px 15px", borderRadius: 8, fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 12, color: T.accent, animation: `${anim} ${dur} ease-in-out infinite` }}>
                    {text}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
            style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <span style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: T.scrollLabel }}>{content.scroll}</span>
            <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
              <ChevronDown size={14} style={{ color: T.scrollChevron }} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "110px 40px", maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 80, alignItems: "start" }}>
          <FadeUp>
            <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: T.accent, marginBottom: 14 }}>{content.aboutEyebrow}</div>
            <h2 className="section-title" style={{ fontFamily: "'Lora', serif", fontSize: "clamp(34px, 4vw, 56px)", fontWeight: 700, color: T.textHeading, lineHeight: 1.15, margin: 0 }}>
              {content.aboutTitle}
            </h2>
          </FadeUp>
          <FadeUp delay={0.18}>
            <p style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 15, lineHeight: 1.9, color: T.textMuted, marginBottom: 18, marginTop: 0 }}>
              {content.aboutParagraphs[0]}
            </p>
            <p style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 15, lineHeight: 1.9, color: T.textMuted, marginBottom: 36, marginTop: 0 }}>
              {content.aboutParagraphs[1]}
            </p>
            <div style={{ background: T.bgEdu, border: `1px solid ${T.borderEdu}`, borderRadius: 10, padding: "18px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
              <div>
                <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: T.accent, marginBottom: 6 }}>{content.education}</div>
                <div style={{ fontFamily: "'Lora', serif", fontSize: 15.5, fontWeight: 600, color: T.textHeading }}>{content.university}</div>
                <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 12.5, color: T.textVeryFaint, marginTop: 4 }}>{content.major}</div>
              </div>
              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <div style={{ fontFamily: "'Lora', serif", fontSize: 30, fontWeight: 700, color: T.accent, lineHeight: 1 }}>3.34</div>
                <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 9.5, letterSpacing: "0.1em", textTransform: "uppercase", color: T.textVeryFaint, marginTop: 3 }}>{content.gpa}</div>
              </div>
            </div>
            <div className="stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
              {content.stats.map((item, i) => (
                <div key={i} style={{ borderLeft: `2px solid ${T.borderStat}`, paddingLeft: 14 }}>
                  <div style={{ fontFamily: "'Lora', serif", fontSize: 30, fontWeight: 700, color: T.accent, lineHeight: 1 }}>
                    <Counter to={item.num} suffix={item.suffix} />
                  </div>
                  <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, color: T.textVeryFaint, marginTop: 4 }}>{item.label}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      <div className="divider-line" />

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: "110px 40px", maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeUp>
          <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: T.accent, marginBottom: 14 }}>{content.career}</div>
          <h2 className="section-title" style={{ fontFamily: "'Lora', serif", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 700, color: T.textHeading, lineHeight: 1.2, marginTop: 0, marginBottom: 52 }}>
            {content.experienceTitle}
          </h2>
        </FadeUp>
        <div style={{ maxWidth: 780 }}>
          {EXPERIENCES.map((exp, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <div className="exp-card" style={{ borderColor: exp.color + "48", paddingBottom: i < EXPERIENCES.length - 1 ? 36 : 20 }}>
                <div style={{ position: "absolute", left: -8, top: 26, width: 13, height: 13, borderRadius: "50%", background: exp.color, border: `2px solid ${T.bg}`, boxShadow: `0 0 10px ${exp.color}55` }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                  <div>
                    <div style={{ fontFamily: "'Lora', serif", fontSize: 20, fontWeight: 600, color: T.textHeading }}>{isVietnamese ? exp.roleVi : exp.role}</div>
                    <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 13, color: exp.color, marginTop: 3 }}>{isVietnamese ? exp.companyVi ?? exp.company : exp.company}{exp.location && ` · ${isVietnamese ? exp.locationVi : exp.location}`}</div>
                    {(isVietnamese ? exp.noteVi : exp.note) && <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 12, color: T.textVeryFaint, marginTop: 3, fontStyle: "italic" }}>{isVietnamese ? exp.noteVi : exp.note}</div>}
                  </div>
                  <span style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, color: T.textVeryFaint, background: T.bgPeriod, border: `1px solid ${T.borderPeriod}`, padding: "3px 11px", borderRadius: 100, whiteSpace: "nowrap" }}>
                    {isVietnamese ? exp.periodVi : exp.period}
                  </span>
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 5 }}>
                  {(isVietnamese ? exp.bulletsVi : exp.bullets).map((b, j) => (
                    <li key={j} style={{ display: "flex", gap: 8, fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 13, lineHeight: 1.8, color: T.textFaint }}>
                      <span style={{ color: exp.color, flexShrink: 0, marginTop: 2 }}>▸</span><span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <div className="divider-line" />

      {/* SKILLS */}
      <section id="skills" style={{ padding: "110px 40px", maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeUp>
          <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: T.accent, marginBottom: 14 }}>{content.expertise}</div>
          <h2 className="section-title" style={{ fontFamily: "'Lora', serif", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 700, color: T.textHeading, lineHeight: 1.2, marginTop: 0, marginBottom: 44 }}>
            {content.skillsTitle}
          </h2>
        </FadeUp>
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <FadeUp key={i} delay={Math.floor(i / 2) * 0.09 + (i % 2) * 0.05}>
              <div className="skill-card">
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: T.accent, flexShrink: 0 }}>{SKILL_ICONS[s.icon]}</span>
                  <span style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 13, fontWeight: 500, color: T.textHeading, letterSpacing: "0.02em" }}>{isVietnamese ? s.labelVi : s.label}</span>
                </div>
                <div className="skill-tags">
                  {s.tags.concat((isVietnamese ? s.extraTagsVi : s.extraTags) ?? []).map(tag => <span key={tag} className="tag-pill">{tag}</span>)}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp>
          <div className="skill-card" style={{ marginTop: 14 }}>
            <h3 style={{ fontFamily: "'Lora', serif", fontSize: 18, color: T.textHeading, margin: 0 }}>{content.exploringTitle}</h3>
            <ul style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 13, lineHeight: 1.8, color: T.textFaint, margin: 0, paddingInlineStart: 18 }}>
              {content.exploring.map(topic => <li key={topic}>{topic}</li>)}
            </ul>
          </div>
        </FadeUp>
      </section>

      <div className="divider-line" />

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "110px 40px", maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeUp>
          <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: T.accent, marginBottom: 14 }}>{content.work}</div>
          <h2 className="section-title" style={{ fontFamily: "'Lora', serif", fontSize: "clamp(30px, 4vw, 50px)", fontWeight: 700, color: T.textHeading, lineHeight: 1.2, marginTop: 0, marginBottom: 44 }}>
            {content.projectsTitle}
          </h2>
        </FadeUp>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <FadeUp key={i} delay={Math.floor(i / 2) * 0.1 + (i % 2) * 0.05}>
              <div className="proj-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ fontSize: 26 }}>{p.emoji}</span>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer"
                      style={{ display: "flex", alignItems: "center", gap: 4, fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: T.tagColor, textDecoration: "none" }}>
                      {content.projectLink} <ExternalLink size={11} />
                    </a>
                  )}
                </div>
                <h3 style={{ fontFamily: "'Lora', serif", fontSize: 17.5, fontWeight: 600, color: T.textHeading, margin: 0, lineHeight: 1.45 }}>{isVietnamese ? p.nameVi : p.name}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.tags.map((t, j) => <span key={j} className="tag-pill">{t}</span>)}
                </div>
                <p style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 13, lineHeight: 1.8, color: T.textFaint, margin: 0, flexGrow: 1 }}>{isVietnamese ? p.descVi : p.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <div className="divider-line" />

      {/* CONTACT */}
      <section id="contact" style={{ padding: "110px 40px 120px", maxWidth: 760, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <FadeUp>
          <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: T.accent, marginBottom: 14 }}>{content.contactEyebrow}</div>
          <h2 className="section-title" style={{ fontFamily: "'Lora', serif", fontSize: "clamp(36px, 5vw, 62px)", fontWeight: 700, color: T.textHeading, lineHeight: 1.15, marginTop: 0, marginBottom: 18 }}>
            {content.contactTitle}
          </h2>
          <p style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 15, lineHeight: 1.85, color: T.textFaint, marginBottom: 48, marginTop: 0 }}>
            {content.contactText}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
            {[
              { icon: <Mail size={15} />, label: "nguyenviethung21092003@gmail.com", href: "mailto:nguyenviethung21092003@gmail.com" },
              { icon: <Github size={15} />, label: "SeanNG21 / GitHub", href: "https://github.com/SeanNG21" },
              { icon: <Linkedin size={15} />, label: "hungnguyen21ng", href: "https://linkedin.com/in/hungnguyen21ng" },
              { icon: <Facebook size={15} />, label: "Facebook", href: "#" },
            ].map((item, i) => (
              <a key={i} className="contact-link" href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <span style={{ color: T.accent, flexShrink: 0 }}>{item.icon}</span>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.label}</span>
                <ArrowUpRight size={12} style={{ marginLeft: "auto", flexShrink: 0, opacity: 0.35 }} />
              </a>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${T.borderFooter}`, padding: "26px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, position: "relative", zIndex: 1 }}>
        <div style={{ fontFamily: "'Lora', serif", fontSize: 17, fontWeight: 700, color: T.textHeading }}>NVH<span style={{ color: T.accent }}>.</span></div>
        <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, color: T.footerText, letterSpacing: "0.03em" }}>{content.footer}</div>
        <a href="#home" style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 11, color: T.footerLink, letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none" }}>{content.backToTop}</a>
      </footer>
    </div>
  );
}
