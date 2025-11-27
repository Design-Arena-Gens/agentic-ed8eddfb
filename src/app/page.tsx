const dustParticles: {
  left: string;
  top: string;
  size: string;
  delay: string;
  duration: string;
}[] = [
  { left: "12%", top: "18%", size: "4px", delay: "0s", duration: "11s" },
  { left: "28%", top: "32%", size: "3px", delay: "2s", duration: "13s" },
  { left: "48%", top: "22%", size: "5px", delay: "4s", duration: "15s" },
  { left: "66%", top: "30%", size: "3px", delay: "3s", duration: "12s" },
  { left: "78%", top: "18%", size: "2px", delay: "5s", duration: "10s" },
  { left: "18%", top: "48%", size: "5px", delay: "7s", duration: "16s" },
  { left: "36%", top: "56%", size: "3px", delay: "1s", duration: "11s" },
  { left: "54%", top: "50%", size: "4px", delay: "6s", duration: "14s" },
  { left: "70%", top: "58%", size: "3px", delay: "8s", duration: "12s" },
  { left: "84%", top: "44%", size: "2px", delay: "9s", duration: "10s" },
  { left: "24%", top: "70%", size: "3px", delay: "11s", duration: "17s" },
  { left: "44%", top: "74%", size: "4px", delay: "12s", duration: "18s" },
  { left: "62%", top: "68%", size: "3px", delay: "10s", duration: "13s" },
  { left: "80%", top: "72%", size: "2px", delay: "13s", duration: "12s" },
];

const diagnostics = [
  {
    label: "Ocular Resonance",
    value: "3.7e5 lumens",
    status: "stable within ±0.7%",
  },
  {
    label: "Nebula Drift",
    value: "14.2° azimuth",
    status: "clockwise rotation",
  },
  {
    label: "Containment Integrity",
    value: "99.93%",
    status: "laser lattice nominal",
  },
  {
    label: "Cognitive Flux",
    value: "Theta spike / 37Hz",
    status: "micro-sleep pattern",
  },
];

