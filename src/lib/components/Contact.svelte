<script lang="ts">
  import emailjs from "emailjs-com";
  import { onMount } from "svelte";
  import gsap from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  import { Mail, Phone, MapPin, Copy, Check, Send, ArrowUpRight, Download } from "lucide-svelte";
  import White_logo from "../img/khalil logo white (2).png";
  import { cvUrl, cvDownloadName } from "../cv";

  let sendername = "";
  let subject = "";
  let message = "";
  let loading = false;
  let status: "idle" | "success" | "error" = "idle";
  let copied = false;

  const email = "bouroubamedkhalil@gmail.com";
  const phone = "(+36) 706227094";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const sendMail = (event: Event) => {
    event.preventDefault();
    emailjs.init("nwgs7MHKu2gcb9_nS");
    loading = true;
    status = "idle";

    const params = { sendername, subject, message, replyto: sendername };
    const serviceID = "service_1s1m92q";
    const templateID = "template_437s6mz";

    emailjs
      .send(serviceID, templateID, params)
      .then(() => {
        loading = false;
        status = "success";
        sendername = "";
        subject = "";
        message = "";
      })
      .catch(() => {
        loading = false;
        status = "error";
      });
  };

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".contact-reveal", {
      scrollTrigger: {
        trigger: "#contact",
        start: "top 78%",
        once: true,
      },
      y: 28,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
    });
  });
</script>

<section id="contact" class="relative py-28 px-5 sm:px-8 lg:px-16 bg-[#050508] overflow-hidden border-t border-white/[0.06]">
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-indigo-600/10 blur-[160px] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto relative z-10">
    <!-- Header -->
    <div class="contact-reveal mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <p class="section-eyebrow text-indigo-400 mb-3">06 / Contact</p>
        <h2 class="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Let's Build &amp; <span class="text-white/45">Secure Together</span>
        </h2>
      </div>
      <p class="text-sm text-white/55 max-w-md font-light">
        Open to cybersecurity roles, full-stack engineering collaborations, and research opportunities across Europe and remote.
      </p>
    </div>

    <div class="contact-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <!-- Left Info Panel (5 cols) -->
      <div class="lg:col-span-5 surface-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-8">
        <div>
          <div class="flex items-center gap-3 mb-6">
            <img src={White_logo} alt="MKB Logo" class="w-9 h-9 object-contain" />
            <div>
              <p class="font-heading font-semibold text-white">Mohamed Khalil Bourouba</p>
              <p class="font-mono text-[11px] text-white/45">Cybersecurity &amp; Full-Stack</p>
            </div>
          </div>

          <div class="space-y-3.5">
            <!-- Email -->
            <div class="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="p-2 rounded-xl bg-indigo-500/10 text-indigo-300 shrink-0">
                  <Mail class="w-4 h-4" />
                </div>
                <div class="min-w-0">
                  <p class="font-mono text-[10px] uppercase tracking-wider text-white/40">Email</p>
                  <a href={`mailto:${email}`} class="text-sm text-white/90 hover:text-indigo-300 transition-colors truncate block">
                    {email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                on:click={copyEmail}
                aria-label="Copy email address"
                class="p-2 rounded-lg bg-white/[0.05] hover:bg-white/10 text-white/70 hover:text-white transition-colors shrink-0"
              >
                {#if copied}
                  <Check class="w-4 h-4 text-emerald-400" />
                {:else}
                  <Copy class="w-4 h-4" />
                {/if}
              </button>
            </div>

            <!-- Phone -->
            <a
              href="tel:+36706227094"
              class="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-white/20 transition-colors flex items-center gap-3"
            >
              <div class="p-2 rounded-xl bg-emerald-500/10 text-emerald-300 shrink-0">
                <Phone class="w-4 h-4" />
              </div>
              <div>
                <p class="font-mono text-[10px] uppercase tracking-wider text-white/40">Phone (Mobile)</p>
                <p class="text-sm text-white/90">{phone}</p>
              </div>
            </a>

            <!-- Location -->
            <div class="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-3">
              <div class="p-2 rounded-xl bg-sky-500/10 text-sky-300 shrink-0">
                <MapPin class="w-4 h-4" />
              </div>
              <div>
                <p class="font-mono text-[10px] uppercase tracking-wider text-white/40">Location</p>
                <p class="text-sm text-white/90">Budapest, Hungary</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="pt-5 border-t border-white/10 flex flex-wrap gap-3">
          <a
            href="https://www.linkedin.com/in/mohamed-khalil-bourouba-784568253"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-white/80 hover:text-white hover:border-white/25 transition-colors"
          >
            LinkedIn
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
          <a
            href="https://github.com/MohaSetif"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-white/80 hover:text-white hover:border-white/25 transition-colors"
          >
            GitHub
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
          {#if cvUrl}
            <a
              href={cvUrl}
              download={cvDownloadName}
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-xs font-medium text-indigo-200 hover:bg-indigo-500/25 hover:border-indigo-400/50 transition-colors"
            >
              <Download class="w-3.5 h-3.5" />
              Download CV
            </a>
          {/if}
        </div>
      </div>

      <!-- Right Contact Form (7 cols) -->
      <div class="lg:col-span-7 surface-card rounded-3xl p-7 sm:p-9">
        <h3 class="font-heading text-2xl font-semibold text-white mb-1">Send a Direct Message</h3>
        <p class="text-sm text-white/50 mb-7 font-light">I usually respond within 24 hours.</p>

        <form on:submit|preventDefault={sendMail} class="space-y-5">
          <div>
            <label for="contact-email" class="block font-mono text-[11px] uppercase tracking-wider text-white/50 mb-2">
              Your Email
            </label>
            <input
              id="contact-email"
              bind:value={sendername}
              type="email"
              placeholder="name@company.com"
              class="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-400 transition-colors"
              required
            />
          </div>

          <div>
            <label for="contact-subject" class="block font-mono text-[11px] uppercase tracking-wider text-white/50 mb-2">
              Subject
            </label>
            <input
              id="contact-subject"
              bind:value={subject}
              type="text"
              placeholder="Project collaboration, role, or inquiry"
              class="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-400 transition-colors"
              required
            />
          </div>

          <div>
            <label for="contact-message" class="block font-mono text-[11px] uppercase tracking-wider text-white/50 mb-2">
              Message
            </label>
            <textarea
              id="contact-message"
              bind:value={message}
              rows="5"
              placeholder="Tell me about your project, team, or security challenge..."
              class="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-400 transition-colors resize-none"
              required
            ></textarea>
          </div>

          {#if status === "success"}
            <div class="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-mono">
              Message sent successfully. Thank you for reaching out!
            </div>
          {:else if status === "error"}
            <div class="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-400/30 text-rose-300 text-xs font-mono">
              Could not send right now. Please email {email} directly.
            </div>
          {/if}

          <button
            type="submit"
            disabled={loading}
            class={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full font-semibold text-sm transition-all duration-300 ${
              loading
                ? "bg-white/20 text-white/60 cursor-not-allowed"
                : "bg-white text-[#050508] hover:bg-indigo-50 shadow-[0_0_25px_rgba(255,255,255,0.12)]"
            }`}
          >
            <Send class="w-4 h-4" />
            {#if loading}
              Sending...
            {:else}
              Send Message
            {/if}
          </button>
        </form>
      </div>
    </div>
  </div>
</section>
