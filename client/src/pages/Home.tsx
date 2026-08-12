import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Github,
  Mail,
  ExternalLink,
  Code2,
  Zap,
  Layers,
  Briefcase,
  GraduationCap,
  MapPin,
  Phone,
  Globe,
  Download,
  Terminal,
  Database,
  Cpu,
  LineChart,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const SECTION_IDS = [
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "contact",
];

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSections((prev) => new Set(prev).add(id));
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -60px 0px",
        }
      );

      const el = sectionRefs.current[id];
      if (el) {
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrollY > 50
            ? "bg-background/80 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-foreground to-muted-foreground flex items-center justify-center text-background font-bold text-sm">
              LS
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-sm hover:text-accent smooth-transition">
              About
            </a>
            <a href="#projects" className="text-sm hover:text-accent smooth-transition">
              Projects
            </a>
            <a href="#experience" className="text-sm hover:text-accent smooth-transition">
              Experience
            </a>
            <a href="#skills" className="text-sm hover:text-accent smooth-transition">
              Skills
            </a>
            <a href="#contact" className="text-sm hover:text-accent smooth-transition">
              Contact
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-card border border-border hover:border-accent/50 text-foreground hover:text-accent smooth-transition"
              aria-label="Toggle theme"
              title="Switch between light and dark mode"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </nav>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background z-[1]" />

        <div className="container max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-3 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/80 border border-border/60 backdrop-blur-sm hero-animate">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                <span className="text-xs font-medium text-muted-foreground tracking-wide uppercase">Kigali, Rwanda</span>
              </div>
              <h1 className="font-sora font-semibold text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight hero-animate-delay-1">
                <span className="text-accent">G.Samantha Linda</span>
              </h1>
              <p className="text-xl md:text-2xl text-foreground/90 max-w-2xl leading-snug font-medium hero-animate-delay-2">
                Software Engineer & Technical Product Manager
              </p>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed hero-animate-delay-3">
                I build scalable digital solutions that optimize complex workflows and streamline data-driven systems — bridging engineering, product, and business strategy.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1 hero-animate-delay-3">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold group"
                  asChild
                >
                  <a href="#projects">
                    View Projects
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 smooth-transition" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-accent/40 hover:border-accent hover:bg-accent/5"
                  asChild
                >
                  <a href="mailto:gsamanthalinda@gmail.com">
                    <Mail className="mr-2 w-4 h-4" />
                    Get In Touch
                  </a>
                </Button>
              </div>
            </div>
            <div className="hidden lg:flex lg:col-span-2 justify-center hero-animate-delay-2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-foreground/10 to-muted-foreground/10 blur-3xl rounded-full" />
                <img
                  src="/portfolio.png"
                  alt="G.Samantha Linda"
                  className="relative w-72 xl:w-80 h-72 xl:h-80 object-cover rounded-3xl border border-border shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        ref={(el) => { sectionRefs.current["about"] = el; }}
        className="py-24 md:py-32 border-t border-border"
      >
        <div className="container max-w-4xl mx-auto px-4">
          <div
            className={`transition-all duration-700 ease-out ${
              visibleSections.has("about")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="font-sora font-bold text-3xl md:text-4xl mb-6 tracking-tight text-center">
              About <span className="text-accent">Me</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              <p>
                I'm a software engineer with a strong foundation in financial operations and intensive technical training. I build scalable digital solutions designed to optimize complex workflows and streamline data-driven systems.
              </p>
              <p>
                By combining hands-on technical expertise with rigorous program coordination experience, I bring a unique dual perspective to technical roles: the ability to write clean, efficient code and the strategic mindset needed to align software architecture with business growth.
              </p>
              <p>
                Currently based in Kigali, Rwanda, I'm passionate about digital innovation and driving impactful software engineering initiatives that solve real-world problems.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              <a
                href="https://github.com/gsamanthalinda"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-card border border-border hover:border-accent/50 text-foreground hover:text-accent smooth-transition"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:gsamanthalinda@gmail.com"
                className="p-2.5 rounded-lg bg-card border border-border hover:border-accent/50 text-foreground hover:text-accent smooth-transition"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="experience"
        ref={(el) => { sectionRefs.current["experience"] = el; }}
        className="py-24 md:py-32 border-t border-border"
      >
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-sora font-bold text-3xl md:text-4xl mb-4 tracking-tight">
              Professional <span className="text-accent">Experience</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A blend of technical engineering, product management, and community leadership across finance, edtech, and youth empowerment.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Finance and Foreign Operations Intern",
                company: "Wake Up Forex Bureau",
                period: "Nov 2026 – Present",
                description:
                  "Managed retail and corporate foreign currency exchange operations, ensuring high numerical precision and daily balance reconciliation for cross-border trade transactions. Screened complex documentation to uphold central bank compliance, AML, and KYC regulations.",
                tech: ["Compliance", "AML/KYC", "Financial Reconciliation", "Cross-border Trade"],
                icon: Briefcase,
              },
              {
                title: "Community Engagement Intern",
                company: "Harambee Youth Employment Accelerator",
                period: "Feb 2025 – Jun 2025",
                description:
                  "Coordinated 5 career-readiness workshops for 200+ youth. Boosted volunteer participation by 30% through data-driven social media campaigns and maintained critical stakeholder communication channels.",
                tech: ["Digital Tools", "Social Media Analytics", "Workshop Facilitation", "Data Analysis"],
                icon: Briefcase,
              },
              {
                title: "Outreach Assistant (Volunteer)",
                company: "ASpire Rwanda",
                period: "Jan 2024 – Jun 2024",
                description:
                  "Organized 4 large-scale community outreach campaigns for youth tech and education programs. Structured scheduling workflows and coordinated onboarding training for new volunteers.",
                tech: ["Community Outreach", "Program Coordination", "Training", "Scheduling"],
                icon: Briefcase,
              },
            ].map((exp, idx) => (
              <div
                key={exp.title}
                className={`transition-all duration-700 ease-out hover-lift ${
                  visibleSections.has("experience")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="gradient-border rounded-2xl p-6 h-full">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-accent/10 text-accent shrink-0 mt-0.5">
                      <exp.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sora font-bold text-base mb-1 leading-snug">
                        {exp.title}
                      </h3>
                      <p className="text-accent font-medium text-sm mb-1">
                        {exp.company}
                      </p>
                      <p className="text-xs text-muted-foreground mb-3 font-mono tracking-wide">
                        {exp.period}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map((t) => (
                          <span key={t} className="text-xs text-foreground/70 bg-muted px-2 py-0.5 rounded border border-border">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="projects"
        ref={(el) => { sectionRefs.current["projects"] = el; }}
        className="py-24 md:py-32 border-t border-border"
      >
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-sora font-bold text-3xl md:text-4xl mb-4 tracking-tight">
              Selected <span className="text-accent">Projects</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A curated selection of projects demonstrating end-to-end engineering, product thinking, and technical depth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div
              className={`md:col-span-2 transition-all duration-700 ease-out ${
                visibleSections.has("projects")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `0ms` }}
            >
              <div className="gradient-border rounded-2xl p-8 hover-lift">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-accent/10 text-accent">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-sora font-bold text-xl">Probe</h3>
                        <p className="text-accent text-sm font-medium">IoT Systems & Full-Stack Engineer | AkiraChix</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Cross-functional initiative automating supply chain grading and digital lifecycle traceability for lithium-ion materials. Co-engineered a low-cost IoT hardware unit utilizing ESP32 microcontrollers to capture real-time voltage, current, and thermal metrics.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {["React", "Node.js", "ESP32", "MQTT", "IoT", "PWA"].map((tech) => (
                        <span key={tech} className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <a href="https://github.com/gsamanthalinda" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:gap-2.5 smooth-transition text-sm font-semibold">
                        <Github className="w-4 h-4" /> View Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`transition-all duration-700 ease-out ${
                visibleSections.has("projects")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `100ms` }}
            >
              <div className="gradient-border rounded-2xl p-8 hover-lift h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                    <LineChart className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sora font-bold text-xl">Youth Community Access Platform</h3>
                    <p className="text-secondary text-sm font-medium">Technical Product Manager</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
                  Strategic product lifecycle management for a localized resource distribution application. Executed comprehensive market analysis, architected mobile-first user flows, and directed sprint planning across a multi-person team.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Product Management", "UX Research", "Figma", "Git", "Agile"].map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
                <a href="https://github.com/gsamanthalinda" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-secondary hover:gap-2.5 smooth-transition text-sm font-semibold">
                  <Github className="w-4 h-4" /> View Code
                </a>
              </div>
            </div>

            <div
              className={`transition-all duration-700 ease-out ${
                visibleSections.has("projects")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `200ms` }}
            >
              <div className="gradient-border rounded-2xl p-8 hover-lift h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sora font-bold text-xl">POS API</h3>
                    <p className="text-accent text-sm font-medium">Backend Engineer</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
                  Complete Point of Sale REST API built with FastAPI, SQLAlchemy, and PostgreSQL. Full CRUD operations for 10+ entities with proper relationship handling and Pydantic validation.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "REST API"].map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
                <a href="https://github.com/gsamanthalinda/pos" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:gap-2.5 smooth-transition text-sm font-semibold">
                  <Github className="w-4 h-4" /> View Code
                </a>
              </div>
            </div>

            <div
              className={`md:col-span-2 transition-all duration-700 ease-out ${
                visibleSections.has("projects")
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `300ms` }}
            >
              <div className="gradient-border rounded-2xl p-8 hover-lift">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                        <LineChart className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-sora font-bold text-xl">Machine Learning Supervised Models</h3>
                        <p className="text-secondary text-sm font-medium">Data Scientist</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Implementation and comparison of supervised machine learning models including Gaussian Process Regression (GPR), Linear Discriminant Analysis (LDA), and Partial Least Squares Regression (PLSR) using Jupyter notebooks.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {["Python", "Machine Learning", "GPR", "LDA", "PLSR", "Jupyter"].map((tech) => (
                        <span key={tech} className="px-2.5 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a href="https://github.com/gsamanthalinda/MachineLearning-SupervisedModels" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-secondary hover:gap-2.5 smooth-transition text-sm font-semibold">
                      <Github className="w-4 h-4" /> View Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "IoT Dashboard",
                tech: ["Next.js", "TypeScript", "React", "IoT"],
                github: "https://github.com/gsamanthalinda/iot-dashboard",
                color: "secondary",
              },
              {
                title: "NanoTest",
                tech: ["Next.js", "TypeScript", "Testing", "Jest"],
                github: "https://github.com/gsamanthalinda/NanoTest",
                color: "accent",
              },
              {
                title: "Candle Shop",
                tech: ["Next.js", "React", "E-Commerce"],
                github: "https://github.com/gsamanthalinda/candle-shop",
                color: "secondary",
              },
            ].map((project, idx) => (
              <div
                key={project.title}
                className={`transition-all duration-700 ease-out ${
                  visibleSections.has("projects")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${400 + idx * 100}ms` }}
              >
                <div className="bg-card rounded-xl p-5 border border-border hover:border-border/80 smooth-transition h-full">
                  <h3 className="font-sora font-bold text-base mb-2">{project.title}</h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs text-foreground/70 bg-muted px-2 py-0.5 rounded border border-border">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 text-sm font-semibold ${project.color === "accent" ? "text-accent" : "text-secondary"}`}>
                    <Github className="w-3.5 h-3.5" /> View Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="skills"
        ref={(el) => { sectionRefs.current["skills"] = el; }}
        className="py-24 md:py-32 border-t border-border"
      >
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-sora font-bold text-3xl md:text-4xl mb-4 tracking-tight">
              Technical <span className="text-accent">Skills</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Software Development",
                icon: Terminal,
                skills: ["Python", "JavaScript", "TypeScript", "Flutter", "Dart", "Next.js", "React", "Tailwind CSS"],
              },
              {
                title: "Data & Machine Learning",
                icon: Database,
                skills: ["SQL", "PostgreSQL", "DBeaver", "Data Cleaning", "Model Training"],
              },
              {
                title: "Product & QA",
                icon: Zap,
                skills: ["Jira", "Agile/Scrum", "Sprint Planning", "Cypress", "Test Cases", "Postman", "Git/GitHub"],
              },
              {
                title: "UI/UX Design & Research",
                icon: Layers,
                skills: ["UX Research", "Miro", "Figma", "FigJam", "Adobe Illustrator"],
              },
            ].map((category, idx) => (
              <div
                key={category.title}
                className={`transition-all duration-700 ease-out hover-lift ${
                  visibleSections.has("skills")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="gradient-border rounded-xl p-6 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-accent/10 text-accent">
                      <category.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-sora font-bold text-base">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="education"
        ref={(el) => { sectionRefs.current["education"] = el; }}
        className="py-24 md:py-32 border-t border-border"
      >
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-sora font-bold text-3xl md:text-4xl mb-4 tracking-tight">
              <span className="text-accent">Education</span> & Certifications
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {[
              {
                title: "Bachelor of Science in Entrepreneurial Leadership",
                school: "African Leadership University",
                period: "Sept 2025 – Present",
                description:
                  "Developing scalable business models, financial frameworks, and pan-African operational strategies. Applying human-centered leadership principles to solve complex socio-economic challenges.",
              },
              {
                title: "Diploma in Information Technology",
                school: "AkiraChix",
                period: "Feb 2026 – Nov 2026",
                description:
                  "Immersive technical training covering software development, design thinking, and product building. Collaborating in cross-functional agile teams to design and build digital solutions for real-world local challenges.",
              },
            ].map((edu, idx) => (
              <div
                key={edu.title}
                className={`transition-all duration-700 ease-out hover-lift ${
                  visibleSections.has("education")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="gradient-border rounded-2xl p-8 h-full">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-accent/10 text-accent shrink-0 mt-0.5">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sora font-bold text-lg mb-1 leading-snug">{edu.title}</h3>
                      <p className="text-accent font-medium text-sm mb-1">{edu.school}</p>
                      <p className="text-xs text-muted-foreground mb-3 font-mono tracking-wide">{edu.period}</p>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: "Youth Engagement & Leadership",
                issuer: "Youth Uplift Initiative",
                year: "2024",
              },
              {
                title: "Community Service Participation",
                issuer: "ASpire Rwanda",
                year: "2024",
              },
            ].map((cert, idx) => (
              <div
                key={cert.title}
                className={`bg-card rounded-xl p-6 border border-border transition-all duration-700 ease-out hover-lift ${
                  visibleSections.has("education")
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${200 + idx * 100}ms` }}
              >
                <h3 className="font-semibold text-base mb-1">{cert.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {cert.issuer} • {cert.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        ref={(el) => { sectionRefs.current["contact"] = el; }}
        className="py-24 md:py-32 border-t border-border"
      >
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-sora font-bold text-3xl md:text-4xl mb-4 tracking-tight">
            Let's <span className="text-accent">Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              asChild
            >
              <a href="mailto:gsamanthalinda@gmail.com">
                <Mail className="mr-2 w-4 h-4" />
                Send me an email
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent/40 hover:border-accent hover:bg-accent/5"
              asChild
            >
              <a href="tel:+250790312625">
                <Phone className="mr-2 w-4 h-4" />
                Call me
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent/40 hover:border-accent hover:bg-accent/5"
              asChild
            >
              <a href="https://github.com/gsamanthalinda" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 w-4 h-4" />
                View GitHub
              </a>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/gsamanthalinda"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-card border border-border hover:border-accent/50 text-foreground hover:text-accent smooth-transition"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:gsamanthalinda@gmail.com"
              className="p-2.5 rounded-lg bg-card border border-border hover:border-accent/50 text-foreground hover:text-accent smooth-transition"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-12">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-foreground to-muted-foreground flex items-center justify-center text-background font-bold text-sm">
                LS
              </div>
              <span className="font-sora font-semibold text-lg text-accent">
                G.Samantha Linda
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#about" className="text-sm text-muted-foreground hover:text-accent smooth-transition">About</a>
              <a href="#projects" className="text-sm text-muted-foreground hover:text-accent smooth-transition">Projects</a>
              <a href="#experience" className="text-sm text-muted-foreground hover:text-accent smooth-transition">Experience</a>
              <a href="#skills" className="text-sm text-muted-foreground hover:text-accent smooth-transition">Skills</a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-accent smooth-transition">Contact</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} G.Samantha Linda. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