const observationLog = [
  {
    time: "02:17:08",
    note: "Subject enters semi-trance; iris constellations expand 214%.",
  },
  {
    time: "02:18:41",
    note: "Projector arrays capture multi-spectral scatter; lab dust illuminated.",
  },
  {
    time: "02:20:03",
    note: "Lead researcher calibrates interferometer; resonance remains contained.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-200">
      <div className="noise-texture absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(94,234,212,0.08),transparent_60%),radial-gradient(circle_at_bottom,_rgba(56,189,248,0.12),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(14,116,144,0.18)_10%,transparent_45%,rgba(21,128,61,0.16)_70%,transparent_92%)] mix-blend-screen" />
      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-14 px-6 py-16 lg:flex-row lg:items-stretch">
        <section className="relative flex flex-[1.7] items-center">
          <div className="relative w-full overflow-hidden rounded-[42px] border border-cyan-300/20 bg-slate-900/60 shadow-[0_32px_120px_-48px_rgba(14,116,144,0.9)]">
            <div className="chromatic-vignette absolute inset-0 rounded-[42px]" />
            <div className="scanline-overlay absolute inset-0 rounded-[42px]" />
            <div className="absolute inset-0 rounded-[42px] border border-slate-400/10" />
            <div className="absolute inset-0 rounded-[42px] bg-[radial-gradient(circle_at_72%_28%,rgba(125,211,252,0.22),transparent_55%),radial-gradient(circle_at_20%_76%,rgba(110,231,183,0.18),transparent_52%),radial-gradient(circle_at_center,rgba(148,163,255,0.15),transparent_60%)] mix-blend-screen" />
            <div className="absolute -inset-40 bg-[conic-gradient(from_120deg_at_50%_50%,rgba(34,197,94,0.08),rgba(59,130,246,0.02),rgba(110,231,183,0.1),rgba(125,211,252,0.06),rgba(34,197,94,0.12))] opacity-50 blur-3xl" />
            <div className="absolute inset-0 rounded-[42px] border border-white/5 backdrop-blur-[2px]" />
            <div className="absolute left-8 top-8 flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.35em] text-rose-200/80">
              <span className="pulse inline-flex h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_12px_2px_rgba(248,113,113,0.7)]" />
              <span>REC</span>
              <span className="text-slate-300/60">CAM • LS-07</span>
            </div>
            <div className="absolute right-8 top-8 text-right text-[10px] font-mono uppercase leading-5 text-emerald-100/80">
              <p>APERTURE f1.4</p>
              <p>SHUTTER 1/48</p>
              <p>ISO 12800</p>
            </div>
            <div className="absolute left-0 top-1/2 h-[1px] w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent opacity-40" />
            <div className="absolute inset-0">
              {dustParticles.map(({ left, top, size, delay, duration }, index) => (
                <span
                  key={index}
                  className="dust-particle pointer-events-none absolute rounded-full bg-cyan-100/70"
                  style={{
                    left,
                    top,
                    width: size,
                    height: size,
                    animationDelay: delay,
                    animationDuration: duration,
                  }}
                />
              ))}
            </div>
            <div className="relative flex min-h-[520px] flex-col justify-end px-10 pb-14 pt-24 sm:px-16">
              <div className="absolute inset-x-0 bottom-8 h-24 bg-gradient-to-t from-slate-950 via-slate-950/0 to-transparent blur-3xl" />
              <div className="absolute inset-y-16 left-8 hidden w-24 rounded-full border border-cyan-200/10 bg-teal-400/10 blur-2xl lg:block" />
              <div className="absolute inset-y-20 right-8 hidden w-24 rounded-full border border-emerald-200/10 bg-emerald-400/10 blur-2xl lg:block" />

              <div className="relative mx-auto flex w-full max-w-xl flex-col items-center">
                <div className="absolute -left-32 bottom-24 hidden flex-col items-center gap-2 text-[10px] font-mono uppercase text-emerald-200/60 lg:flex">
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-400/15 px-3 py-1">
                    Spectro Lab
                  </span>
                  <div className="relative h-32 w-12 rounded-full bg-slate-800/90">
                    <div className="absolute inset-x-2 top-3 h-1 rounded-full bg-emerald-300/60" />
                    <div className="absolute inset-x-3 top-10 h-1 rounded-full bg-emerald-200/50" />
                    <div className="absolute inset-x-2 bottom-4 grid h-16 place-content-center rounded-md border border-emerald-300/30 bg-slate-900/80 text-[8px] text-emerald-200/70">
                      <span className="flicker">CALC</span>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-32 bottom-20 hidden flex-col items-center gap-3 text-[10px] font-mono uppercase text-cyan-200/60 lg:flex">
                  <div className="relative h-36 w-12 rounded-full bg-slate-800/90">
                    <div className="absolute inset-x-2 top-4 h-1 rounded-full bg-cyan-300/60" />
                    <div className="absolute inset-x-2 top-12 h-1 rounded-full bg-cyan-200/50" />
                    <div className="absolute inset-x-2 bottom-5 grid h-14 place-content-center rounded-md border border-cyan-300/30 bg-slate-900/80 text-[7px] text-cyan-200/70">
                      <span className="flicker">SYNC</span>
                    </div>
                  </div>
                  <span className="rounded-full border border-cyan-400/40 bg-cyan-400/15 px-3 py-1">
                    LZR Array
                  </span>
                </div>

                <div className="relative mb-8 h-60 w-[360px] max-w-full rounded-[28px] border border-slate-700/60 bg-gradient-to-b from-slate-800/70 via-slate-900/70 to-slate-950/80 shadow-[0_30px_90px_rgba(2,6,23,0.85)] sm:h-64 sm:w-[420px]">
                  <div className="absolute inset-x-10 bottom-0 h-8 rounded-full bg-gradient-to-r from-slate-600/40 via-slate-400/50 to-slate-600/40 shadow-[0_-8px_30px_rgba(15,23,42,0.9)]" />
                  <div className="absolute inset-x-8 bottom-7 h-16 rounded-full bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 shadow-inner shadow-cyan-500/20" />
                  <div className="absolute inset-x-1/2 bottom-9 h-2 w-24 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400/50 via-emerald-300/40 to-cyan-300/60 blur-sm" />

                  <div className="absolute left-1/2 top-16 flex -translate-x-1/2 flex-col items-center gap-4">
                    <div className="relative h-24 w-24 rounded-full bg-gradient-to-b from-slate-700 via-slate-900 to-slate-950 shadow-[0_12px_40px_rgba(8,47,73,0.55)]">
                      <div
                        className="absolute inset-2 animate-spin rounded-full border border-indigo-300/40 bg-[conic-gradient(from_45deg_at_50%_50%,rgba(167,139,250,0.85),rgba(59,130,246,0.4),rgba(16,185,129,0.5),rgba(167,139,250,0.85))]"
                        style={{ animationDuration: "24s" }}
                      />
                      <div className="absolute inset-3 rounded-full bg-slate-950" />
                      <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,#f8fafc_0%,rgba(56,189,248,0.45)_35%,rgba(59,130,246,0.05)_80%,rgba(248,250,252,0)_100%)]" />
                      <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(14,116,144,0.9)_0%,rgba(15,118,110,0.6)_38%,rgba(10,10,12,0.4)_65%,transparent_80%)] blur-[2px]" />
                      <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(236,252,203,0.7)_0%,rgba(56,189,248,0.2)_35%,transparent_70%)] opacity-70" />
                      <span className="absolute inset-0 animate-spin rounded-full border border-emerald-400/20" style={{ animationDuration: "180s" }} />
                      <span className="absolute left-1/2 top-[22%] h-3 w-3 -translate-x-1/2 rounded-full bg-slate-50/90 shadow-[0_0_12px_3px_rgba(191,219,254,0.9)]" />
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-slate-300/70">
                      <span className="flicker">SUBJECT EOS-07</span>
                    </div>
                  </div>

                  <div className="absolute left-1/2 top-40 flex w-56 -translate-x-1/2 justify-between text-[9px] font-mono uppercase tracking-[0.4em] text-cyan-100/60">
                    <span>θ-BAND</span>
                    <span>GAL-IRIS</span>
                    <span>COHERENCE</span>
                  </div>

                  <div className="absolute left-1/2 top-2/3 flex w-40 -translate-x-1/2 flex-col items-center gap-3">
                    <div className="flex items-start gap-2 rounded-full border border-yellow-200/40 bg-yellow-200/20 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-yellow-100/80">
                      <span className="h-2 w-2 rounded-full bg-yellow-200 shadow-[0_0_10px_rgba(252,211,77,0.8)]" />
                      <span>Companion Bear</span>
                    </div>
                    <p className="w-full text-center text-[11px] text-slate-200/70">
                      Worn plush secured against sternum; readings show sympathetic resonance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="relative flex w-full flex-1 flex-col justify-between gap-10 rounded-[36px] border border-slate-700/40 bg-slate-950/60 px-6 py-10 shadow-[0_28px_120px_-64px_rgba(8,47,73,0.85)] backdrop-blur-md sm:px-10">
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.4em] text-cyan-100/70">
              <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1">
                Vault Theta
              </span>
              <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1">
                Clearance V
              </span>
              <span className="rounded-full border border-slate-500/40 bg-slate-500/10 px-3 py-1">
                Low Angle Feed
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
                Containment Observation • Subject EOS-07
              </h1>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300/70">
                Surveillance lens captures the subject on isolation bench. Lab technicians circulate with precision;
                waveform projectors magnify stellar formations erupting within the subject&apos;s eyes.
              </p>
            </div>
          </header>

          <section className="grid gap-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.5em] text-emerald-200/70">
              Diagnostic Feeds
            </h2>
            <div className="grid gap-4">
              {diagnostics.map(({ label, value, status }) => (
                <article
                  key={label}
                  className="rounded-[22px] border border-slate-700/40 bg-slate-900/50 px-5 py-4 shadow-[0_16px_40px_rgba(2,6,23,0.55)]"
                >
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.3em] text-cyan-100/70">
                    <span>{label}</span>
                    <span className="text-emerald-200/70">{status}</span>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-slate-100">{value}</p>
                  <div className="mt-3 h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent opacity-50" />
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.5em] text-cyan-200/70">
              Timeline Capture
            </h2>
            <div className="space-y-4">
              {observationLog.map(({ time, note }) => (
                <div key={time} className="rounded-[18px] border border-slate-700/30 bg-slate-900/40 px-5 py-4">
                  <p className="text-xs font-mono uppercase tracking-[0.3em] text-emerald-200/70">{time} UTC</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200/80">{note}</p>
                </div>
              ))}
            </div>
          </section>

          <footer className="space-y-3 text-[11px] font-mono uppercase tracking-[0.35em] text-slate-400/70">
            <div className="flex items-center justify-between">
              <span>Security Seal • Cryption 512Q</span>
              <span>Access Log ∑ 08</span>
            </div>
            <div className="flex items-center justify-between text-emerald-200/80">
              <span>Laser Net • Nominal</span>
              <span>Bio-Containment • Locked</span>
            </div>
          </footer>
        </aside>
      </main>
    </div>
  );
}
