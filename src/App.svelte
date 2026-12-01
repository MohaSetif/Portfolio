<script lang="ts">
  import { onMount } from "svelte";
  import gsap from "gsap";
  import Loader from "./lib/components/Loader.svelte";
  import Navbar from "./lib/components/Navbar.svelte";
  import Home from "./lib/components/Home.svelte";
  import About from "./lib/components/About.svelte";
  import Experience from "./lib/components/Experience.svelte";
  import Skills from "./lib/components/Skills.svelte";
  import Works from "./lib/components/Works.svelte";
  import Credentials from "./lib/components/Credentials.svelte";
  import Contact from "./lib/components/Contact.svelte";
  import Footer from "./lib/components/Footer.svelte";

  let loading = true;
  let pageEl: HTMLElement;

  function onLoaderComplete() {
    loading = false;
    document.body.style.overflow = "";
    gsap.fromTo(
      pageEl,
      { opacity: 0 },
      { opacity: 1, duration: 0.55, ease: "power2.out" }
    );
  }

  onMount(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  });
</script>

{#if loading}
  <Loader onComplete={onLoaderComplete} />
{/if}

<div bind:this={pageEl} style="opacity: 0;" class="min-h-screen bg-[#050508] text-white">
  <Navbar />

  <main>
    <Home />
    <About />
    <Experience />
    <Skills />
    <Works />
    <Credentials />
    <Contact />
  </main>

  <Footer />
</div>
