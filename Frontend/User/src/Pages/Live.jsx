import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Check, HeartHandshake, Maximize, Play, Share2, Volume2, VolumeX } from "lucide-react";
import { watchStream } from "../utils/liveStream";

const CAMERA = "https://api.shriambikaniketantrust.org/camera/whep";
const iconBtn = "grid h-11 w-11 place-items-center rounded-xl border border-white/25 text-white transition-colors hover:bg-white/10";

// One screen, no scrolling: the darshan takes all the space between the title and the two buttons.
const Live = () => {
  const { t } = useTranslation();
  const video = useRef(null);
  const [status, setStatus] = useState("connecting"); // connecting | offline | playing | paused
  const [hasSound, setHasSound] = useState(false);
  const [copied, setCopied] = useState(false);
  const [muted, setMuted] = useState(true); // browsers only start a video by themselves when it is silent

  useEffect(() => {
    const v = video.current;
    const play = () => v.play().catch(() => setStatus("paused")); // e.g. iPhone Low Power Mode: show the play button
    const stop = watchStream(CAMERA, {
      onStream: (stream) => {
        setHasSound(stream.getAudioTracks().length > 0);
        if (v.srcObject !== stream) v.srcObject = stream;
        play();
      },
      onDown: () => setStatus("offline"),
    });
    const onFullscreen = () => (v.controls = document.fullscreenElement === v);
    // iPhone pauses the video just after its full screen closes, so wait for that and start it again
    const resume = () => setTimeout(play, 600);
    v.addEventListener("webkitendfullscreen", resume);
    document.addEventListener("fullscreenchange", onFullscreen);
    // Safari tints its status bar and toolbar from the body colour; the site's light grey clashed with this dark page
    document.body.style.backgroundColor = "var(--color-ink)";
    // Name, icon and start page for the browser's own "Add to Home Screen"; only here, because it opens /live
    const manifest = Object.assign(document.createElement("link"), { rel: "manifest", href: "/live-manifest.json" });
    document.head.append(manifest);
    return () => {
      stop();
      v.removeEventListener("webkitendfullscreen", resume);
      document.removeEventListener("fullscreenchange", onFullscreen);
      document.body.style.backgroundColor = "";
      manifest.remove();
    };
  }, []);

  const fullScreen = () => {
    const v = video.current;
    if (!v.requestFullscreen) return v.webkitEnterFullscreen?.(); // iPhone
    v.requestFullscreen()
      .then(() => screen.orientation?.lock?.("landscape"))
      .catch(() => {});
  };

  // Opens the device's own share drawer (iOS, Android, desktop).
  const share = async () => {
    const url = `${window.location.origin}/live`;
    try {
      return await navigator.share({ title: `${t("ui.liveDarshan")} | ${t("contactPage.trustName")}`, url });
    } catch (e) {
      if (e.name === "AbortError") return; // closed without sharing
    }
    // Browsers without a drawer (Firefox on desktop, any http:// address): copy the link.
    // execCommand because the newer clipboard API is missing on http:// too.
    const box = Object.assign(document.createElement("textarea"), { value: url, readOnly: true });
    box.style.position = "fixed";
    document.body.append(box);
    box.select();
    const ok = document.execCommand("copy");
    box.remove();
    if (!ok) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-ink text-white">
      <header className="mx-auto grid h-[4.5rem] w-full max-w-7xl shrink-0 grid-cols-[2.75rem_1fr_2.75rem] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label={t("header.home")} className={iconBtn}>
          <ArrowLeft size={20} aria-hidden="true" />
        </Link>
        <div className="flex min-w-0 items-center justify-center gap-3">
          <img src="/Ambikaniketanlogo.png" alt="" className="h-10 w-10 shrink-0 object-contain" />
          <h1 className="flex items-center gap-2 text-lg font-extrabold whitespace-nowrap !text-white">
            {status === "playing" && (
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
              </span>
            )}
            {t("ui.liveDarshan")}
          </h1>
        </div>
        <button type="button" onClick={share} aria-label={t("ui.livePage.share")} className={iconBtn}>
          {copied ? <Check size={20} aria-hidden="true" /> : <Share2 size={20} aria-hidden="true" />}
        </button>
        <span role="status" className={copied ? "fixed inset-x-0 bottom-24 z-50 mx-auto w-fit rounded-full bg-white px-4 py-2 text-sm font-bold text-ink" : "sr-only"}>
          {copied && t("ui.livePage.linkCopied")}
        </span>
      </header>

      {/* Upright: the picture fills the height and its sides are cropped, centred on Maa Ambika (55%, as she sits slightly
          right of the camera's centre). Wide: the whole picture. A phone turned sideways: the picture fills the screen. */}
      <div className="relative min-h-0 flex-1 bg-ink [container-type:size] phone-wide:fixed phone-wide:inset-0 phone-wide:z-[70]">
        <video
          ref={video}
          autoPlay
          playsInline
          muted={muted}
          aria-label={t("ui.liveDarshan")}
          onPlaying={() => setStatus("playing")}
          onPause={() => setStatus("paused")}
          className="h-full w-full object-cover object-[55%_50%] landscape:mx-auto landscape:aspect-video landscape:w-auto landscape:max-w-full landscape:rounded-[1.5rem] landscape:object-contain phone-wide:rounded-none [&:fullscreen]:rounded-none [&:fullscreen]:object-contain"
        />
        {(status === "connecting" || status === "offline") && (
          <p role="status" className="absolute inset-0 grid place-items-center bg-ink px-8 text-center font-semibold text-balance text-white/80">
            {t(`ui.livePage.${status}`)}
          </p>
        )}
        {status === "paused" && (
          <button type="button" onClick={() => video.current.play()} aria-label={t("ui.livePage.play")} className="absolute inset-0 m-auto grid h-20 w-20 place-items-center rounded-full bg-ink/80 text-white">
            <Play size={32} fill="currentColor" aria-hidden="true" />
          </button>
        )}
        {hasSound && (
          <button type="button" onClick={() => setMuted(!muted)} aria-pressed={!muted} aria-label={t("ui.livePage.sound")} className={`${iconBtn} absolute right-4 bottom-4 landscape:right-[max(1rem,calc(50cqw-88.9cqh+1rem))] bg-ink/80 hover:bg-ink`}>
            {muted ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
          </button>
        )}
      </div>

      <div className="mx-auto grid w-full max-w-md shrink-0 grid-cols-2 gap-3 px-4 pt-4 pb-5">
        <button type="button" onClick={fullScreen} className="btn btn-ghost-light px-3">
          <Maximize size={18} aria-hidden="true" /> {t("ui.livePage.fullScreen")}
        </button>
        <Link to="/donation" className="btn btn-primary px-3 shadow-[0_5px_0_var(--color-maroon)]">
          <HeartHandshake size={18} aria-hidden="true" /> {t("ui.donateNow")}
        </Link>
      </div>
    </main>
  );
};

export default Live;
