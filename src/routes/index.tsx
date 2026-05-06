import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Bell, BellRing, MessageCircle, Share2 } from "lucide-react";
import { getDailyVerse, getOrCreateUserId } from "@/lib/verses";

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
  const [userId, setUserId] = useState<string>("anon");
  useEffect(() => setUserId(getOrCreateUserId()), []);

  const { verse, dayKey } = useMemo(() => getDailyVerse(userId), [userId]);
  const countdown = useCountdownToMidnight();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.localStorage.getItem(`wtf-seen-${dayKey}`)) setRevealed(true);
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
      <div className="absolute inset-0">
        <img
          key={verse.art}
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
          <div className="flex items-center gap-4">
            <p className="hidden font-serif-verse text-sm italic text-foreground/60 md:block">
              {longDate}
            </p>
            <ReminderButton />
          </div>
        </header>

        <section className="flex flex-1 items-center justify-center px-6 pb-16 pt-8 md:px-12">
          <article className="relative w-full max-w-3xl">
            <div className="relative overflow-hidden rounded-sm border border-[color:var(--gold)]/30 bg-card/40 p-8 shadow-cathedral backdrop-blur-md md:p-14">
              <CornerOrnaments />

              <p className="text-center font-display text-[10px] tracking-[0.5em] text-gold/80">
                ✦ TODAY'S DISPATCH ✦
              </p>

              {!revealed ? (
                <div className="mt-10 flex flex-col items-center gap-8 py-10">
                  <p className="max-w-md text-center font-serif-verse text-lg italic text-foreground/80">
                    A new verse has been chosen for you from the depths of scripture.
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

                  <ShareRow
                    text={`"${verse.text}" — ${verse.reference}`}
                  />

                  <div className="mt-10 flex flex-col items-center gap-3 border-t border-[color:var(--gold)]/20 pt-8">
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

function ShareRow({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "https://wtfbibleverses.app";
  const fullText = `${text}\n\nvia WTF Bible Verses`;

  const tweet = `https://twitter.com/intent/tweet?text=${encodeURIComponent(fullText)}&url=${encodeURIComponent(url)}`;
  const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(fullText)}`;
  const sms = `sms:?&body=${encodeURIComponent(`${fullText} ${url}`)}`;

  const nativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "WTF Bible Verses", text: fullText, url });
        return;
      } catch {/* user cancelled */}
    }
    try {
      await navigator.clipboard.writeText(`${fullText} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {/* noop */}
  };

  return (
    <div className="mt-10 flex flex-col items-center gap-4">
      <p className="font-display text-[10px] tracking-[0.4em] text-foreground/50">
        ✦ SPREAD THE GOSPEL ✦
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ShareLink href={sms} label="Message" icon={<MessageCircle className="h-4 w-4" />} />
        <ShareLink href={fb} label="Facebook" icon={<FbIcon />} external />
        <ShareLink href={tweet} label="X" icon={<XIcon />} external />
        <button
          onClick={nativeShare}
          className="inline-flex items-center gap-2 rounded-sm border border-[color:var(--gold)]/40 bg-transparent px-4 py-2 font-display text-[10px] tracking-[0.3em] text-gold/90 transition-all hover:border-[color:var(--gold)] hover:text-gold hover:shadow-glow"
        >
          <Share2 className="h-4 w-4" />
          {copied ? "COPIED" : "SHARE"}
        </button>
      </div>
    </div>
  );
}

function ShareLink({
  href,
  label,
  icon,
  external,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-2 rounded-sm border border-[color:var(--gold)]/40 bg-transparent px-4 py-2 font-display text-[10px] tracking-[0.3em] text-gold/90 transition-all hover:border-[color:var(--gold)] hover:text-gold hover:shadow-glow"
    >
      {icon}
      {label.toUpperCase()}
    </a>
  );
}

function FbIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.6-1.6h1.6V4.2c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.6H7.6V14h2.7v8h3.2z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M18.244 2H21l-6.52 7.45L22 22h-6.94l-4.54-5.94L5.3 22H2.54l6.97-7.97L2 2h7.1l4.1 5.42L18.244 2zm-2.43 18h1.86L7.27 4H5.3l10.514 16z" />
    </svg>
  );
}

const REMINDER_KEY = "wtf-reminder-on";
const REMINDER_LAST_KEY = "wtf-reminder-last";

function ReminderButton() {
  const [enabled, setEnabled] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    setSupported(true);
    setEnabled(
      window.localStorage.getItem(REMINDER_KEY) === "1" &&
        Notification.permission === "granted",
    );
  }, []);

  // Local daily check while the tab is open
  useEffect(() => {
    if (!enabled) return;
    const tick = () => {
      const today = new Date().toISOString().slice(0, 10);
      const last = window.localStorage.getItem(REMINDER_LAST_KEY);
      if (last !== today && Notification.permission === "granted") {
        new Notification("📜 Today's WTF Bible Verse", {
          body: "Your daily dose of sacred chaos is ready. Tap to reveal.",
        });
        window.localStorage.setItem(REMINDER_LAST_KEY, today);
      }
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [enabled]);

  const toggle = async () => {
    if (!supported) {
      alert("Daily reminders aren't supported in this browser.");
      return;
    }
    if (enabled) {
      window.localStorage.removeItem(REMINDER_KEY);
      setEnabled(false);
      return;
    }
    const perm =
      Notification.permission === "granted"
        ? "granted"
        : await Notification.requestPermission();
    if (perm === "granted") {
      window.localStorage.setItem(REMINDER_KEY, "1");
      setEnabled(true);
      new Notification("🔔 Daily reminder set", {
        body: "We'll nudge you each day with a fresh WTF verse.",
      });
    }
  };

  return (
    <button
      onClick={toggle}
      title={enabled ? "Daily reminder on" : "Enable daily reminder"}
      className="inline-flex items-center gap-2 rounded-sm border border-[color:var(--gold)]/40 bg-transparent px-3 py-2 font-display text-[10px] tracking-[0.3em] text-gold/90 transition-all hover:border-[color:var(--gold)] hover:text-gold hover:shadow-glow"
    >
      {enabled ? (
        <BellRing className="h-4 w-4 animate-ember" />
      ) : (
        <Bell className="h-4 w-4" />
      )}
      <span className="hidden sm:inline">{enabled ? "REMINDER ON" : "REMIND ME"}</span>
    </button>
  );
}

function CornerOrnaments() {
  const cls = "pointer-events-none absolute h-6 w-6 border-[color:var(--gold)]/60";
  return (
    <>
      <div className={`${cls} left-3 top-3 border-l border-t`} />
      <div className={`${cls} right-3 top-3 border-r border-t`} />
      <div className={`${cls} bottom-3 left-3 border-b border-l`} />
      <div className={`${cls} bottom-3 right-3 border-b border-r`} />
    </>
  );
}
