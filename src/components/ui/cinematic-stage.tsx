"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const FRAME_COUNT = 144;

export function MaskedWords({ text }: { text: string }) {
  return <span className="cine-words" aria-hidden="true">{text.split(/\s+/).map((word, index) => <span className="cine-word-mask" key={index}><span data-rise-word>{word}</span></span>)}</span>;
}

type StageProps = {
  images: readonly string[];
  sceneNames: readonly string[];
  children: ReactNode;
  variant: "portfolio" | "company";
};

/** Lightweight 144-frame canvas image sequence: scene transforms are computed
 * at render time, rather than downloading hundreds of near-identical images. */
export function CinematicStage({ images, sceneNames, children, variant }: StageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sceneLabel = useRef<HTMLSpanElement>(null);
  const progressBar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = stage.current;
    const surface = canvas.current;
    if (!root || !surface) return;
    const ctx = surface.getContext("2d");
    if (!ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastFrame = 0;
    let cleanupMotion = () => {};
    let disposed = false;
    const sources = images.map(src => {
      const image = new window.Image();
      image.decoding = "async";
      image.onload = () => { if (!disposed) drawFrame(lastFrame); };
      image.src = src;
      return image;
    });
    const subjects = Array.from(root.querySelectorAll<HTMLElement>("[data-sequence-subject]"));
    const ready = (img: HTMLImageElement) => img.complete && img.naturalWidth > 0;

    function drawCover(img: HTMLImageElement, zoom: number, position: number, alpha: number) {
      if (!ctx || !surface || !ready(img)) return;
      const w = surface.width, h = surface.height;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom;
      const iw = img.naturalWidth * scale, ih = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (w - iw) * position, (h - ih) * .5, iw, ih);
      ctx.globalAlpha = 1;
    }

    function drawFrame(frame: number) {
      if (!ctx || !surface) return;
      lastFrame = frame;
      const progress = frame / (FRAME_COUNT - 1);
      const step = progress * (sources.length - 0.001);
      const index = Math.min(sources.length - 1, Math.floor(step));
      const fraction = step - index;
      const fade = index < sources.length - 1 ? Math.max(0, (fraction - .71) / .29) : 0;
      ctx.clearRect(0, 0, surface.width, surface.height);
      const current = sources[index];
      const next = sources[index + 1];
      if (ready(current)) drawCover(current, 1.04 + fraction * .09, .44 + fraction * .12, 1);
      else if (ready(sources[0])) drawCover(sources[0], 1.04, .5, 1);
      if (next && ready(next) && fade > 0) drawCover(next, 1.04, .44, fade);

      if (subjects.length > 1) {
        subjects.forEach((el, i) => {
          const visible = i === index ? 1 - fade : i === index + 1 ? fade : 0;
          el.style.opacity = String(visible);
          el.style.transform = `translate3d(0,${(i === index ? fraction : 0) * -2.5}%,0) scale(${1 + (i === index ? fraction : 0) * .055})`;
        });
      }
      if (sceneLabel.current) sceneLabel.current.textContent = sceneNames[fade > .5 ? index + 1 : index] || sceneNames[0];
      if (progressBar.current) progressBar.current.style.transform = `scaleX(${Math.max(.04, progress)})`;
    }

    function resize() {
      if (!surface) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      const w = Math.max(1, Math.round(surface.clientWidth * dpr));
      const h = Math.max(1, Math.round(surface.clientHeight * dpr));
      if (surface.width !== w || surface.height !== h) {
        surface.width = w; surface.height = h;
      }
      drawFrame(lastFrame);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    resize();

    const initializeMotion = () => {
      cleanupMotion();
      drawFrame(0);
      if (motion.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, anchors: { offset: -72 } });
      const tick = (time: number) => lenis.raf(time * 1000);
      const scrollUpdate = () => ScrollTrigger.update();
      lenis.on("scroll", scrollUpdate);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 900px) and (min-height: 650px)", mobile: "(max-width: 899px), (max-height: 649px)" }, context => {
        const desktop = !!context.conditions?.desktop;
        const frame = { index: 0 };
        const trigger = {
          trigger: root, start: "top top",
          end: desktop ? () => "+=" + Math.round(window.innerHeight * 1.18) : "bottom top",
          scrub: true as const, pin: desktop, invalidateOnRefresh: true,
          anticipatePin: desktop ? 1 : 0,
        };
        const tl = gsap.timeline({ scrollTrigger: trigger });
        tl.to(frame, { index: FRAME_COUNT - 1, ease: "none", duration: 1, onUpdate: () => drawFrame(Math.round(frame.index)) }, 0);
        if (desktop) {
          tl.to(root.querySelectorAll("[data-sequence-title]"), { yPercent: -9, ease: "none", duration: 1 }, 0);
          tl.to(root.querySelectorAll("[data-sequence-parallax]"), { yPercent: 6, scale: 1.07, ease: "none", duration: 1 }, 0);
        }
        gsap.from(root.querySelectorAll("[data-rise-word]"), { yPercent: 114, duration: .92, stagger: .06, ease: "power3.out", delay: .42 });
      });

      // Move only the inner button; hit area stays stable under the pointer.
      const magneticCleanup: Array<() => void> = [];
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach(button => {
          const inner = button.querySelector<HTMLElement>("[data-magnetic-inner]");
          if (!inner) return;
          const x = gsap.quickTo(inner, "x", { duration: .32, ease: "power3.out" });
          const y = gsap.quickTo(inner, "y", { duration: .32, ease: "power3.out" });
          const move = (event: PointerEvent) => {
            const r = button.getBoundingClientRect();
            x((event.clientX - r.left - r.width / 2) * .23);
            y((event.clientY - r.top - r.height / 2) * .28);
          };
          const reset = () => { x(0); y(0); };
          button.addEventListener("pointermove", move);
          button.addEventListener("pointerleave", reset);
          button.addEventListener("blur", reset);
          magneticCleanup.push(() => {
            button.removeEventListener("pointermove", move);
            button.removeEventListener("pointerleave", reset);
            button.removeEventListener("blur", reset);
            gsap.killTweensOf(inner);
            gsap.set(inner, { clearProps: "transform" });
          });
        });
      }
      cleanupMotion = () => {
        mm.revert();
        magneticCleanup.forEach(fn => fn());
        gsap.ticker.remove(tick);
        lenis.off("scroll", scrollUpdate);
        lenis.destroy();
      };
      ScrollTrigger.refresh();
    };

    initializeMotion();
    motion.addEventListener("change", initializeMotion);
    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener("change", initializeMotion);
      sources.forEach(img => { img.onload = null; });
      cleanupMotion();
    };
  }, [images, sceneNames]);

  return (
    <div ref={stage} className={`cine-stage cine-stage--${variant}`}>
      <canvas ref={canvas} className="cine-sequence" aria-hidden="true" />
      <div className="cine-overlay" aria-hidden="true" />
      <div className="cine-content">{children}</div>
      <div className="cine-scroll-cue" aria-hidden="true">
        <span className="cine-scroll-arrow">↓</span>
        <span>Scroll to explore</span>
        <span className="cine-progress"><span ref={progressBar} /></span>
        <span ref={sceneLabel}>{sceneNames[0]}</span>
      </div>
    </div>
  );
}
