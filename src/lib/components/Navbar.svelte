<script lang="ts">
  import { onMount } from "svelte";
  import { Menu, X } from "lucide-svelte";
  import logo from "../img/khalil logo color (2).png";

  let scrolled = false;
  let mobileOpen = false;
  let activeSection = "home";

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Journey" },
    { id: "skills", label: "Skills" },
    { id: "works", label: "Projects" },
    { id: "credentials", label: "Awards" },
    { id: "contact", label: "Contact" },
  ];

  function closeMobile() {
    mobileOpen = false;
  }

  onMount(() => {
    const handleScroll = () => {
      scrolled = window.scrollY > 40;
      const scrollPos = window.scrollY + 180;

      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          activeSection = navItems[i].id;
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  });
</script>

<header class="fixed top-4 left-0 right-0 z-[999] px-4 flex justify-center pointer-events-none">
  <nav
    class={`pointer-events-auto flex items-center justify-between gap-4 px-4 sm:px-5 h-14 rounded-full transition-all duration-500 w-full max-w-3xl border ${
      scrolled
        ? "bg-[#0a0b12]/80 backdrop-blur-2xl border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
        : "bg-[#0a0b12]/45 backdrop-blur-xl border-white/10"
    }`}
  >
    <!-- Brand -->
    <a href="#home" class="flex items-center gap-2.5 shrink-0 group">
      <img src={logo} alt="MKB Logo" class="w-5 h-5 object-contain transition-transform duration-300 group-hover:scale-110" />
      <span class="font-mono text-xs tracking-[0.2em] uppercase text-white/80 hidden sm:inline">
        MKB<span class="text-indigo-400">.</span>
      </span>
    </a>

    <!-- Desktop Links -->
    <div class="hidden md:flex items-center gap-1">
      {#each navItems as item}
        <a
          href={`#${item.id}`}
          class={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
            activeSection === item.id
              ? "bg-white/10 text-white border border-white/15"
              : "text-white/55 hover:text-white hover:bg-white/[0.04] border border-transparent"
          }`}
        >
          {item.label}
        </a>
      {/each}
    </div>

    <!-- Desktop CTA -->
    <a
      href="#contact"
      class="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#050508] text-xs font-semibold hover:bg-white/90 transition-colors shrink-0"
    >
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      Hire / Connect
    </a>

    <!-- Mobile Menu Toggle -->
    <button
      type="button"
      aria-label="Toggle navigation"
      on:click={() => (mobileOpen = !mobileOpen)}
      class="md:hidden p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
    >
      {#if mobileOpen}
        <X class="w-5 h-5" />
      {:else}
        <Menu class="w-5 h-5" />
      {/if}
    </button>
  </nav>
</header>

<!-- Mobile Drawer -->
{#if mobileOpen}
  <div class="fixed inset-0 z-[998] md:hidden bg-[#050508]/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-6 px-6">
    {#each navItems as item, idx}
      <a
        href={`#${item.id}`}
        on:click={closeMobile}
        class="flex items-center gap-3 text-2xl font-heading font-medium text-white/80 hover:text-white transition-colors"
      >
        <span class="font-mono text-xs text-indigo-400">0{idx + 1}</span>
        <span>{item.label}</span>
      </a>
    {/each}
  </div>
{/if}
