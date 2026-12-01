<script lang="ts">
  import gsap from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import { onMount } from "svelte";
  import { ArrowUpRight, ShieldAlert, Terminal, HeartPulse, Smartphone, Globe } from "lucide-svelte";

  import chababouna from "../img/chababouna.png";
  import spiral from "../img/spiral.png";
  import encu_quiz from "../img/Encu_quiz.png";
  import tilawah from "../img/tilawah.png";
  import tilawah_mobile from "../img/tilawah_mobile.jpg";
  import aklee from "../img/aklee.jpg";
  import campus from "../img/campus.png";
  import DMC from "../img/DMC.png";

  type ProjectCategory = "All" | "Cybersecurity & AI" | "Web Platforms" | "Mobile Apps" | "Systems & CLI";

  interface ProjectItem {
    id: string;
    name: string;
    category: Exclude<ProjectCategory, "All">;
    tagline: string;
    summary: string;
    highlights: string[];
    stack: string[];
    image?: string;
    visualType?: "ai-security" | "bash-cli" | "blood-donation";
    link?: string;
    accent: string;
  }

  const projects: ProjectItem[] = [
    {
      id: "campusms",
      name: "CampusMS",
      category: "Web Platforms",
      tagline: "Comprehensive School Management System",
      summary:
        "Web-based platform designed to digitise and streamline educational and administrative operations with role-based access control and bilingual Arabic/English support.",
      highlights: [
        "Student & teacher management, academic records, timetable scheduling & attendance tracking",
        "Reporting & analytics, digital document management, and RBAC for staff",
        "Responsive multilingual interface supporting Arabic and English",
      ],
      stack: ["Laravel", "Tailwind CSS", "MySQL", "RBAC", "i18n"],
      image: campus,
      link: "https://campus.sevalla.app/",
      accent: "from-indigo-500/25 to-cyan-500/20",
    },
    {
      id: "risks-of-ai",
      name: "Risks of AI Applications",
      category: "Cybersecurity & AI",
      tagline: "Technical, Cybersecurity & Regulatory AI Risk Research",
      summary:
        "In-depth investigation of AI misuse, malfunction, and systemic risks alongside mitigation frameworks and European regulatory compliance.",
      highlights: [
        "Examined AI-driven cyber threats, prompt injection & vulnerable AI-generated software",
        "Analysed deepfakes, misinformation, and societal threat vectors",
        "Evaluated secure-by-design principles, risk mitigation strategies & the EU AI Act",
      ],
      stack: ["AI Security", "Prompt Injection", "EU AI Act", "Secure-by-Design"],
      visualType: "ai-security",
      accent: "from-rose-500/25 to-indigo-500/20",
    },
    {
      id: "aklee",
      name: "Aklee",
      category: "Mobile Apps",
      tagline: "AI Food Classification & NutriScore Mobile App",
      summary:
        "AI-powered mobile application that classifies food products and predicts NutriScore in real time to help users make healthier dietary choices.",
      highlights: [
        "Built and trained machine learning classification models using Python",
        "Integrated the trained model into a mobile application for real-time predictions",
        "Designed for instant nutritional clarity while shopping",
      ],
      stack: ["Python", "Machine Learning", "React Native", "NutriScore"],
      image: aklee,
      accent: "from-emerald-500/25 to-lime-500/20",
    },
    {
      id: "shell-dbms",
      name: "Shell Database Management System",
      category: "Systems & CLI",
      tagline: "Interactive Bash CLI Database Engine on CSV",
      summary:
        "Command-line database management system engineered in Bash scripting with AWK/SED processing, regex validation, and timestamped audit logging.",
      highlights: [
        "Full CRUD operations on a CSV-based database with interactive CLI & timeout protection",
        "Record search and in-place editing powered by AWK and SED",
        "Regex input validation (names, emails, phone numbers) + timestamped activity logs",
      ],
      stack: ["Bash", "Linux", "AWK", "SED", "Regex", "CSV"],
      visualType: "bash-cli",
      accent: "from-amber-500/25 to-emerald-500/20",
    },
    {
      id: "blood-donation",
      name: "Blood Donation Management System",
      category: "Web Platforms",
      tagline: "Full-Stack Donor & Request Coordination Platform",
      summary:
        "Full-stack web application managing blood donation requests, donor records, and direct communication between donors and healthcare organizations.",
      highlights: [
        "Backend services and relational database management for donor records",
        "Streamlined interfaces connecting blood donors with medical organizations",
        "Built to improve emergency coordination and service accessibility",
      ],
      stack: ["Full-Stack", "PHP / Laravel", "SQL", "REST API"],
      visualType: "blood-donation",
      accent: "from-red-500/25 to-rose-500/20",
    },
    {
      id: "spiral-stack",
      name: "Create Spiral Stack",
      category: "Web Platforms",
      tagline: "Production-Ready Full-Stack Starter CLI & Kit",
      summary:
        "Eliminates repetitive setup work by combining Laravel with modern frontend frameworks so developers can ship features in minutes.",
      highlights: [
        "Unified scaffolding for Laravel + modern frontend stacks",
        "Reduced project initialization time from hours to minutes",
      ],
      stack: ["Laravel", "Svelte", "TypeScript", "Tailwind CSS"],
      image: spiral,
      link: "https://create-spiral-app.vercel.app",
      accent: "from-purple-500/25 to-blue-500/20",
    },
    {
      id: "digital-med-care",
      name: "Digital Med Care",
      category: "Web Platforms",
      tagline: "Healthcare Access & Rare Medication Finder",
      summary:
        "Digital healthcare platform for booking appointments, accessing medical records, communicating with providers, and locating rare medications online.",
      highlights: [
        "Appointment scheduling and patient–provider communication",
        "Search and online ordering workflow for rare medications",
      ],
      stack: ["React", "FastAPI", "PostgreSQL", "Tailwind CSS"],
      image: DMC,
      accent: "from-cyan-500/25 to-blue-500/20",
    },
    {
      id: "encu-quiz",
      name: "ENCU Club Quiz",
      category: "Web Platforms",
      tagline: "Gamified Entrepreneurship Learning Platform",
      summary:
        "Interactive quiz platform built for university students to turn entrepreneurship theory into an engaging competitive experience.",
      highlights: [
        "Real-time interactive quiz experience for student cohorts",
        "Increased participation in university entrepreneurship programs",
      ],
      stack: ["Svelte", "TypeScript", "Tailwind CSS"],
      image: encu_quiz,
      link: "https://encu-quiz.vercel.app/",
      accent: "from-violet-500/25 to-amber-500/20",
    },
    {
      id: "chababouna",
      name: "Chababouna",
      category: "Web Platforms",
      tagline: "Youth Association Digital Platform",
      summary:
        "Modern web platform built for the Chababouna association to showcase its mission, activities, and streamline youth event registrations.",
      highlights: [
        "Event registration and community outreach hub",
        "Established professional digital presence for youth programs",
      ],
      stack: ["Web Design", "JavaScript", "Tailwind CSS"],
      image: chababouna,
      accent: "from-emerald-500/25 to-teal-500/20",
    },
    {
      id: "tilawah-web",
      name: "Tilawah Web",
      category: "Web Platforms",
      tagline: "Quran Recitation & Prayer Schedule Platform",
      summary:
        "Accessible web companion for Quran recitation and daily prayer schedules, crafted with a calm, distraction-free interface.",
      highlights: [
        "Clean audio recitation and prayer time tracking",
        "Designed for daily spiritual consistency across devices",
      ],
      stack: ["React", "TypeScript", "Tailwind CSS"],
      image: tilawah,
      link: "https://tilawah-kappa.vercel.app/",
      accent: "from-amber-500/25 to-red-500/20",
    },
    {
      id: "tilawah-mobile",
      name: "Tilawah Mobile",
      category: "Mobile Apps",
      tagline: "Quran & Prayer Companion on the Go",
      summary:
        "Mobile companion bringing seamless Quran recitation and accurate prayer time reminders directly to users' pockets.",
      highlights: [
        "Native mobile UX optimized for offline and on-the-go access",
        "Clean typography and intuitive navigation",
      ],
      stack: ["React Native", "Mobile UI", "Audio API"],
      image: tilawah_mobile,
      accent: "from-orange-500/25 to-yellow-500/20",
    },
  ];

  const categories: ProjectCategory[] = [
    "All",
    "Cybersecurity & AI",
    "Web Platforms",
    "Mobile Apps",
    "Systems & CLI",
  ];

  let selectedCategory: ProjectCategory = "All";

  $: filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".works-reveal", {
      scrollTrigger: {
        trigger: "#works",
        start: "top 78%",
        once: true,
      },
      y: 26,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: "power3.out",
    });
  });
