<script lang="ts">
  import { onMount } from "svelte";
  import gsap from "gsap";

  export let onComplete: () => void;

  let progress = 0;
  let progressBar: HTMLElement;
  let loaderEl: HTMLElement;
  let contentEl: HTMLElement;

  onMount(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      contentEl,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
    );

    const progressObj = { val: 0 };
    tl.to(
      progressObj,
      {
        val: 100,
        duration: 0.9,
        ease: "power2.inOut",
        onUpdate() {
          progress = Math.round(progressObj.val);
          if (progressBar) {
            progressBar.style.width = `${progress}%`;
          }
        },
      },
      "-=0.15"
    );

    tl.to(
      loaderEl,
      {
        yPercent: -100,
        duration: 0.7,
        ease: "power4.inOut",
        onComplete,
      },
      "+=0.1"
    );
  });
</script>

<div
  bind:this={loaderEl}
  class="loader fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#050508]"
>
  <div class="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none"></div>
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-indigo-600/10 blur-[140px] pointer-events-none"></div>

  <div bind:this={contentEl} style="opacity: 0;" class="relative z-10 flex flex-col items-center gap-6 px-6 w-full max-w-sm text-center">
    <div class="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
      <span class="font-mono text-[11px] uppercase tracking-[0.25em] text-white/60">System Init</span>
    </div>

    <h1 class="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white">
      Mohamed Khalil <span class="text-white/45 font-normal">Bourouba</span>
    </h1>

    <div class="w-full space-y-2.5">
      <div class="flex items-center justify-between font-mono text-[11px] text-white/40 uppercase tracking-widest">
        <span>Cybersecurity · Engineering</span>
        <span class="tabular-nums text-white/75">{progress}%</span>
      </div>
      <div class="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          bind:this={progressBar}
          class="h-full rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400"
          style="width: 0%;"
        ></div>
      </div>
    </div>
  </div>
</div>

<style>
  .loader {
    will-change: transform;
  }
</style>
