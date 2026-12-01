<script lang="ts">
  import { onMount } from "svelte";
  import gsap from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import { Globe, MapPin, Shield, Code2, Languages } from "lucide-svelte";
  import my_pic from "../img/profile_pic.png";

  interface LanguageItem {
    name: string;
    level: string;
    percent: number;
    details: string;
    accent: string;
  }

  const languages: LanguageItem[] = [
    {
      name: "Arabic",
      level: "Native",
      percent: 100,
      details: "Mother tongue",
      accent: "from-emerald-400 to-teal-400",
    },
    {
      name: "English",
      level: "C1",
      percent: 88,
      details: "Listening · Reading · Writing · Spoken",
      accent: "from-indigo-400 to-sky-400",
    },
    {
      name: "French",
      level: "B2",
      percent: 72,
      details: "Listening · Reading · Writing · Spoken",
      accent: "from-sky-400 to-cyan-400",
    },
    {
      name: "German",
      level: "A2",
      percent: 42,
      details: "Listening · Reading · Writing · Spoken",
      accent: "from-violet-400 to-purple-400",
    },
    {
      name: "Hungarian",
      level: "A1",
      percent: 25,
      details: "Listening · Reading · Writing · Spoken",
      accent: "from-amber-400 to-orange-400",
    },
  ];

  const profileFacts = [
    { icon: MapPin, label: "Based In", value: "Padua, Italy · Budapest, Hungary" },
    { icon: Globe, label: "Origin", value: "Sétif, Algeria (Algerian)" },
    { icon: Shield, label: "Security", value: "Int'l Cybersecurity & Systems" },
    { icon: Code2, label: "Engineering", value: "Full-Stack Web & Mobile" },
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".about-reveal", {
      scrollTrigger: {
        trigger: "#about",
        start: "top 78%",
        once: true,
      },
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
    });
  });
</script>

<section id="about" class="relative py-28 px-5 sm:px-8 lg:px-16 bg-[#050508] overflow-hidden">
  <!-- Ambient subtle glow -->
  <div class="absolute top-12 left-[-10%] w-[420px] h-[420px] rounded-full bg-indigo-600/10 blur-[140px] pointer-events-none"></div>
  <div class="absolute bottom-0 right-[-10%] w-[420px] h-[420px] rounded-full bg-emerald-600/10 blur-[140px] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto relative z-10">
    <!-- Section Header -->
    <div class="about-reveal mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <p class="section-eyebrow text-indigo-400 mb-3">01 / Profile</p>
        <h2 class="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Security mindset,<br />
          <span class="text-white/45">product engineering craft.</span>
        </h2>
      </div>
      <p class="font-mono text-xs text-white/40 uppercase tracking-widest">
        Mohamed Khalil Bourouba
      </p>
    </div>

    <!-- Main Bento Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <!-- Narrative & Facts (Left 7 cols) -->
      <div class="about-reveal lg:col-span-7 surface-card rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-8">
        <div class="space-y-5">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 font-mono text-[11px] uppercase tracking-wider">
            About Me
          </div>

          <p class="text-lg sm:text-xl text-white/90 leading-relaxed font-normal">
            Master's graduate in <span class="text-white font-semibold">International Cybersecurity Studies</span> with a strong foundation in cybersecurity and full-stack application development.
          </p>

          <p class="text-base text-white/65 leading-relaxed font-light">
            Previously earned a Master's degree in Cybersecurity and a Bachelor's degree in Computer Science from Ferhat Abbas University, and currently advancing my expertise in <span class="text-white/90 font-medium">ICT for Internet and Multimedia</span> at the University of Padua. Motivated, curious, and committed to continuously expanding my expertise at the intersection of cybersecurity and software engineering.
          </p>
        </div>

        <!-- Profile Facts Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10">
          {#each profileFacts as fact}
            <div class="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.06]">
              <div class="p-2 rounded-xl bg-indigo-500/10 text-indigo-300 shrink-0">
                <svelte:component this={fact.icon} class="w-4 h-4" />
              </div>
              <div class="min-w-0">
                <p class="font-mono text-[10px] uppercase tracking-wider text-white/40">{fact.label}</p>
                <p class="text-sm font-medium text-white/90 truncate">{fact.value}</p>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Portrait Card (Right 5 cols) -->
      <div class="about-reveal lg:col-span-5 surface-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
        <div class="relative rounded-2xl overflow-hidden bg-[#0b0c14] border border-white/10 aspect-[4/5] w-full group">
          <img
            src={my_pic}
            alt="Mohamed Khalil Bourouba"
            class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-80"></div>

          <!-- Architectural Corner Markers -->
          <div class="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-indigo-400/70 rounded-tl-sm"></div>
          <div class="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-indigo-400/70 rounded-tr-sm"></div>
          <div class="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-indigo-400/70 rounded-bl-sm"></div>
          <div class="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-indigo-400/70 rounded-br-sm"></div>

          <!-- Bottom Overlay Tag -->
          <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#050508]/75 backdrop-blur-xl border border-white/10">
            <div>
              <p class="text-xs font-semibold text-white">Mohamed Khalil Bourouba</p>
              <p class="font-mono text-[10px] text-white/50">Cybersecurity &amp; Software Eng.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] text-emerald-300">
              MSc ×2
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Language Proficiency Strip -->
    <div class="about-reveal mt-6 surface-card rounded-3xl p-6 sm:p-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div class="flex items-center gap-2.5">
          <div class="p-2 rounded-xl bg-sky-500/10 text-sky-300">
            <Languages class="w-4 h-4" />
          </div>
          <div>
            <h3 class="font-heading text-lg font-semibold text-white">Language Proficiency</h3>
            <p class="text-xs text-white/50">CEFR assessment across listening, reading, writing &amp; speaking</p>
          </div>
        </div>
        <span class="font-mono text-[11px] uppercase tracking-widest text-white/40">5 Languages</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {#each languages as lang}
          <div class="p-4 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-white/20 transition-colors">
            <div class="flex items-center justify-between mb-2">
              <span class="font-heading font-semibold text-white text-sm">{lang.name}</span>
              <span class="font-mono text-xs px-2 py-0.5 rounded-md bg-white/10 text-white/90">{lang.level}</span>
            </div>
            <div class="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mb-2.5">
              <div
                class={`h-full rounded-full bg-gradient-to-r ${lang.accent}`}
                style={`width: ${lang.percent}%;`}
              ></div>
            </div>
            <p class="font-mono text-[10px] text-white/45 leading-snug">{lang.details}</p>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>
