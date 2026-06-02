import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence, type Variants } from "motion/react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  GraduationCap,
  Briefcase,
  Award,
  Cpu,
  Cog,
  Wrench,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import robotImg from "@/assets/project-robot.jpg";
import carImg from "@/assets/project-car.jpg";
import washerImg from "@/assets/project-washer.jpg";
import { BackgroundFX } from "@/components/BackgroundFX";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "John Vijulan Vinoth Kumar — Mechatronics & Robotics Engineer" },
      {
        name: "description",
        content:
          "Portfolio of John Vijulan Vinoth Kumar — Mechatronics & Robotics engineering student at SRM IST, building autonomous systems, embedded designs, and race-grade mechanical projects.",
      },
      { property: "og:title", content: "John Vijulan Vinoth Kumar — Portfolio" },
      {
        property: "og:description",
        content: "Mechatronics & Robotics engineer. Autonomous vehicles, embedded systems, racing.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: Portfolio,
});

type Project = {
  title: string;
  org: string;
  category: "Robotics" | "Embedded" | "Autonomous";
  tech: string[];
  period: string;
  description: string;
  image: string;
};

const PROJECTS: Project[] = [
  {
    title: "Autonomous Car for Indian Roads",
    org: "SRMIST · Minor Project",
    category: "Autonomous",
    tech: ["Python", "Computer Vision", "LIDAR"],
    period: "Feb 2026 — May 2026",
    description:
      "Designing an autonomous vehicle tuned for the chaos of Indian roads. Camera-based edge detection handles lane intent while LIDAR drives obstacle avoidance.",
    image: carImg,
  },
  {
    title: "Wastewater Recycling Washing Machine",
    org: "SRMIST · Embedded Systems",
    category: "Embedded",
    tech: ["MATLAB", "Behavioral Modeling"],
    period: "Jan 2026 — May 2026",
    description:
      "A fully behavioral MATLAB model that recycles water from the first wash cycle into the second, reducing total water consumption and routing greywater to washroom flush systems.",
    image: washerImg,
  },
  {
    title: "Obstacle Avoiding Robot",
    org: "SRMIST",
    category: "Robotics",
    tech: ["Python", "Sensors", "Embedded"],
    period: "Coursework",
    description:
      "A compact rover that senses, decides and reroutes in real time — built as a first-principles exploration of perception-to-actuation loops.",
    image: robotImg,
  },
];

const CATEGORIES = ["All", "Autonomous", "Robotics", "Embedded"] as const;

