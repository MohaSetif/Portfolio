<script lang="ts">
  import gsap from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import { onMount } from "svelte";
  import { ShieldAlert, Terminal, Layers } from "lucide-svelte";

  import Typescript from "../img/typescript.png";
  import Javascript from "../img/js.png";
  import Laravel from "../img/laravel.995x1024.png";
  import React from "../img/react.1024x911.png";
  import MySQL from "../img/mysql.png";
  import Svelte from "../img/svelte-icon.852x1024.png";
  import Tailwind from "../img/tailwind.png";
  import Bootstrap from "../img/bootstrap-5-logo-icon.png";
  import Java from "../img/java-logo-2.png";
  import pgsql from "../img/postgresql.png";
  import scene_builder from "../img/scene_builder.png";
  import Docker from "../img/docker-mark-blue.png";
  import Postman from "../img/postman.png";
  import Fastapi from "../img/fastapi.png";
  import git from "../img/git-icon-logo.png"

  import outline_Typescript from "../img/typescript - outline.png";
  import outline_Javascript from "../img/javascript - outline.png";
  import outline_Laravel from "../img/laravel - outline.png";
  import outline_React from "../img/react - outline.png";
  import outline_MySQL from "../img/mySQL - outline.png";
  import outline_Svelte from "../img/svelte - outline.png";
  import outline_Tailwind from "../img/tailwind - outline.png";
  import outline_Bootstrap from "../img/bootstrap - outline.png";
  import outline_Java from "../img/java - outline.png";
  import outline_pgsql from "../img/postgresql - outline.png";
  import outline_scene_builder from "../img/sceneBuilder - outline.png";
  import outline_Docker from "../img/docker - outline.png";
  import outline_Postman from "../img/postman - outline.png";
  import outline_Fastapi from "../img/fastapi - outline.png";
  import outline_git from "../img/git - outline.png";
  import PixelCard from "./PixelCard.svelte";

  type ToolCategory = "All" | "Frontend" | "Backend & API" | "Data & DevOps";

  interface Logo {
    src: string;
    outlineSrc: string;
    color:
      | "ts"
      | "js"
      | "laravel"
      | "react"
      | "mysql"
      | "svelte"
      | "tailwind"
      | "bootstrap"
      | "java"
      | "pgsql"
      | "sceneBuilder"
      | "docker"
      | "postman"
      | "fastapi"
      | "git";
    alt: string;
    category: Exclude<ToolCategory, "All">;
  }

  let selectedCategory: ToolCategory = "All";

  const categories: ToolCategory[] = ["All", "Frontend", "Backend & API", "Data & DevOps"];

  const logos: Logo[] = [
    { src: Typescript, color: "ts", outlineSrc: outline_Typescript, alt: "TypeScript", category: "Frontend" },
    { src: Javascript, color: "js", outlineSrc: outline_Javascript, alt: "JavaScript", category: "Frontend" },
    { src: Laravel, color: "laravel", outlineSrc: outline_Laravel, alt: "Laravel", category: "Backend & API" },
    { src: React, color: "react", outlineSrc: outline_React, alt: "React / RN", category: "Frontend" },
    { src: MySQL, color: "mysql", outlineSrc: outline_MySQL, alt: "MySQL", category: "Data & DevOps" },
    { src: Svelte, color: "svelte", outlineSrc: outline_Svelte, alt: "Svelte / Kit", category: "Frontend" },
    { src: Tailwind, color: "tailwind", outlineSrc: outline_Tailwind, alt: "Tailwind CSS", category: "Frontend" },
    { src: Bootstrap, color: "bootstrap", outlineSrc: outline_Bootstrap, alt: "Bootstrap", category: "Frontend" },
    { src: Java, color: "java", outlineSrc: outline_Java, alt: "Java", category: "Backend & API" },
    { src: pgsql, color: "pgsql", outlineSrc: outline_pgsql, alt: "PostgreSQL", category: "Data & DevOps" },
    { src: git, color: "git", outlineSrc: outline_git, alt: "Git", category: "Data & DevOps" },
    { src: scene_builder, color: "sceneBuilder", outlineSrc: outline_scene_builder, alt: "Scene Builder", category: "Frontend" },
    { src: Docker, color: "docker", outlineSrc: outline_Docker, alt: "Docker", category: "Data & DevOps" },
    { src: Postman, color: "postman", outlineSrc: outline_Postman, alt: "Postman", category: "Backend & API" },
    { src: Fastapi, color: "fastapi", outlineSrc: outline_Fastapi, alt: "FastAPI", category: "Backend & API" },
  ];

  $: filteredLogos =
    selectedCategory === "All"
      ? logos
      : logos.filter((l) => l.category === selectedCategory);

  const cvCompetencies = [
    {
      title: "Web Development & Design",
      icon: Layers,
      accent: "text-indigo-300 bg-indigo-500/10 border-indigo-400/20",
      items: ["Laravel", "React / React Native", "Svelte", "JavaScript", "TypeScript", "Python", "PHP", "Tailwind CSS"],
    },
    {
      title: "Systems & Tools",
      icon: Terminal,
      accent: "text-sky-300 bg-sky-500/10 border-sky-400/20",
      items: ["Linux", "SQL", "Docker", "Git", "Bash Scripting", "AWK & SED"],
    },
    {
      title: "Cybersecurity & Networking",
      icon: ShieldAlert,
      accent: "text-emerald-300 bg-emerald-500/10 border-emerald-400/20",
      items: ["Linux System Security", "Regular Expressions", "Network Fundamentals", "Log Analysis", "RBAC & Access Control", "EU AI Act & AI Risk"],
    },
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#skills",
        start: "top 75%",
        once: true,
      },
    });

    tl.from(".skills-reveal", { y: 26, opacity: 0, duration: 0.75, stagger: 0.08, ease: "power3.out" })
      .from(".logo-container", { y: 30, opacity: 0, duration: 0.5, stagger: 0.04, ease: "back.out(1.4)" }, "-=0.4");
  });
