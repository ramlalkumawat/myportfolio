import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  X
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import {
  education,
  experience,
  navLinks,
  profile,
  projects,
  quickPoints,
  skills
} from "./content";
import { fadeInUp, useTypewriter } from "./hooks";
import ThemeToggle from "./components/ThemeToggle";
import SectionTitle from "./components/SectionTitle";
import AppSkeleton from "./components/AppSkeleton";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const typed = useTypewriter(profile.heroTyped);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const githubTheme = useMemo(() => (theme === "dark" ? "tokyonight" : "default"), [theme]);
  if (loading) return <AppSkeleton />;

  return (
    <div className="relative overflow-x-clip bg-hero-radial">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background:linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] [background-size:34px_34px] dark:opacity-20" />
      <header className="fixed inset-x-0 top-4 z-50">
        <nav className="mx-auto flex w-[min(1120px,92%)] items-center justify-between rounded-2xl px-4 py-3 glass-card">
          <a
            href="#home"
            className="flex items-center gap-2 text-sm font-bold tracking-wide text-slate-800 dark:text-slate-100"
          >
            <Code2 size={18} className="text-blue-500" />
            <span>{profile.brand}</span>
          </a>
          <div className="hidden items-center gap-5 md:flex">
            {navLinks.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <button
              type="button"
              aria-label="Toggle mobile menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/70 bg-white/70 text-slate-700 transition hover:text-slate-900 md:hidden dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-white"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="mx-auto mt-2 w-[min(1120px,92%)] rounded-2xl p-4 glass-card md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white/70 dark:text-slate-200 dark:hover:bg-slate-800/70"
                  >
                    {id[0].toUpperCase() + id.slice(1)}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <main id="home" className="pt-24 sm:pt-28">
        <section className="section-wrap min-h-[calc(100vh-5.5rem)]">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="show"
              className="space-y-6 text-center lg:text-left"
            >
              <span className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300">
                {profile.role}
              </span>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-100">
                Building scalable products with{" "}
                <span className="text-gradient">performance, security, and clean UX.</span>
              </h1>
              <p className="text-base text-slate-600 sm:text-lg dark:text-slate-300">
                {typed}
                <span className="typing-cursor">|</span>
              </p>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0 dark:text-slate-300">
                Full Stack Developer with 3+ years of experience delivering modern MERN applications,
                responsive interfaces, secure APIs, and production-ready deployments.
              </p>
              <div className="grid w-full gap-3 sm:flex sm:flex-wrap sm:items-center lg:justify-start">
                <a
                  href="#projects"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-700 sm:w-auto dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  View Project
                  <ArrowDownRight size={16} />
                </a>
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-slate-400 sm:w-auto dark:border-white/20 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-white/35"
                >
                  Download Resume
                  <ArrowDownRight size={16} />
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/70 px-4 py-3 text-xs font-semibold uppercase text-slate-700 transition hover:border-blue-400 hover:text-blue-600 sm:w-auto dark:border-white/20 dark:bg-slate-900/70 dark:text-slate-100"
                >
                  <Github size={14} />
                  GitHub
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/70 px-4 py-3 text-xs font-semibold uppercase text-slate-700 transition hover:border-blue-400 hover:text-blue-600 sm:w-auto dark:border-white/20 dark:bg-slate-900/70 dark:text-slate-100"
                >
                  <Mail size={14} />
                  Email
                </a>
              </div>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.1 }}
              className="glass-card relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl p-5 sm:p-6 lg:max-w-none"
            >
              <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-sky-400/30 blur-3xl" />
              <div className="absolute -bottom-20 -right-10 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />
              <div className="relative rounded-2xl bg-gradient-to-b from-white/75 to-white/35 p-5 dark:from-slate-900/70 dark:to-slate-950/50">
                <img
                  src={profile.photoUrl}
                  alt={`${profile.name} profile illustration`}
                  className="mx-auto mb-5 aspect-square w-full max-w-xs rounded-2xl object-cover soft-ring"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/80 p-3 text-center soft-ring dark:bg-slate-900/80">
                    <p className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                      {profile.yearsExperience}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Years</p>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-3 text-center soft-ring dark:bg-slate-900/80">
                    <p className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                      {profile.coreStack}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Core Stack</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        <section id="about" className="section-wrap pt-2 sm:pt-6">
          <SectionTitle
            kicker="About"
            title="Full stack developer focused on scalable MERN products"
            subtitle="Hands-on experience delivering frontend, backend APIs, authentication, and deployment-ready applications."
          />
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="glass-card rounded-3xl p-5 sm:p-8"
          >
            <div className="grid gap-6 md:grid-cols-2 md:gap-10">
              <div>
                <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  Clean architecture. Reliable APIs. Fast UI.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  I build end-to-end web applications using React.js, Node.js, Express.js, and MongoDB with
                  practical focus on maintainability, security, and user experience.
                </p>
              </div>
              <div className="grid gap-3">
                {quickPoints.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200/80 bg-white/75 px-4 py-3 text-sm text-slate-700 soft-ring dark:border-white/10 dark:bg-slate-900/65 dark:text-slate-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
        <section id="skills" className="section-wrap">
          <SectionTitle
            kicker="Skills"
            title="MERN stack, API development, deployment, and tooling"
            subtitle="Core technologies from your resume across frontend, backend, database, DevOps, and testing."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(([name, group, Icon, accent], i) => (
              <motion.article
                key={name}
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: i * 0.03 }}
                className="glass-card card-hover h-full rounded-2xl p-4"
              >
                <div className="mb-4 inline-flex rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                  <Icon size={20} className={accent} />
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">{name}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{group}</p>
              </motion.article>
            ))}
          </div>
        </section>
        <section id="projects" className="section-wrap">
          <SectionTitle
            kicker="Project"
            title="Featured work from your resume"
            subtitle="Production-focused implementation with role-based experiences and secure backend workflows."
          />
          <div className="grid gap-6 lg:grid-cols-1">
            {projects.map((project, i) => (
              <motion.article
                key={project.title}
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card card-hover flex h-full flex-col overflow-hidden rounded-3xl"
              >
                <div className={`h-36 bg-gradient-to-br ${project.gradient} p-5`}>
                  <p className="inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                    Featured Case Study
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-blue-600 dark:text-blue-300">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-white/15 dark:bg-slate-900/75 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 sm:w-auto dark:border-white/20 dark:bg-slate-900/65 dark:text-slate-100"
                    >
                      <Github size={14} />
                      GitHub
                    </a>
                    {project.liveLinks.map(([label, url]) => (
                      <a
                        key={label}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 sm:w-auto dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                      >
                        {label}
                        <ArrowDownRight size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
        <section id="experience" className="section-wrap">
          <SectionTitle
            kicker="Experience"
            title="Work timeline"
            subtitle="Professional full stack development experience from March 2022 to December 2025."
          />
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0 xl:left-1/2 xl:-translate-x-1/2" />
            <div className="space-y-6">
              {experience.map(([role, company, period, summary], i) => (
                <motion.div
                  key={role}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card relative rounded-2xl p-5 xl:w-[calc(50%-1.25rem)] xl:[&:nth-child(odd)]:mr-auto xl:[&:nth-child(even)]:ml-auto"
                >
                  <span className="absolute left-3 top-8 h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_0_5px_rgba(59,130,246,0.18)] xl:left-auto xl:right-[-1.8rem] xl:[&:nth-child(even)]:left-[-1.8rem] xl:[&:nth-child(even)]:right-auto" />
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600 dark:text-blue-300">
                    {period}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">{role}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{company}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{summary}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        <section id="education" className="section-wrap">
          <SectionTitle
            kicker="Education"
            title="Academic background"
            subtitle="Core engineering education supporting full stack product development."
          />
          <motion.article
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="glass-card rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {education.degree}
            </h3>
            <p className="mt-2 text-sm font-medium text-blue-600 dark:text-blue-300">{education.stream}</p>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{education.college}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 dark:border-white/15 dark:bg-slate-900/75 dark:text-slate-200">
                Graduated: {education.graduated}
              </span>
              <span className="rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 dark:border-white/15 dark:bg-slate-900/75 dark:text-slate-200">
                CGPA: {education.cgpa}
              </span>
            </div>
          </motion.article>
        </section>
        <section id="github" className="section-wrap">
          <SectionTitle
            kicker="GitHub"
            title="Open source and coding activity"
            subtitle="Snapshot of contribution activity and language distribution from your profile."
          />
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 md:grid-cols-2"
          >
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="glass-card card-hover rounded-2xl p-3 sm:p-4">
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${profile.githubUsername}&show_icons=true&theme=${githubTheme}&hide_border=true&rank_icon=github`}
                alt="GitHub stats"
                className="w-full rounded-xl"
                loading="lazy"
              />
            </a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="glass-card card-hover rounded-2xl p-3 sm:p-4">
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${profile.githubUsername}&layout=compact&theme=${githubTheme}&hide_border=true`}
                alt="Top languages"
                className="w-full rounded-xl"
                loading="lazy"
              />
            </a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="glass-card card-hover rounded-2xl p-3 sm:p-4 md:col-span-2">
              <img
                src={`https://streak-stats.demolab.com?user=${profile.githubUsername}&theme=${theme === "dark" ? "tokyonight-duo" : "default"}&hide_border=true`}
                alt="GitHub streak stats"
                className="w-full rounded-xl"
                loading="lazy"
              />
            </a>
          </motion.div>
        </section>
        <section id="contact" className="section-wrap pt-6 sm:pt-10">
          <SectionTitle
            kicker="Contact"
            title="Let's build something exceptional"
            subtitle="Available for full-time roles and contract projects in full stack web development."
          />
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]"
          >
            <div className="glass-card rounded-3xl p-5 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                Start a conversation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Share your role requirements or project goals. I can help with frontend development,
                backend APIs, authentication systems, and deployment workflows.
              </p>
              <div className="mt-6 grid gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-w-0 items-center gap-3 break-all rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
                >
                  <Mail size={16} />
                  {profile.email}
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="inline-flex min-w-0 items-center gap-3 break-all rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
                >
                  <Phone size={16} />
                  {profile.phone}
                </a>
                <p className="rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-medium text-slate-700 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200">
                  {profile.location}
                </p>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-w-0 items-center gap-3 break-all rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
                >
                  <Linkedin size={16} />
                  LinkedIn Profile
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-w-0 items-center gap-3 break-all rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
                >
                  <SiGithub />
                  github.com/{profile.githubUsername}
                </a>
              </div>
            </div>
            <form className="glass-card rounded-3xl p-5 sm:p-8" aria-label="Contact form">
              <div className="grid gap-4">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:border-white/15 dark:bg-slate-900/70 dark:focus:border-blue-300 dark:focus:ring-blue-500/25"
                />
                <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  className="rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:border-white/15 dark:bg-slate-900/70 dark:focus:border-blue-300 dark:focus:ring-blue-500/25"
                />
                <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Tell me about your project..."
                  className="resize-none rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:border-white/15 dark:bg-slate-900/70 dark:focus:border-blue-300 dark:focus:ring-blue-500/25"
                />
                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-700 sm:w-auto dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  Send Message
                  <ArrowDownRight size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        </section>
      </main>
      <footer className="border-t border-slate-200/70 py-6 text-center text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
        © {new Date().getFullYear()} {profile.name}. Full Stack Developer Portfolio.
      </footer>
    </div>
  );
}
