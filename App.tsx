/* Hollowmoon — A Two-World Mystery. Menu & shell. */

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronRight, Eclipse, Flame, Hand, Heart, Keyboard, Moon, Play, ScrollText,
  Sparkles, TrendingUp, Trophy, Volume2, VolumeX, X,
} from "lucide-react";
import GameCanvas from "./components/GameCanvas";
import { AudioManager } from "./game/audio";

type Screen = "menu" | "game";

const BEST_KEY = "hollowmoon.best";
function loadBest(): number {
  try { return Number(localStorage.getItem(BEST_KEY) ?? 0) || 0; } catch { return 0; }
}

export default function App() {
  const audioRef = useRef<AudioManager | null>(null);
  if (!audioRef.current) audioRef.current = new AudioManager();
  const audio = audioRef.current;

  const [screen, setScreen] = useState<Screen>("menu");
  const [howto, setHowto] = useState(false);
  const [muted, setMuted] = useState(audio.muted);
  const [best, setBest] = useState(loadBest);

  useEffect(() => {
    if (screen === "menu") setBest(loadBest());
  }, [screen]);

  const toggleMute = () => setMuted(audio.toggleMute());

  const begin = () => {
    audio.ensure();
    audio.setMuted(muted);
    audio.uiClick();
    audio.startAmbient();
    setHowto(false);
    setScreen("game");
  };

  /* rising ember field for the menu — deterministic per mount */
  const embers = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const r = (seed: number) => {
          const s = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
          return s - Math.floor(s);
        };
        const left = r(1) * 100;
        const cyan = left > 52 && r(2) < 0.55;
        return {
          id: i,
          left,
          size: 2 + r(3) * 3.6,
          dur: 9 + r(4) * 11,
          delay: -r(5) * 16,
          dx: (r(6) - 0.5) * 150,
          eo: 0.45 + r(7) * 0.55,
          cyan,
        };
      }),
    []
  );

  if (screen === "game") {
    return <GameCanvas audio={audio} muted={muted} onToggleMute={toggleMute} onQuitToMenu={() => setScreen("menu")} />;
  }

  return (
    <div className="grain fixed inset-0 overflow-hidden bg-[#07060c] text-[#ece3cb]">
      {/* ======= key art backdrop ======= */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/keyart.jpg"
          alt="A hooded Lanternbearer before a ruined torii gate where the ashen world and the spirit world meet"
          className="kenburns absolute inset-0 h-full w-full object-cover object-[62%_38%]"
          draggable={false}
        />
        {/* legibility gradients */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,4,10,0.92)_0%,rgba(5,4,10,0.72)_30%,rgba(5,4,10,0.28)_58%,rgba(5,4,10,0.05)_78%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,4,10,0.96)_0%,rgba(5,4,10,0.35)_26%,transparent_52%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(3,3,8,0.55)_100%)]" />
        {/* drifting fog banks */}
        <div className="fog-drift pointer-events-none absolute -left-1/4 top-[16%] h-64 w-[150%] bg-[radial-gradient(ellipse_at_center,rgba(220,214,235,0.13),transparent_70%)] blur-2xl" />
        <div className="fog-drift-slow pointer-events-none absolute -left-1/4 bottom-[8%] h-72 w-[150%] bg-[radial-gradient(ellipse_at_center,rgba(150,230,240,0.11),transparent_70%)] blur-2xl" />
        {/* rising embers */}
        {embers.map((e) => (
          <span
            key={e.id}
            className={`ember ${e.cyan ? "ember-cyan" : ""}`}
            style={{
              left: `${e.left}%`,
              width: `${e.size}px`,
              height: `${e.size}px`,
              animationDuration: `${e.dur}s`,
              animationDelay: `${e.delay}s`,
              ["--dx" as string]: `${e.dx}px`,
              ["--eo" as string]: e.eo,
            }}
          />
        ))}
      </div>

      {/* ======= mute ======= */}
      <button
        onClick={toggleMute}
        className="btn-ghost absolute right-4 top-4 z-20 rounded-full p-3 text-[#ece3cb]/85 sm:right-6 sm:top-6"
        aria-label={muted ? "Unmute" : "Mute"}
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>

      {/* ======= content ======= */}
      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-12">
        {/* top mark */}
        <div className="fade-up flex items-center gap-3" style={{ animationDelay: "0.05s" }}>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e8c872]/40 bg-black/50">
            <Moon className="h-4 w-4 text-[#e8c872]" strokeWidth={1.6} />
          </div>
          <span className="font-display text-[10px] font-semibold tracking-[0.5em] text-[#e8c872]/80 sm:text-[11px]">
            THE HOLLOW MOON SOCIETY PRESENTS
          </span>
        </div>

        {/* hero block */}
        <div className="max-w-3xl">
          <div className="fade-up flex items-center gap-3" style={{ animationDelay: "0.18s" }}>
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#e8c872]" />
            <span className="font-display text-[10px] font-medium tracking-[0.55em] text-[#ffd98a]/90 sm:text-xs">
              A TWO-WORLD MYSTERY
            </span>
          </div>

          <h1
            className="fade-up mt-3 font-display font-black leading-[0.95] tracking-tight title-gradient text-glow-gold"
            style={{ animationDelay: "0.28s", fontSize: "clamp(3.4rem, 11.5vw, 8.2rem)" }}
          >
            HOLLOW
            <br />
            MOON
          </h1>

          <p className="fade-up mt-4 max-w-md font-body text-sm font-light italic leading-relaxed text-[#ece3cb]/85 sm:text-lg" style={{ animationDelay: "0.4s" }}>
            One lantern. Two veils. A road that should not exist.
            <span className="mt-1 block text-xs not-italic text-[#ece3cb]/55 sm:text-sm">
              Guide the last Lanternbearer across the Ashen and Spirit veils, gather the lost wisps,
              and unseal the portal — before the fog remembers your name.
            </span>
          </p>

          {/* actions */}
          <div className="fade-up mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4" style={{ animationDelay: "0.52s" }}>
            <button
              onClick={begin}
              className="btn-gold group flex items-center gap-3 rounded-2xl px-6 py-4 font-display text-base font-bold tracking-[0.2em] sm:px-8 sm:text-lg"
            >
              <Play className="h-5 w-5 fill-[#241505] transition-transform duration-200 group-hover:translate-x-0.5" />
              BEGIN THE PILGRIMAGE
              <ChevronRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5" strokeWidth={2.5} />
            </button>
            <button
              onClick={() => { audio.uiClick(); setHowto(true); }}
              className="btn-ghost flex items-center gap-2.5 rounded-2xl px-5 py-4 font-display text-xs font-semibold tracking-[0.22em] text-[#ece3cb] sm:px-6 sm:text-sm"
            >
              <ScrollText className="h-5 w-5 text-[#e8c872]" strokeWidth={1.6} />
              HOW TO WALK THE VEIL
            </button>
          </div>

          {/* best + controls strip */}
          <div className="fade-up mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] text-[#ece3cb]/55 sm:mt-7 sm:text-[11px]" style={{ animationDelay: "0.64s" }}>
            {best > 0 && (
              <span className="flex items-center gap-1.5 rounded-full border border-[#e8c872]/25 bg-[#241608]/60 px-3 py-1.5 backdrop-blur-sm">
                <Trophy className="h-3.5 w-3.5 text-[#e8c872]" />
                <span className="font-display font-semibold tracking-wider text-[#ffd98a] tabular-nums">BEST — {best.toLocaleString()}</span>
              </span>
            )}
            <span className="hidden items-center gap-2 sm:flex"><span className="kbd">A</span><span className="kbd">D</span> walk</span>
            <span className="hidden items-center gap-2 sm:flex"><span className="kbd">W</span> leap</span>
            <span className="hidden items-center gap-2 sm:flex"><span className="kbd">SPACE</span> part the veil</span>
            <span className="flex items-center gap-2 sm:hidden"><Hand className="h-3.5 w-3.5" /> touch controls on screen</span>
          </div>
        </div>

        {/* bottom whisper */}
        <div className="fade-up flex items-end justify-between gap-4" style={{ animationDelay: "0.76s" }}>
          <p className="max-w-[240px] font-body text-[9px] italic leading-snug text-[#ece3cb]/40 sm:max-w-xs sm:text-[10px]">
            Each depth is crueler than the last — wider gaps, thorned slabs, and the Hollow Watchers
            that hunt through both veils.
          </p>
          <p className="hidden text-right font-body text-[9px] italic text-[#ece3cb]/35 md:block">
            sound is woven from the veil itself<br />headphones recommended
          </p>
        </div>
      </div>

      {/* ======= HOW TO PLAY ======= */}
      {howto && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#050408]/78 p-4 backdrop-blur-md" onClick={() => setHowto(false)}>
          <div
            className="panel fade-up max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-display text-[9px] font-semibold tracking-[0.5em] text-[#e8c872]/85">FIELD NOTES</div>
                <h2 className="mt-1 font-display text-xl font-bold text-[#f4ead2] sm:text-2xl">How to Walk the Veil</h2>
              </div>
              <button onClick={() => setHowto(false)} className="btn-ghost rounded-lg p-2 text-[#ece3cb]/80" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="ornament-line mt-3 w-full" />

            {/* the two veils */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#ffc873]/25 bg-[#241608]/55 p-4">
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-[#ffc873]" strokeWidth={1.7} />
                  <h3 className="font-display text-sm font-bold tracking-[0.22em] text-[#ffd98a]">THE ASHEN VEIL</h3>
                </div>
                <p className="mt-2 font-body text-[11px] leading-relaxed text-[#ece3cb]/78">
                  The world that <span className="text-[#ffd98a]">was</span> — stone, thorn and cinder-fire.
                  Ember-rimmed slabs hold your weight only here. Amber wisps burn for this veil alone.
                </p>
              </div>
              <div className="rounded-xl border border-[#8df2ff]/25 bg-[#062a30]/55 p-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#8df2ff]" strokeWidth={1.7} />
                  <h3 className="font-display text-sm font-bold tracking-[0.22em] text-[#a8fbff]">THE SPIRIT VEIL</h3>
                </div>
                <p className="mt-2 font-body text-[11px] leading-relaxed text-[#ece3cb]/78">
                  The world that <span className="text-[#a8fbff]">remained</span> — ghost-roads of the departed.
                  Cyan-rimmed slabs hold your weight only here. Spirit wisps burn for this veil alone.
                </p>
              </div>
            </div>

            {/* spacebar callout */}
            <div className="mt-3 flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
              <Eclipse className="h-5 w-5 text-[#ece3cb]/80" />
              <span className="font-body text-[11px] text-[#ece3cb]/80">Part the veil at will — but it must <em>thin</em> between turnings.</span>
              <span className="kbd">SPACE</span>
            </div>

            {/* the pilgrimage rules */}
            <ul className="mt-4 space-y-2.5 font-body text-[11px] leading-relaxed text-[#ece3cb]/82">
              <li className="flex items-start gap-2.5"><Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#ffd27a]" /><span><strong className="text-[#ffe9ad]">Gather every wisp.</strong> +100 each. White-gold wisps shine in both veils; amber and cyan wisps only for their own.</span></li>
              <li className="flex items-start gap-2.5"><Eclipse className="mt-0.5 h-4 w-4 shrink-0 text-[#e8c872]" /><span><strong className="text-[#ffe9ad]">The portal is sealed</strong> until the last wisp is yours — then it stirs, and the road downward opens.</span></li>
              <li className="flex items-start gap-2.5"><Heart className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8a7a]" /><span><strong className="text-[#ffe9ad]">Four hearts per depth.</strong> Thorns, Watchers — and the abyss beneath every slab — all claim their due. A stone lantern mid-depth remembers where you last stood.</span></li>
              <li className="flex items-start gap-2.5"><TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-[#a8fbff]" /><span><strong className="text-[#ffe9ad]">Each depth is crueler:</strong> wider gaps, more thorns, more world-locked slabs, and Watchers that hunt in both veils at once.</span></li>
              <li className="flex items-start gap-2.5"><Keyboard className="mt-0.5 h-4 w-4 shrink-0 text-[#ece3cb]/70" /><span><strong className="text-[#ffe9ad]">Keys</strong> — <span className="kbd h-5 min-w-5 text-[9px]">A</span> <span className="kbd h-5 min-w-5 text-[9px]">D</span> walk · <span className="kbd h-5 min-w-5 text-[9px]">W</span> / <span className="kbd h-5 min-w-5 text-[9px]">↑</span> leap · <span className="kbd h-5 min-w-5 text-[9px]">SPACE</span> veil · <span className="kbd h-5 min-w-5 text-[9px]">P</span> pause · <span className="kbd h-5 min-w-5 text-[9px]">M</span> mute</span></li>
              <li className="flex items-start gap-2.5"><Hand className="mt-0.5 h-4 w-4 shrink-0 text-[#ece3cb]/70" /><span><strong className="text-[#ffe9ad]">Touch</strong> — arrows walk, the great button leaps, the eclipse parts the veil. Hold left or right to run.</span></li>
            </ul>

            <button onClick={begin} className="btn-gold mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-display text-sm font-bold tracking-[0.22em]">
              <Play className="h-4 w-4 fill-[#241505]" /> BEGIN THE PILGRIMAGE
            </button>
            <p className="mt-2 text-center font-body text-[9px] italic text-[#ece3cb]/40">the fog sees you either way</p>
          </div>
        </div>
      )}
    </div>
  );
}
