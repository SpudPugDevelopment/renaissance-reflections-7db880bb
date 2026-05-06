import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { getDailyVerse } from "@/lib/verses";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WTF Bible Verses — Your Daily Dose of Sacred Chaos" },
      {
        name: "description",
        content:
          "A once-a-day dispatch of the most unhinged, inappropriate, and gloriously out-of-step verses from the Bible — set against renaissance art.",
      },
      { property: "og:title", content: "WTF Bible Verses" },
      {
        property: "og:description",
        content: "Your daily verse of sacred chaos, framed in renaissance oil.",
      },
    ],
  }),
  component: Index,
});

function useCountdownToMidnight() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const tomorrow = new Date(now);
  tomorrow.setUTCHours(24, 0, 0, 0);
  const diff = Math.max(0, tomorrow.getTime() - now.getTime());
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function Index() {
  const { verse, dayKey } = useMemo(() => getDailyVerse(), []);
  const countdown = useCountdownToMidnight();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const seenKey = `wtf-seen-${dayKey}`;
    if (typeof window !== "undefined" && window.localStorage.getItem(seenKey)) {
      setRevealed(true);
    }
  }, [dayKey]);

  const reveal = () => {
    setRevealed(true);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(`wtf-seen-${dayKey}`, "1");
    }
  };

  const longDate = new Date(dayKey).toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Backdrop art */}
      <div className="absolute inset-0">
        <img
          src={verse.art}
          alt=""
          aria-hidden
          width={1536}
          height={1024}
          className="h-full w-full object-cover scale-110 blur-[2px]"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 gradient-vignette" />
        <div className="absolute inset-0 grain" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-6 md:px-12">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full gradient-gold shadow-glow animate-ember" />
            <div>
              <p className="font-display text-xs tracking-[0.3em] text-gold">WTF</p>
              <p className="font-display text-xs tracking-[0.25em] text-foreground/70">
                BIBLE VERSES
              </p>
            </div>
          </div>
          <p className="hidden font-serif-verse text-sm italic text-foreground/60 md:block">
            {longDate}
          </p>
        </header>

        {/* Verse stage */}
        <section className="flex flex-1 items-center justify-center px-6 pb-16 pt-8 md:px-12">
          <article className="relative w-full max-w-3xl">
            <div className="relative overflow-hidden rounded-sm border border-[color:var(--gold)]/30 bg-card/40 p-8 shadow-cathedral backdrop-blur-md md:p-14">
              {/* Ornate corners */}
              <CornerOrnaments />

              <p className="text-center font-display text-[10px] tracking-[0.5em] text-gold/80">
                ✦ TODAY'S DISPATCH ✦
              </p>

              {!revealed ? (
                <div className="mt-10 flex flex-col items-center gap-8 py-10">
                  <p className="max-w-md text-center font-serif-verse text-lg italic text-foreground/80">
                    A new verse has been chosen from the depths of scripture.
                    Brace yourself.
                  </p>
                  <button
                    onClick={reveal}
                    className="group relative overflow-hidden rounded-sm border border-[color:var(--gold)]/60 bg-transparent px-10 py-4 font-display text-xs tracking-[0.4em] text-gold transition-all duration-500 hover:bg-[color:var(--gold)] hover:text-ink hover:shadow-glow"
                  >
                    <span className="relative z-10">REVEAL THE WORD</span>
                  </button>
                </div>
              ) : (
                <div className="mt-10 animate-fade-up">
                  <blockquote className="text-center font-serif-verse text-2xl leading-relaxed text-foreground md:text-4xl md:leading-snug">
                    <span className="float-left mr-3 font-display text-6xl leading-none text-gold-gradient md:text-7xl">
                      “
                    </span>
                    {verse.text}
                    <span className="font-display text-3xl text-gold-gradient">”</span>
                  </blockquote>

                  <div className="mt-10 flex flex-col items-center gap-2">
                    <div className="h-px w-24 bg-[color:var(--gold)]/40" />
                    <p className="font-display text-sm tracking-[0.3em] text-gold">
                      — {verse.reference}
                    </p>
                  </div>

                  <p className="mx-auto mt-8 max-w-xl text-center font-serif-verse text-base italic text-foreground/60 md:text-lg">
                    {verse.context}
                  </p>

                  <div className="mt-12 flex flex-col items-center gap-3 border-t border-[color:var(--gold)]/20 pt-8">
                    <p className="font-display text-[10px] tracking-[0.4em] text-foreground/50">
                      NEXT VERSE IN
                    </p>
                    <p className="font-display text-2xl tracking-[0.2em] text-gold tabular-nums">
                      {countdown}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <p className="mt-6 text-center font-serif-verse text-xs italic text-foreground/40">
              The text is real. The Bible is wild. Discretion advised.
            </p>
          </article>
        </section>

        <footer className="px-6 pb-6 text-center font-display text-[10px] tracking-[0.3em] text-foreground/40 md:px-12">
          ✦ DAILY SCRIPTURE FROM THE WEIRDER PAGES ✦
        </footer>
      </div>
    </main>
  );
}

function CornerOrnaments() {
  const cls =
    "pointer-events-none absolute h-6 w-6 border-[color:var(--gold)]/60";
  return (
    <>
      <div className={`${cls} left-3 top-3 border-l border-t`} />
      <div className={`${cls} right-3 top-3 border-r border-t`} />
      <div className={`${cls} bottom-3 left-3 border-b border-l`} />
      <div className={`${cls} bottom-3 right-3 border-b border-r`} />
    </>
  );
}