</script>

<section id="skills" class="relative py-28 px-5 sm:px-8 lg:px-16 bg-[#050508] overflow-hidden border-t border-white/[0.06]">
  <div class="absolute bottom-0 left-[-10%] w-[450px] h-[450px] rounded-full bg-purple-600/10 blur-[150px] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto relative z-10">
    <!-- Header + Filter -->
    <div class="skills-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
      <div>
        <p class="section-eyebrow text-indigo-400 mb-3">03 / Technical Arsenal</p>
        <h2 class="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Tools, Stack &amp; <span class="text-white/45">Security</span>
        </h2>
      </div>

      <!-- Category Filter Pills -->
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

    <!-- PixelCard Tool Grid (Style Preserved) -->
    <div class="my_skills grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 md:gap-6 justify-center items-center">
      {#each filteredLogos as logo (logo.alt)}
        <div
          class="logo-container group relative h-40 sm:h-44 md:h-48 rounded-[2rem] p-[1px] overflow-hidden cursor-pointer"
        >
          <!-- Premium Animated Border Gradient -->
          <div class="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0"></div>

          <div class="relative w-full h-full rounded-[2rem] bg-black/40 backdrop-blur-md flex justify-center items-center overflow-hidden z-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] transition-transform duration-500 group-hover:scale-[0.98]">
            <PixelCard variant={logo.color}>
              <div class="relative w-full h-full flex flex-col items-center justify-center p-6 z-20">
                <!-- Subtle background glow on hover -->
                <div class="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]"></div>

                <div class="relative flex-1 w-full flex items-center justify-center transform transition-transform duration-500 group-hover:-translate-y-2">
                  <!-- Outline -->
                  <img
                    src={logo.outlineSrc}
                    alt={logo.alt}
                    class="absolute w-14 h-14 md:w-16 md:h-16 object-contain transition-all duration-500 ease-out opacity-60 group-hover:scale-110 group-hover:opacity-0 group-hover:blur-sm"
                  />

                  <!-- Color -->
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    class="absolute w-14 h-14 md:w-16 md:h-16 object-contain transition-all duration-500 ease-out opacity-0 scale-90 group-hover:scale-110 group-hover:opacity-100 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                  />
                </div>

                <!-- Premium Pill Label -->
                <div class="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  <div class="px-4 py-1.5 rounded-full liquid-glass-strong border border-white/10 text-white text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap shadow-xl">
                    {logo.alt}
                  </div>
                </div>
              </div>
            </PixelCard>
          </div>
        </div>
      {/each}
    </div>

    <!-- Full CV Competencies Matrix -->
    <div class="skills-reveal mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
      {#each cvCompetencies as group}
        <div class="surface-card rounded-3xl p-6 sm:p-7 flex flex-col gap-5">
          <div class="flex items-center gap-3">
            <div class={`p-2.5 rounded-xl border ${group.accent}`}>
              <svelte:component this={group.icon} class="w-4 h-4" />
            </div>
            <h3 class="font-heading text-base sm:text-lg font-semibold text-white">{group.title}</h3>
          </div>

          <div class="flex flex-wrap gap-2">
            {#each group.items as item}
              <span class="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-medium text-white/80 hover:border-white/25 hover:text-white transition-colors">
                {item}
              </span>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
