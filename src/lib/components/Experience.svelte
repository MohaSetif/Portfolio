<script lang="ts">
  import { onMount } from "svelte";
  import gsap from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import { Briefcase, GraduationCap, ArrowUpRight, MapPin, Calendar, Server } from "lucide-svelte";

  interface Education {
    degree: string;
    institution: string;
    period: string;
    location: string;
    website: string;
    current?: boolean;
    focus: string;
  }

  const educationList: Education[] = [
    {
      degree: "Master's Degree in ICT for Internet and Multimedia",
      institution: "University of Padua",
      period: "01/10/2026 – Current",
      location: "Padua, Italy",
      website: "https://www.unipd.it/",
      current: true,
      focus: "Internet Technologies, Multimedia Systems & Networked Applications",
    },
    {
      degree: "Master's Degree in International Cybersecurity Studies",
      institution: "Ludovika University of Public Service",
      period: "08/09/2025 – 10/07/2026",
      location: "Budapest, Hungary",
      website: "https://en.uni-nke.hu/",
      focus: "Cyber Governance, AI Security Risks, Strategic Autonomy & Threat Defense",
    },
    {
      degree: "Master's Degree in Cybersecurity",
      institution: "Ferhat Abbas University",
      period: "24/09/2023 – 13/07/2025",
      location: "Sétif, Algeria",
      website: "https://fsciences.univ-setif.dz/",
      focus: "System Security, Cryptography, Network Defense & Secure Infrastructure",
    },
    {
      degree: "Bachelor's Sciences Degree in Computer Science",
      institution: "Ferhat Abbas University",
      period: "01/11/2020 – 20/07/2023",
      location: "Sétif, Algeria",
      website: "https://fsciences.univ-setif.dz/",
      focus: "Algorithms, Software Engineering, Databases & Operating Systems",
    },
  ];

  const internshipHighlights = [
    "Documented and analysed the company's data centre infrastructure and security systems.",
    "Prepared technical reports describing data centre architecture, IT infrastructure and security measures.",
    "Examined access controls, infrastructure protection, and operational procedures.",
    "Gained practical exposure to data centre management, information security and secure IT operations.",
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".exp-reveal", {
      scrollTrigger: {
        trigger: "#experience",
        start: "top 78%",
        once: true,
      },
      y: 26,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
    });
  });
</script>

<section id="experience" class="relative py-28 px-5 sm:px-8 lg:px-16 bg-[#050508] overflow-hidden border-t border-white/[0.06]">
  <div class="absolute top-1/3 right-[-12%] w-[460px] h-[460px] rounded-full bg-sky-600/10 blur-[150px] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto relative z-10">
    <!-- Header -->
    <div class="exp-reveal mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <p class="section-eyebrow text-sky-400 mb-3">02 / Journey</p>
        <h2 class="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Education &amp; <span class="text-white/45">Field Experience</span>
        </h2>
      </div>
      <p class="text-sm text-white/55 max-w-md font-light">
        Four academic degrees spanning Computer Science, Cybersecurity, and ICT across Algeria, Hungary, and Italy, paired with hands-on data centre security operations.
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Work Experience Column (5 cols) -->
      <div class="exp-reveal lg:col-span-5 space-y-6">
        <div class="flex items-center gap-2.5 text-white/80 font-heading text-lg font-semibold">
          <div class="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Briefcase class="w-4 h-4" />
          </div>
          <span>Work Experience</span>
        </div>

        <div class="surface-card rounded-3xl p-7 sm:p-8 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl pointer-events-none"></div>

          <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/20 font-mono text-[11px] text-emerald-300">
              <Server class="w-3.5 h-3.5" />
              Data Centre &amp; InfoSec
            </span>
            <span class="font-mono text-xs text-white/45">15/12/2024 – 15/01/2025</span>
          </div>

          <h3 class="font-heading text-2xl font-bold text-white mb-1">Cybersecurity Intern</h3>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/60 mb-6">
            <span class="font-medium text-white/90">IRIS Algérie</span>
            <span class="inline-flex items-center gap-1 text-xs text-white/50">
              <MapPin class="w-3.5 h-3.5 text-emerald-400" />
              Sétif, Algeria
            </span>
          </div>

          <ul class="space-y-3.5">
            {#each internshipHighlights as item}
              <li class="flex items-start gap-3 text-sm text-white/70 leading-relaxed font-light">
                <span class="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                <span>{item}</span>
              </li>
            {/each}
          </ul>

          <div class="mt-7 pt-5 border-t border-white/10 flex flex-wrap gap-2">
            {#each ["Data Centre Architecture", "Access Controls", "Technical Reporting", "Secure IT Ops"] as tag}
              <span class="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-white/60">
                {tag}
              </span>
            {/each}
          </div>
        </div>
      </div>

      <!-- Education Timeline Column (7 cols) -->
      <div class="exp-reveal lg:col-span-7 space-y-6">
        <div class="flex items-center gap-2.5 text-white/80 font-heading text-lg font-semibold">
          <div class="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <GraduationCap class="w-4 h-4" />
          </div>
          <span>Education &amp; Training</span>
        </div>

        <div class="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-indigo-400/70 before:via-white/15 before:to-transparent">
          {#each educationList as edu}
            <div class="relative surface-card rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:border-white/20 group">
              <!-- Timeline Node -->
              <span
                class={`absolute -left-[23px] sm:-left-[31px] top-7 w-3 h-3 rounded-full border-2 border-[#050508] ${
                  edu.current
                    ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
                    : "bg-indigo-400/80"
                }`}
              ></span>

              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span class="inline-flex items-center gap-1.5 font-mono text-xs text-white/50">
                  <Calendar class="w-3.5 h-3.5 text-indigo-400" />
                  {edu.period}
                </span>

                <div class="flex items-center gap-2">
                  {#if edu.current}
                    <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      Current
                    </span>
                  {/if}
                  <span class="inline-flex items-center gap-1 font-mono text-[11px] text-white/45">
                    <MapPin class="w-3 h-3" />
                    {edu.location}
                  </span>
                </div>
              </div>

              <h3 class="font-heading text-lg sm:text-xl font-semibold text-white mb-1">
                {edu.degree}
              </h3>

              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <a
                  href={edu.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 text-sm font-medium text-indigo-300 hover:text-indigo-200 transition-colors"
                >
                  {edu.institution}
                  <ArrowUpRight class="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>

              <p class="text-xs sm:text-sm text-white/50 font-light">
                {edu.focus}
              </p>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
