<script lang="ts">
  import { onMount } from "svelte";
  import { ArrowUpRight, ArrowDown, ShieldCheck, MapPin, Download } from "lucide-svelte";
  import Hls from "hls.js";
  import { cvUrl, cvDownloadName } from "../cv";

  let videoElement: HTMLVideoElement;

  onMount(() => {
    if (!videoElement) return;

    const src = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(videoElement);

      return () => hls.destroy();
    } else if (videoElement.canPlayType("application/vnd.apple.mpegurl")) {
      videoElement.src = src;
    }
  });

  const highlights = [
    { label: "Academic Focus", value: "2× MSc Cybersecurity + UniPD ICT" },
    { label: "Core Stack", value: "Laravel · Svelte · React · Python" },
    { label: "Security Domain", value: "Linux Hardening · Log Analysis · AI Risk" },
    { label: "Languages", value: "Arabic · English C1 · French B2" },
  ];
</script>

<section
  id="home"
  class="relative min-h-screen w-full flex flex-col justify-between pt-32 pb-12 px-5 sm:px-8 lg:px-16 overflow-hidden bg-[#050508]"
>
  <!-- Background HLS Video -->
  <video
    bind:this={videoElement}
    autoplay
    loop
    muted
    playsinline
    class="absolute inset-0 w-full h-full object-cover z-0 opacity-45"
  ></video>

  <!-- Subtle Grid & Atmospheric Vignettes -->
  <div class="absolute inset-0 bg-grid-subtle opacity-60 z-[1] pointer-events-none"></div>
  <div
    class="absolute inset-0 z-[1] pointer-events-none"
    style="background: radial-gradient(circle at 50% 35%, rgba(99, 102, 241, 0.14) 0%, rgba(5, 5, 8, 0.72) 55%, #050508 100%);"
  ></div>
  <div
    class="absolute bottom-0 left-0 right-0 h-44 z-[1] pointer-events-none"
    style="background: linear-gradient(to top, #050508, transparent);"
  ></div>

  <!-- Main Hero Centerpiece -->
  <div class="relative z-10 max-w-5xl mx-auto w-full my-auto text-center flex flex-col items-center">
    <!-- Location & Status Pill -->
    <div class="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl mb-8">
      <span class="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        Available for Opportunities
      </span>
      <span class="text-white/20">|</span>
      <span class="inline-flex items-center gap-1.5 text-xs font-mono text-white/70">
        <MapPin class="w-3.5 h-3.5 text-indigo-400" />
        Budapest, Hungary
      </span>
    </div>

    <!-- Eyebrow -->
    <p class="section-eyebrow mb-4 text-indigo-300/90 flex items-center gap-2">
      <ShieldCheck class="w-4 h-4 text-indigo-400" />
      Cybersecurity Specialist &amp; Full-Stack Developer
    </p>

    <!-- Display Name & Headline -->
    <h1 class="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-tight text-white leading-[1.03] mb-6">
      Mohamed Khalil
      <span class="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300">
        Bourouba
      </span>
    </h1>

    <!-- Bio Lead -->
    <p class="text-base sm:text-lg lg:text-xl text-white/70 font-light max-w-2xl mx-auto leading-relaxed mb-10">
      Master's graduate in International Cybersecurity Studies &amp; Cybersecurity, currently pursuing ICT for Internet and Multimedia at the University of Padua. I bridge resilient security architecture with full-stack &amp; mobile engineering.
    </p>

    <!-- Action Buttons -->
    <div class="flex flex-wrap items-center justify-center gap-4">
      <a
        href="#works"
        class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#050508] text-sm font-semibold hover:bg-indigo-50 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.18)]"
      >
        Explore Selected Work
        <ArrowDown class="w-4 h-4" />
      </a>
      <a
        href="#contact"
        class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full liquid-glass-strong text-white text-sm font-medium hover:bg-white/10 transition-all duration-300"
      >
        Get in Touch
        <ArrowUpRight class="w-4 h-4 text-indigo-300" />
      </a>
      {#if cvUrl}
        <a
          href={cvUrl}
          download={cvDownloadName}
          class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 text-indigo-200 text-sm font-medium hover:bg-indigo-500/20 hover:border-indigo-400/50 transition-all duration-300"
        >
          <Download class="w-4 h-4 text-indigo-300" />
          Download CV
        </a>
      {/if}
    </div>
  </div>

  <!-- Bottom Telemetry Strip -->
  <div class="relative z-10 max-w-6xl mx-auto w-full mt-14">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {#each highlights as item}
        <div class="surface-card rounded-2xl px-5 py-4 text-left transition-colors duration-300 hover:border-white/20">
          <p class="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 mb-1">
            {item.label}
          </p>
          <p class="text-sm font-medium text-white/90 truncate">
            {item.value}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>
