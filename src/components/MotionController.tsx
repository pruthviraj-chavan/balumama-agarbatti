"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/components/LanguageProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MotionController({
  children,
}: {
  children: React.ReactNode;
}) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const { mode } = useLanguage();

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      gsap.defaults({ ease: "power3.out", duration: 0.75 });

      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        anchors: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const tickerCallback = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);

      // 1. Top reading scroll progress bar
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.body,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.25,
            },
          }
        );
      }

      // 2. Above-the-fold hero smooth entrance (without ever hiding via CSS)
      const heroItems = root.querySelectorAll<HTMLElement>("[data-hero-stagger]");
      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { y: 18, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }

      // 3. Safe on-enter scroll choreography (elements stay visible by default;
      //    animate gently when entering viewport and settle immediately if scrolled past)
      const triggerReveal = (
        el: HTMLElement,
        delay = 0,
        fromY = 26,
        fromScale = 1
      ) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          gsap.set(el, { y: 0, scale: 1, opacity: 1, clearProps: "all" });
          return;
        }

        let played = false;
        const playIn = () => {
          if (played) return;
          played = true;
          gsap.fromTo(
            el,
            { y: fromY, scale: fromScale, opacity: 0.25 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.7,
              delay,
              ease: "power3.out",
              overwrite: "auto",
              clearProps: "transform,opacity",
            }
          );
        };

        const settleNow = () => {
          if (played) return;
          played = true;
          gsap.set(el, {
            y: 0,
            scale: 1,
            opacity: 1,
            clearProps: "transform,opacity",
          });
        };

        ScrollTrigger.create({
          trigger: el,
          start: "top 95%",
          end: "bottom top",
          onEnter: playIn,
          onEnterBack: settleNow,
          onLeave: settleNow,
        });
      };

      gsap.utils
        .toArray<HTMLElement>("[data-motion-text]", root)
        .forEach((el) => triggerReveal(el, 0, 20, 1));

      gsap.utils
        .toArray<HTMLElement>("[data-reveal]", root)
        .forEach((el) => triggerReveal(el, 0, 24, 1));

      gsap.utils
        .toArray<HTMLElement>("[data-reveal-group]", root)
        .forEach((group) => {
          const items = Array.from(
            group.querySelectorAll<HTMLElement>("[data-reveal-item]")
          );
          if (!items.length) return;
          const rect = group.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.92) {
            gsap.set(items, { y: 0, opacity: 1, clearProps: "all" });
            return;
          }

          let played = false;
          const playGroup = () => {
            if (played) return;
            played = true;
            gsap.fromTo(
              items,
              { y: 26, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.065,
                ease: "power3.out",
                overwrite: "auto",
                clearProps: "transform,opacity",
              }
            );
          };
          const settleGroup = () => {
            if (played) return;
            played = true;
            gsap.set(items, {
              y: 0,
              opacity: 1,
              clearProps: "transform,opacity",
            });
          };

          ScrollTrigger.create({
            trigger: group,
            start: "top 95%",
            end: "bottom top",
            onEnter: playGroup,
            onEnterBack: settleGroup,
            onLeave: settleGroup,
          });
        });

      // 4. Image soft zoom reveal (never hides image behind clip-path traps)
      gsap.utils
        .toArray<HTMLElement>("[data-image-reveal]", root)
        .forEach((figure) => {
          const img = figure.querySelector("img");
          if (!img) return;
          const rect = figure.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.95) return;

          let played = false;
          ScrollTrigger.create({
            trigger: figure,
            start: "top 95%",
            onEnter: () => {
              if (played) return;
              played = true;
              gsap.fromTo(
                img,
                { scale: 1.06 },
                {
                  scale: 1,
                  duration: 0.95,
                  ease: "power3.out",
                  clearProps: "transform",
                }
              );
            },
          });
        });

      // 5. Scroll-linked parallax layers (subtle background depth)
      gsap.utils
        .toArray<HTMLElement>("[data-parallax-layer]", root)
        .forEach((layer) => {
          const speed = Number(layer.dataset.speed || 0.12);
          const section = layer.closest("[data-parallax-section]") || layer;
          gsap.to(layer, {
            yPercent: speed * 100,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        });

      // 6. Craft journey scroll progress rail (scaleX driven smoothly by scroll)
      const craftTimeline = root.querySelector<HTMLElement>(
        "[data-craft-timeline]"
      );
      if (craftTimeline) {
        const progressLine = craftTimeline.querySelector<HTMLElement>(
          "[data-craft-progress]"
        );
        if (progressLine) {
          gsap.fromTo(
            progressLine,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: craftTimeline,
                start: "top 82%",
                end: "bottom 55%",
                scrub: 0.7,
              },
            }
          );
        }
      }

      // 7. Scrolled devotional manifesto reveal
      gsap.utils
        .toArray<HTMLElement>("[data-scrub-words]", root)
        .forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.72, y: 12 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "top 55%",
                scrub: 0.5,
              },
            }
          );
        });

      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", handleLoad);
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

      return () => {
        window.clearTimeout(refreshTimer);
        window.removeEventListener("load", handleLoad);
        gsap.ticker.remove(tickerCallback);
        lenis.destroy();
      };
    },
    { scope: scopeRef, dependencies: [pathname], revertOnUpdate: true }
  );

  // Recalculate ScrollTrigger geometry cleanly whenever language changes text heights
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => window.clearTimeout(id);
  }, [mode]);

  return (
    <div ref={scopeRef} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gold"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      {children}
    </div>
  );
}
