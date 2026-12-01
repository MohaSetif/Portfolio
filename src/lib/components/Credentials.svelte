<script lang="ts">
  import { onMount } from "svelte";
  import gsap from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import { Trophy, Award, ShieldCheck } from "lucide-svelte";

  const awards = [
    {
      date: "01/10/2025",
      issuer: "National Startup Committee",
      title: "Innovative Project Label Certificate",
      detail: "Awarded by the Ministry of Knowledge Economy, Startups, and Micro Enterprises.",
      highlight: "National Label",
    },
    {
      date: "01/03/2025",
      issuer: "Ferhat Abbas University",
      title: "2nd Place — Ferhat Abbas University Hackathon 2025",
      detail: "Recognized among top engineering teams for rapid problem solving and execution.",
      highlight: "2nd Place",
    },
    {
      date: "15/12/2024",
      issuer: "Huawei",
      title: "Huawei Developer Competition — North Africa Region",
      detail: "Certificate of participation in the regional developer competition.",
      highlight: "Regional",
    },
    {
      date: "19/05/2024",
      issuer: "Ferhat Abbas University",
      title: "Day of the Student Event",
      detail: "Certificate of participation recognizing active academic & technical engagement.",
      highlight: "Recognition",
    },
  ];

  const certifications = [
    {
      date: "04/05/2026",
      issuer: "EUSecure",
      title: "Social Media Issues and Fake News Certificate",
      domain: "Information Integrity",
    },
    {
      date: "22/04/2026",
      issuer: "EUSecure",
      title: "Cybersecurity and The Risks of AI Certificate",
      domain: "AI Security",
    },
    {
      date: "22/04/2026",
      issuer: "EUSecure",
      title: "EU Power (Strategic Autonomy) in a Multipolar World",
      domain: "Cyber & Geopolitics",
    },
    {
      date: "08/12/2025",
      issuer: "Fortinet Training Institute",
      title: "Fortinet Networking Fundamentals Self-Paced Course Certificate",
      domain: "Network Security",
    },
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".cred-reveal", {
      scrollTrigger: {
        trigger: "#credentials",
        start: "top 78%",
        once: true,
      },
      y: 24,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: "power3.out",
    });
  });
</script>

<section id="credentials" class="relative py-28 px-5 sm:px-8 lg:px-16 bg-[#050508] overflow-hidden border-t border-white/[0.06]">
  <div class="absolute bottom-10 left-1/3 w-[440px] h-[440px] rounded-full bg-amber-500/5 blur-[150px] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto relative z-10">
    <!-- Header -->
    <div class="cred-reveal mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <p class="section-eyebrow text-amber-400 mb-3">05 / Recognition</p>
        <h2 class="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Honours, Awards &amp; <span class="text-white/45">Certifications</span>
        </h2>
      </div>
      <p class="font-mono text-xs text-white/40 uppercase tracking-widest">
        Verified Milestones · 2024–2026
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Honours & Awards -->
      <div class="cred-reveal space-y-4">
        <div class="flex items-center gap-2.5 text-white/85 font-heading text-lg font-semibold mb-2">
          <div class="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-400/20">
            <Trophy class="w-4 h-4" />
          </div>
          <span>Honours &amp; Awards</span>
        </div>

        <div class="space-y-3.5">
          {#each awards as award}
            <div class="surface-card rounded-2xl p-5 sm:p-6 hover:border-amber-400/25 transition-colors">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span class="font-mono text-xs text-amber-300/90">{award.issuer}</span>
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-400/20 font-mono text-[10px] text-amber-300">
                    {award.highlight}
                  </span>
                  <span class="font-mono text-[11px] text-white/40">{award.date}</span>
                </div>
              </div>
              <h3 class="font-heading text-base sm:text-lg font-semibold text-white mb-1">
                {award.title}
              </h3>
              <p class="text-xs sm:text-sm text-white/55 font-light leading-relaxed">
                {award.detail}
              </p>
            </div>
          {/each}
        </div>
      </div>

      <!-- Certifications -->
      <div class="cred-reveal space-y-4">
        <div class="flex items-center gap-2.5 text-white/85 font-heading text-lg font-semibold mb-2">
          <div class="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-400/20">
            <ShieldCheck class="w-4 h-4" />
          </div>
          <span>Certifications</span>
        </div>

        <div class="space-y-3.5">
          {#each certifications as cert}
            <div class="surface-card rounded-2xl p-5 sm:p-6 hover:border-indigo-400/25 transition-colors flex items-start gap-4">
              <div class="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-indigo-300 shrink-0 mt-0.5">
                <Award class="w-4 h-4" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span class="font-mono text-xs text-indigo-300">{cert.issuer}</span>
                  <span class="font-mono text-[11px] text-white/40">{cert.date}</span>
                </div>
                <h3 class="font-heading text-base sm:text-lg font-semibold text-white mb-2">
                  {cert.title}
                </h3>
                <span class="inline-block px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-white/60">
                  {cert.domain}
                </span>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
