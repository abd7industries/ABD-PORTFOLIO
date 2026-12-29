import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AboutMeModal } from './AboutMeModal';
import { SectionTraces } from './SectionTraces';

const INTRO_VIDEO_SRC = '/assets/aistudio/me_video_e835ff17.mp4';
const INTRO_PHOTO_SRC =
  '/assets/aistudio/Dressing_man_in_grey_blazer_22cb07e5_cdff3ea7.png';

export function IntroVideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [soundActivated, setSoundActivated] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  // Refs mirror state for IntersectionObserver without re-subscribing
  const userPausedRef = useRef(false);
  const soundActivatedRef = useRef(false);
  const hasEndedRef = useRef(false);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    soundActivatedRef.current = soundActivated;
  }, [soundActivated]);

  useEffect(() => {
    hasEndedRef.current = hasEnded;
  }, [hasEnded]);

  // Autoplay muted when scrolled into view; pause when leaving view
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (userPausedRef.current) {
              return;
            }
            if (soundActivatedRef.current && hasEndedRef.current) {
              return;
            }
            if (!soundActivatedRef.current) {
              video.muted = true;
              setIsMuted(true);
              video.loop = true;
            }
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise
                .then(() => setIsPlaying(true))
                .catch(() => setIsPlaying(false));
            }
          } else {
            if (!video.paused) {
              video.pause();
            }
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleTapForSound = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    setSoundActivated(true);
    soundActivatedRef.current = true;
    setUserPaused(false);
    userPausedRef.current = false;
    setHasEnded(false);
    hasEndedRef.current = false;

    video.loop = false;
    video.currentTime = 0;
    video.muted = false;
    setIsMuted(false);

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (video.paused || video.ended) {
      if (video.ended) {
        video.currentTime = 0;
        setHasEnded(false);
        hasEndedRef.current = false;
      }
      setUserPaused(false);
      userPausedRef.current = false;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
      setIsPlaying(false);
      setUserPaused(true);
      userPausedRef.current = true;
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && !soundActivatedRef.current) {
      setSoundActivated(true);
      soundActivatedRef.current = true;
      video.loop = false;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="intro"
      aria-label="Introduction video and profile"
      className="relative overflow-hidden border-b border-[#1E3354] bg-[#0C1628]"
    >
      <SectionTraces variant="split" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-14 sm:px-6 md:px-10 md:py-20">
        {/* Side-by-side on desktop, stacked on mobile */}
        <div className="grid w-full max-w-5xl grid-cols-1 items-stretch gap-8 md:grid-cols-12">
          {/* Intro video frame */}
          <div className="relative flex md:col-span-7 lg:col-span-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.16)_0%,rgba(20,184,166,0.09)_50%,transparent_76%)] blur-xl"
            />

            <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#22D3EE]/35 bg-[#080F1D] shadow-[0_0_46px_-10px_rgba(34,211,238,0.36),0_18px_40px_-24px_rgba(2,8,23,0.9)]">
              {!videoError ? (
                <div className="relative flex flex-1 w-full items-center justify-center bg-[#060C18]">
                  <video
                    ref={videoRef}
                    src={INTRO_VIDEO_SRC}
                    muted={isMuted}
                    loop={!soundActivated}
                    playsInline
                    preload="metadata"
                    aria-label="Abdullah introduction video"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => {
                      setIsPlaying(false);
                      setHasEnded(true);
                      hasEndedRef.current = true;
                    }}
                    onError={() => setVideoError(true)}
                    className="block max-h-[68vh] w-full object-contain"
                  />

                  {!soundActivated && (
                    <button
                      type="button"
                      onClick={handleTapForSound}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex min-h-[44px] items-center gap-2 rounded-full accent-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-4px_rgba(34,211,238,0.65)] ring-1 ring-[#67E8F9]/50 transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
                    >
                      <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Tap for sound</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex aspect-video w-full items-center justify-center bg-[#0A1120] p-8 text-center text-sm text-[#94A3B8]">
                  Intro video could not be loaded.
                </div>
              )}

              {/* Integrated minimal controls bar */}
              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#1E3354] bg-[#0B1527]/95 px-4 py-2.5 sm:px-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#243B61] bg-[#122038] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        <span>{hasEnded ? 'Replay' : 'Play'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#243B61] bg-[#122038] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                        <span>Unmute</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                        <span>Mute</span>
                      </>
                    )}
                  </button>
                </div>

                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE] solder-dot"
                />
              </div>
            </div>
          </div>

          {/* Side photo card matching video frame style & cyan glow */}
          <div className="relative flex md:col-span-5 lg:col-span-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.16)_0%,rgba(20,184,166,0.09)_50%,transparent_76%)] blur-xl"
            />

            <button
              type="button"
              onClick={() => setAboutModalOpen(true)}
              aria-label="Tap to know more about me"
              className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#22D3EE]/35 bg-[#080F1D] text-left shadow-[0_0_46px_-10px_rgba(34,211,238,0.36),0_18px_40px_-24px_rgba(2,8,23,0.9)] transition-all duration-200 hover:border-[#22D3EE]/70 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            >
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#0A1120] md:aspect-auto md:min-h-0">
                {!photoError ? (
                  <img
                    src={INTRO_PHOTO_SRC}
                    alt="Abdullah in a grey blazer"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-[72%_28%] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#122038] text-4xl font-display font-semibold text-white">
                    A
                  </div>
                )}
              </div>

              <div className="flex min-h-[60px] w-full shrink-0 items-center justify-between gap-3 border-t border-[#1E3354] bg-[#0B1527]/95 px-4 py-2.5 sm:px-5">
                <span className="text-xs font-medium text-[#E2E8F0] transition-colors group-hover:text-[#67E8F9] sm:text-sm">
                  Tap to know more about me
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#22D3EE] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </button>
          </div>
        </div>

        {/* Scroll cue below video & photo */}
        <a
          href="#about"
          className="mt-8 inline-flex min-h-[44px] flex-col items-center gap-1.5 text-xs font-medium tracking-[0.02em] text-[#94A3B8] transition-colors hover:text-[#67E8F9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE]"
        >
          <span>Scroll to know more</span>
          <ArrowDown className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
        </a>
      </div>

      <AboutMeModal
        open={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
      />
    </section>
  );
}
