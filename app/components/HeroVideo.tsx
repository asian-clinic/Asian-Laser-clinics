"use client";

import { useEffect, useRef, useState } from "react";

const CLINIC_SHORT_ID = "EA_GSF4T7Lk";
const PLAYER_TITLE = "Hair consultation with Dr. Sheik Arifa";

type HeroVideoProps = {
  videoSrc?: string;
  posterSrc?: string;
  captionsSrc?: string;
};

type StartMode = "auto" | "manual";

type YouTubePlayer = {
  setVolume(volume: number): void;
  getVolume(): number;
  isMuted(): boolean;
  unMute(): void;
  mute(): void;
  playVideo(): void;
  destroy(): void;
};

type YouTubeApi = {
  Player: new (
    element: HTMLIFrameElement,
    options: {
      events: {
        onReady(event: { target: YouTubePlayer }): void;
        onStateChange(event: { target: YouTubePlayer; data: number }): void;
        onAutoplayBlocked(event: { target: YouTubePlayer }): void;
      };
    },
  ) => YouTubePlayer;
};

let apiReady: Promise<void> | undefined;

function retrySoundOnInteraction(
  enableSound: () => boolean | void,
): () => void {
  function cleanup() {
    window.removeEventListener("click", onInteraction, true);
    window.removeEventListener("keydown", onInteraction, true);
  }

  function onInteraction(event: Event) {
    if (!event.isTrusted) return;
    if (enableSound() !== false) cleanup();
  }

  window.addEventListener("click", onInteraction, true);
  window.addEventListener("keydown", onInteraction, true);
  return cleanup;
}

function loadYouTubeApi(): Promise<void> {
  const browser = window as Window & {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  };

  if (browser.YT && typeof browser.YT.Player === "function") {
    return Promise.resolve();
  }

  if (apiReady) return apiReady;

  apiReady = new Promise<void>((resolve, reject) => {
    const previousCallback = browser.onYouTubeIframeAPIReady;

    browser.onYouTubeIframeAPIReady = () => {
      resolve();
      previousCallback?.();
    };

    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      apiReady = undefined;
      browser.onYouTubeIframeAPIReady = previousCallback;
      script.remove();
      reject(new Error("YouTube API could not load"));
    };
    document.head.appendChild(script);
  });

  return apiReady;
}