</script>

<section id="works" class="relative py-28 px-5 sm:px-8 lg:px-16 bg-[#050508] overflow-hidden border-t border-white/[0.06]">
  <div class="absolute top-20 right-[-8%] w-[480px] h-[480px] rounded-full bg-indigo-600/10 blur-[150px] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto relative z-10">
    <!-- Header + Filter -->
    <div class="works-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
      <div>
        <p class="section-eyebrow text-indigo-400 mb-3">04 / Selected Work</p>
        <h2 class="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Projects That <span class="text-white/45">Solve &amp; Secure</span>
        </h2>
      </div>

      <div class="flex flex-wrap gap-2">
        {#each categories as cat}
          <button
            type="button"
            on:click={() => (selectedCategory = cat)}
            class={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 border ${
              selectedCategory === cat
                ? "bg-white text-[#050508] border-white font-semibold"
                : "bg-white/[0.03] text-white/60 border-white/10 hover:text-white hover:border-white/25"
            }`}
          >
            {cat}
          </button>
        {/each}
      </div>
    </div>

    <!-- Projects Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each filteredProjects as project, idx (project.id)}
        <article
          class={`surface-card rounded-3xl overflow-hidden flex flex-col justify-between group transition-all duration-500 hover:border-white/20 hover:-translate-y-1 ${
            idx === 0 && selectedCategory === "All" ? "md:col-span-2 lg:col-span-2" : ""
          }`}
        >
          <!-- Visual Header -->
          <div class="relative h-56 sm:h-64 overflow-hidden bg-[#0a0b12] border-b border-white/[0.07]">
            {#if project.image}
              <img
                src={project.image}
                alt={project.name}
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/25 to-transparent"></div>
            {:else if project.visualType === "bash-cli"}
              <!-- Bespoke Bash Terminal Visual -->
              <div class="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-[#090d16] to-[#05070c] font-mono text-xs">
                <div class="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div class="flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                  </div>
                  <span class="text-[10px] text-white/40">bash — csv_dbms.sh</span>
                </div>
                <div class="space-y-1.5 text-[11px] leading-relaxed my-auto">
                  <p class="text-emerald-400">$ ./dbms.sh --init records.csv</p>
                  <p class="text-white/60">[AUTH] Regex validator active (name, email, phone)</p>
                  <p class="text-sky-300">[AWK/SED] Indexed 1,024 rows · timeout=30s</p>
                  <p class="text-white/50">[LOG] 2025-01-12T14:22:09Z CRUD::UPDATE ok</p>
                </div>
                <div class="flex items-center gap-2 text-[10px] text-emerald-300/80">
                  <Terminal class="w-3.5 h-3.5" />
                  <span>Interactive CLI · Zero External Dependencies</span>
                </div>
              </div>
            {:else if project.visualType === "ai-security"}
              <!-- Bespoke AI Risk Visual -->
              <div class="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#120914] via-[#0a0b16] to-[#050508]">
                <div class="flex items-center justify-between">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 font-mono text-[10px] text-rose-300">
                    <ShieldAlert class="w-3.5 h-3.5" />
                    AI Threat &amp; Governance
                  </span>
                  <span class="font-mono text-[10px] text-white/40">EU AI ACT</span>
                </div>
                <div class="grid grid-cols-2 gap-2.5 my-auto">
                  {#each ["Prompt Injection", "Code Vulnerabilities", "Deepfakes & Misinfo", "Secure-by-Design"] as vector}
                    <div class="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-white/75">
                      {vector}
                    </div>
                  {/each}
                </div>
              </div>
            {:else if project.visualType === "blood-donation"}
              <!-- Bespoke Healthcare Coordination Visual -->
              <div class="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#16090d] via-[#0b0b12] to-[#050508]">
                <div class="flex items-center justify-between">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/15 border border-red-400/30 font-mono text-[10px] text-red-300">
                    <HeartPulse class="w-3.5 h-3.5" />
                    Donor Network
                  </span>
                  <span class="font-mono text-[10px] text-white/40">FULL-STACK</span>
                </div>
                <div class="flex items-center gap-3 my-auto">
                  {#each ["O+", "A-", "B+", "AB+"] as bloodType}
                    <div class="flex-1 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-center font-heading font-bold text-white/85">
                      {bloodType}
                    </div>
                  {/each}
                </div>
                <p class="font-mono text-[10px] text-white/45">Real-time Donor &amp; Organization Matching</p>
              </div>
            {/if}

            <!-- Category Badge -->
            <div class="absolute top-4 left-4">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050508]/75 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white/85">
                {#if project.category === "Mobile Apps"}
                  <Smartphone class="w-3 h-3 text-emerald-400" />
                {:else if project.category === "Systems & CLI"}
                  <Terminal class="w-3 h-3 text-amber-400" />
                {:else if project.category === "Cybersecurity & AI"}
                  <ShieldAlert class="w-3 h-3 text-rose-400" />
                {:else}
                  <Globe class="w-3 h-3 text-indigo-400" />
                {/if}
                {project.category}
              </span>
            </div>
          </div>

          <!-- Card Body -->
          <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
            <div>
              <div class="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h3 class="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {project.name}
                  </h3>
                  <p class="text-xs font-mono text-indigo-300/85 mt-0.5">{project.tagline}</p>
                </div>

                {#if project.link}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name}`}
                    class="p-2.5 rounded-full bg-white/[0.05] border border-white/10 text-white/80 hover:bg-white hover:text-[#050508] transition-all shrink-0"
                  >
                    <ArrowUpRight class="w-4 h-4" />
                  </a>
                {/if}
              </div>

              <p class="text-sm text-white/65 leading-relaxed font-light mt-3 mb-4">
                {project.summary}
              </p>

              <ul class="space-y-1.5">
                {#each project.highlights as bullet}
                  <li class="flex items-start gap-2 text-xs text-white/55 leading-relaxed">
                    <span class="mt-1.5 w-1 h-1 rounded-full bg-indigo-400 shrink-0"></span>
                    <span>{bullet}</span>
                  </li>
                {/each}
              </ul>
            </div>

            <!-- Tech Stack -->
            <div class="pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5">
              {#each project.stack as tech}
                <span class="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.07] font-mono text-[10px] text-white/65">
                  {tech}
                </span>
              {/each}
            </div>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>
