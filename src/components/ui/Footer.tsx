"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticHover, SpotlightCard } from "@/components/ui/InteractiveMotion";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.socials.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${PROFILE.socials.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="mt-auto border-t border-white/[0.08] bg-black/80 backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard
            tilt={false}
            spotlightColor="rgba(20, 241, 149, 0.14)"
            secondaryColor="rgba(153, 69, 255, 0.12)"
            className="relative overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-0 h-56 w-56 rounded-full opacity-20 blur-3xl transition-colors duration-500"
              style={{
                background: "radial-gradient(circle, #9945ff, #14f195)",
              }}
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#14f195]">
                  Let&apos;s Connect
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                  Building an AI product, Web3 protocol, or technical workshop?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Reach out for engineering roles, freelance agent architecture, or
                  developer education collaborations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticHover
                  shimmer
                  strength={12}
                  glowColor="rgba(20, 241, 149, 0.55)"
                  className="rounded-full"
                >
                  <a
                    href={`mailto:${PROFILE.socials.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9945ff] via-[#00d1ff] to-[#14f195] px-5 py-2.5 text-sm font-semibold text-black transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Me</span>
                  </a>
                </MagneticHover>

                <MagneticHover
                  shimmer
                  strength={10}
                  glowColor="rgba(0, 209, 255, 0.45)"
                  className="rounded-full"
                >
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-white/30 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>{PROFILE.socials.email}</span>
                      </>
                    )}
                  </button>
                </MagneticHover>
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-6">
              <MagneticHover
                strength={8}
                glowColor="rgba(153, 69, 255, 0.45)"
                className="rounded-full"
              >
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <GitHubIcon />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                </a>
              </MagneticHover>

              <MagneticHover
                strength={8}
                glowColor="rgba(0, 209, 255, 0.45)"
                className="rounded-full"
              >
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                </a>
              </MagneticHover>

              <MagneticHover
                strength={8}
                glowColor="rgba(255, 255, 255, 0.35)"
                className="rounded-full"
              >
                <a
                  href={PROFILE.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <XIcon />
                  <span>X / Twitter</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                </a>
              </MagneticHover>

              <MagneticHover
                strength={8}
                glowColor="rgba(20, 241, 149, 0.45)"
                className="rounded-full"
              >
                <a
                  href={PROFILE.socials.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>Resume PDF</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                </a>
              </MagneticHover>
            </div>
          </SpotlightCard>
        </motion.div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {PROFILE.name} ({PROFILE.handle})
          </p>
          <p className="font-mono text-[11px]">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