export default function HeroVideo({
  videoSrc,
  posterSrc,
  captionsSrc,
}: HeroVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const embedRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [startMode, setStartMode] = useState<StartMode | null>(null);
  const [mutedByBrowser, setMutedByBrowser] = useState(false);
  const soundOnRef = useRef<() => void>(() => {});

  const youtubeId = videoSrc
    ? videoSrc.match(
        /^https:\/\/(?:www\.)?youtube\.com\/shorts\/([\w-]{11})(?:[/?#]|$)/,
      )?.[1]
    : CLINIC_SHORT_ID;

  const poster =
    posterSrc ||
    (youtubeId
      ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
      : undefined);

  function playerIsOnScreen() {
    const el = containerRef.current;
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const visible =
      Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    return visible >= rect.height * 0.3;
  }

  useEffect(() => {
    const container = containerRef.current;
    if (!container || startMode) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!document.hidden && entry.intersectionRatio >= 0.5) {
          setStartMode((current) => current ?? "auto");
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    function checkVisibility() {
      observer.disconnect();
      if (container && !document.hidden) observer.observe(container);
    }

    const wakeEvents = [
      "scroll",
      "pointermove",
      "pointerdown",
      "touchstart",
      "keydown",
    ];
    let armed = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function arm() {
      if (armed) return;
      armed = true;
      cleanupWake();
      checkVisibility();
      document.addEventListener("visibilitychange", checkVisibility);
    }

    function cleanupWake() {
      wakeEvents.forEach((e) => window.removeEventListener(e, arm));
      window.removeEventListener("load", onLoad);
      if (timer) clearTimeout(timer);
    }

    function onLoad() {
      timer = setTimeout(arm, 4000);
    }

    wakeEvents.forEach((e) =>
      window.addEventListener(e, arm, { once: true, passive: true }),
    );
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      cleanupWake();
      observer.disconnect();
      document.removeEventListener("visibilitychange", checkVisibility);
    };
  }, [startMode]);

  useEffect(() => {
    const host = embedRef.current;
    if (!startMode || !youtubeId || !host) return;

    let disposed = false;
    let stopSoundRetry = () => {};
    let player: YouTubePlayer | undefined;
    let playerReady = false;
    let soundTurnedOn = false;

    const buildSrc = (muted: boolean) => {
      const url = new URL(
        `https://www.youtube-nocookie.com/embed/${youtubeId}`,
      );
      url.search = new URLSearchParams({
        enablejsapi: "1",
        origin: window.location.origin,
        playsinline: "1",
        controls: "1",
        autoplay: "1",
        loop: "1",
        playlist: youtubeId,
        cc_load_policy: "1",
        rel: "0",
        modestbranding: "1",
        mute: muted ? "1" : "0",
      }).toString();
      return url.toString();
    };

    const frame = document.createElement("iframe");
    frame.src = buildSrc(false);
    frame.title = PLAYER_TITLE;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.className = "h-full w-full border-0";
    host.replaceChildren(frame);

    function turnSoundOn() {
      if (disposed) return;
      soundTurnedOn = true;
      setMutedByBrowser(false);
      stopSoundRetry();
      if (player && playerReady) {
        player.unMute();
        player.setVolume(100);
        player.playVideo();
      } else {
        frame.src = buildSrc(false);
      }
    }

    soundOnRef.current = turnSoundOn;

    function fallBackToMuted(target?: YouTubePlayer) {
      if (disposed || soundTurnedOn) return;
      setMutedByBrowser(true);
      if (target) {
        target.mute();
        target.playVideo();
      } else {
        frame.src = buildSrc(true);
      }
      stopSoundRetry();
      stopSoundRetry = retrySoundOnInteraction(() => {
        if (disposed || document.hidden) return;
        if (!playerIsOnScreen()) return false;
        turnSoundOn();
      });
    }

    const events = {
      onReady({ target }: { target: YouTubePlayer }) {
        if (disposed) return;
        playerReady = true;
        target.unMute();
        target.setVolume(100);
        if (!document.hidden) target.playVideo();
      },
      onStateChange({ target, data }: { target: YouTubePlayer; data: number }) {
        if (disposed) return;
        if (data !== 1) return;
        if (!target.isMuted()) {
          target.setVolume(100);
        } else if (!soundTurnedOn) {
          fallBackToMuted(target);
        }
      },
      onAutoplayBlocked({ target }: { target: YouTubePlayer }) {
        fallBackToMuted(target);
      },
    };

    loadYouTubeApi()
      .then(() => {
        const youtube = (window as Window & { YT?: YouTubeApi }).YT;
        if (!disposed && youtube) {
          player = new youtube.Player(frame, { events });
        }
      })
      .catch(() => {
        fallBackToMuted();
      });

    return () => {
      disposed = true;
      stopSoundRetry();
      setMutedByBrowser(false);
      player?.destroy();
      frame.remove();
    };
  }, [startMode, youtubeId]);

  useEffect(() => {
    const video = videoRef.current;
    if (!startMode || youtubeId || !video) return;

    let disposed = false;
    let stopSoundRetry = () => {};

    const enable = () => {
      if (disposed) return;
      video.volume = 1;
      video.muted = false;
      video.play().catch(() => {});
      stopSoundRetry();
    };

    video.volume = 1;
    video.muted = false;
    video.play().catch((error: Error) => {
      if (disposed || error.name !== "NotAllowedError") return;
      video.muted = true;
      video.play().catch(() => {});
      stopSoundRetry = retrySoundOnInteraction(() => {
        if (disposed || document.hidden) return;
        if (!playerIsOnScreen()) return false;
        enable();
      });
    });

    return () => {
      disposed = true;
      stopSoundRetry();
    };
  }, [startMode, youtubeId, videoSrc]);

  return (
    <div className="w-full rounded-2xl bg-[linear-gradient(135deg,#facc15_0%,#73571c_30%,#27272a_60%,#eab308_100%)] p-px shadow-[0_16px_48px_-28px_rgba(250,204,21,0.35)] focus-within:ring-2 focus-within:ring-yellow-400/60 focus-within:ring-offset-4 focus-within:ring-offset-black">
      <div
        ref={containerRef}
        className="relative aspect-[9/16] w-full overflow-hidden rounded-[calc(1rem-1px)] bg-black"
      >
        {startMode === null ? (
          <button
            type="button"
            onClick={() => setStartMode("manual")}
            aria-label={`Play ${PLAYER_TITLE}`}
            className="absolute inset-0 grid w-full cursor-pointer place-items-center bg-zinc-900 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-yellow-400"
          >
            {poster && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={poster}
                alt=""
                width={480}
                height={360}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <span
              aria-hidden="true"
              className="relative grid size-14 place-items-center rounded-full bg-yellow-400 text-xl text-black"
            >
              ▶
            </span>
          </button>
        ) : youtubeId ? (
          <>
            <div ref={embedRef} className="absolute inset-0" />
            {mutedByBrowser && (
              <button
                type="button"
                onClick={() => soundOnRef.current()}
                aria-label="Turn sound on"
                className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-yellow-400"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-black/60 text-white ring-1 ring-white/30 backdrop-blur"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="currentColor"
                  >
                    <path d="M3 9v6h4l5 5V4L7 9H3Zm13.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4-2.7-2.7Z" />
                  </svg>
                </span>
              </button>
            )}
          </>
        ) : (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={poster}
            playsInline
            loop
            controls
            aria-label={PLAYER_TITLE}
            className="absolute inset-0 h-full w-full object-cover"
            onLoadedMetadata={(event) => {
              for (const track of Array.from(event.currentTarget.textTracks)) {
                track.mode = "showing";
              }
            }}
          >
            {captionsSrc && (
              <track
                kind="captions"
                src={captionsSrc}
                srcLang="ta"
                label="Tamil"
                default
              />
            )}
          </video>
        )}
      </div>
    </div>
  );
}