function Portfolio() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const visible = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <div className="min-h-screen">
      <BackgroundFX />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects filter={filter} setFilter={setFilter} visible={visible} />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  const links = [
    ["About", "#about"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
      <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="#main" className="font-display font-bold text-lg tracking-tight">
          JV<span className="text-primary">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="hover:text-foreground transition-colors">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/John_Vijulan_Vinoth_Kumar_Resume.pdf"
          download
          className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground text-sm font-medium px-4 py-2 hover:opacity-90 transition"
        >
          <Download className="size-4" aria-hidden /> Resume
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-32 md:pb-36 grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <motion.div variants={staggerParent} initial="hidden" animate="show">
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary mb-6"
          >
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            Mechatronics · Robotics · Class of 2027
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-7xl font-bold leading-[1.05]">
            <span className="text-gradient">John Vijulan</span>
            <br />
            Vinoth Kumar
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            I build the bridge between mechanical systems and intelligent code — from
            autonomous vehicles on Indian roads to race-winning go-karts.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground font-medium px-6 py-3 hover:glow transition"
            >
              View projects <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 hover:bg-secondary transition"
            >
              Get in touch
            </a>
          </motion.div>
          <motion.dl variants={fadeUp} className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              ["8.02", "CGPA / 10"],
              ["AIR-4", "GKDC 2025"],
              ["2027", "B.Tech"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="font-display text-3xl font-bold text-foreground">{k}</dt>
                <dd className="text-xs text-muted-foreground mt-1">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        >
          <div className="absolute -inset-6 bg-primary/20 blur-3xl rounded-full" aria-hidden />
          <img
            src={heroImg}
            alt="Mechatronic figure with glowing circuitry — visual metaphor for human-machine engineering"
            width={1600}
            height={1024}
            className="relative rounded-2xl border border-border shadow-[var(--shadow-card)]"
          />
        </motion.div>
      </div>
    </section>
  );
}


function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      className="py-24 border-t border-border/50"
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.2em] text-primary mb-3">
          {eyebrow}
        </motion.p>
        <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-5xl font-bold mb-12 max-w-3xl">
          {title}
        </motion.h2>
        <motion.div variants={fadeUp}>{children}</motion.div>
      </div>
    </motion.section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineer at the intersection of metal and machine learning.">
      <div className="grid md:grid-cols-[2fr_1fr] gap-10">
        <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
          <p>
            I'm a third-year B.Tech student at <span className="text-foreground">SRM Institute of
            Science & Technology</span>, Kattankulathur, specialising in Mechatronics Engineering
            with a focus on Robotics. I like problems that span disciplines — where mechanical
            design, embedded firmware and perception code all have to agree.
          </p>
          <p>
            Off the page, I race. As part of Autocreed Racing I helped build a go-kart that
            placed <span className="text-foreground">All India Rank 4</span> at GKDC 2025. The
            same instincts — iterate fast, measure honestly, ship under pressure — drive my
            engineering projects.
          </p>
        </div>
        <div className="rounded-2xl bg-card border border-border p-6 space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <GraduationCap className="size-5 text-primary" aria-hidden />
            <div>
              <p className="font-medium">SRM IST — Kattankulathur</p>
              <p className="text-muted-foreground text-xs">B.Tech Mechatronics · CGPA 8.02 · 2027</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="size-5 text-primary" aria-hidden />
            <div>
              <p className="font-medium">Erode, Tamil Nadu</p>
              <p className="text-muted-foreground text-xs">Thiruvachi, Perundurai</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Award className="size-5 text-primary" aria-hidden />
            <div>
              <p className="font-medium">AIR-4 · GKDC 2025</p>
              <p className="text-muted-foreground text-xs">Go-Kart Design Challenge</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Projects({
  filter,
  setFilter,
  visible,
}: {
  filter: (typeof CATEGORIES)[number];
  setFilter: (c: (typeof CATEGORIES)[number]) => void;
  visible: Project[];
}) {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects spanning autonomy, embedded and robotics.">
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter projects by category">
        {CATEGORIES.map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(c)}
              className={`relative px-4 py-2 rounded-full text-sm border transition ${
                active
                  ? "text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{c}</span>
            </button>
          );
        })}
      </div>
      <motion.ul layout className="grid md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.title}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, ease: EASE }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/60 hover:shadow-[var(--shadow-card)] transition-[border-color,box-shadow]"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-4 text-xs text-muted-foreground mb-2">
                  <span className="uppercase tracking-wider text-primary">{p.category}</span>
                  <span>{p.period}</span>
                </div>
                <h3 className="font-display text-xl font-semibold mb-1">{p.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">{p.org}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground transition-transform duration-300 group-hover:-translate-y-0.5"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}

function Experience() {
  const items = [
    {
      icon: Briefcase,
      title: "Mechanical Engineer — Part Time",
      org: "Autocreed Racing",
      period: "Jun 2024 — Present",
      body: "Designing and building competition go-karts. Contributed to the team that secured All India Rank 4 at GKDC 2025.",
    },
    {
      icon: Award,
      title: "Committee Head — Service",
      org: "Directorate of Student Affairs, SRMIST",
      period: "Jan 2024 — May 2027",
      body: "Leading service initiatives across campus and coordinating volunteering programmes.",
    },
    {
      icon: Award,
      title: "Volunteer — Community Development",
      org: "Erodu Siragukal",
      period: "May 2025 — Jun 2025",
      body: "On-ground volunteering for community development programmes in Erode.",
    },
  ];
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've been building, racing and serving.">
      <ol className="relative border-l border-border ml-3 space-y-10">
        {items.map(({ icon: Icon, ...it }) => (
          <li key={it.title} className="pl-8 relative">
            <span className="absolute -left-[17px] top-1 size-8 rounded-full bg-card border border-border flex items-center justify-center">
              <Icon className="size-4 text-primary" aria-hidden />
            </span>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{it.period}</p>
            <h3 className="font-display text-xl font-semibold mt-1">{it.title}</h3>
            <p className="text-sm text-primary mb-2">{it.org}</p>
            <p className="text-muted-foreground text-sm max-w-2xl leading-relaxed">{it.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Skills() {
  const groups = [
    {
      icon: Cog,
      title: "Design & Simulation",
      items: ["SolidWorks", "MATLAB", "Behavioral Modeling"],
    },
    {
      icon: Cpu,
      title: "Programming",
      items: ["Python", "Embedded C (learning)", "Computer Vision basics"],
    },
    {
      icon: Wrench,
      title: "Hardware & Domain",
      items: ["Go-Kart fabrication", "LIDAR / Sensors", "Mechatronic systems"],
    },
  ];
  return (
    <Section id="skills" eyebrow="Toolbox" title="Skills I lean on across mechanical, electrical and software work.">
      <div className="grid md:grid-cols-3 gap-6">
        {groups.map(({ icon: Icon, title, items }) => (
          <div key={title} className="rounded-2xl bg-card border border-border p-6">
            <Icon className="size-6 text-primary mb-4" aria-hidden />
            <h3 className="font-display text-lg font-semibold mb-3">{title}</h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              {items.map((i) => (
                <li key={i}>· {i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-2xl bg-card border border-border p-6">
        <h3 className="font-display text-lg font-semibold mb-4">Certifications & workshops</h3>
        <ul className="grid sm:grid-cols-2 gap-4 text-sm">
          <li>
            <p className="font-medium">Autocreed Racing — GKDC 2025</p>
            <p className="text-muted-foreground text-xs">Built go-karts, placed AIR-4 nationally.</p>
          </li>
          <li>
            <p className="font-medium">MIT Robotics Association</p>
            <p className="text-muted-foreground text-xs">Member · MIT Campus · 2024</p>
          </li>
          <li>
            <p className="font-medium">SOLIDWORKS Workshop</p>
            <p className="text-muted-foreground text-xs">SRM Team ROBOCON · 3-day intensive · 2024</p>
          </li>
          <li>
            <p className="font-medium">Languages</p>
            <p className="text-muted-foreground text-xs">English (working) · Tamil (native)</p>
          </li>
        </ul>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 border-t border-border/50">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Contact</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
          Let's build something that <span className="text-gradient">moves</span>.
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
          Open to internships, collaborations on robotics and autonomous projects, and racing
          opportunities. Reach out and let's talk.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="mailto:jv9556@srmist.edu.in"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground font-medium px-6 py-3 hover:glow transition"
          >
            <Mail className="size-4" aria-hidden /> jv9556@srmist.edu.in
          </a>
          <a
            href="tel:+918807880264"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 hover:bg-secondary transition"
          >
            <Phone className="size-4" aria-hidden /> +91 88078 80264
          </a>
        </div>
        <div className="mt-8 flex justify-center gap-4 text-muted-foreground">
          <a href="#" aria-label="LinkedIn" className="hover:text-primary transition">
            <Linkedin className="size-5" />
          </a>
          <a href="#" aria-label="GitHub" className="hover:text-primary transition">
            <Github className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
      © {new Date().getFullYear()} John Vijulan Vinoth Kumar · Built with care.
    </footer>
  );
}
