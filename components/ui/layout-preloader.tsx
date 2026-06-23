"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { navName } from "@/lib/site";
import "./layout-preloader.css";

const NBSP = String.fromCharCode(160);

/**
 * Full-screen intro preloader shown over the hero on first load.
 * Reveals the name, counts 0→100%, then slides up to uncover the page.
 * Uses the `noise-animation` keyframe (see app/globals.css) for film grain.
 */
export const Component = ({ onDone }: { onDone?: () => void }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const finishedRef = useRef(false);
  const [done, setDone] = useState(false);

  const name = navName.toUpperCase();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      document.body.style.overflow = "";
      setDone(true);
      onDone?.();
    };

    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    // Safety net: never trap the page behind the preloader.
    const safety = window.setTimeout(finish, 6000);

    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    if (prefersReduced) {
      const t = window.setTimeout(finish, 350);
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(safety);
      };
    }

    const chars = root.querySelectorAll<HTMLElement>(".preloader-char");
    const counter = { v: 0 };

    const tl = gsap.timeline({ onComplete: finish });

    gsap.set(chars, { yPercent: 120 });

    tl.to(chars, {
      yPercent: 0,
      stagger: 0.04,
      duration: 0.7,
      ease: "power4.out",
    })
      .to(
        counter,
        {
          v: 100,
          duration: 1.9,
          ease: "power1.inOut",
          onUpdate: () => {
            const val = Math.round(counter.v);
            if (counterRef.current)
              counterRef.current.textContent = String(val).padStart(3, "0");
            if (barRef.current)
              barRef.current.style.transform = `scaleX(${counter.v / 100})`;
          },
        },
        "-=0.35"
      )
      .to(
        chars,
        {
          yPercent: -120,
          stagger: 0.025,
          duration: 0.5,
          ease: "power3.in",
        },
        "+=0.15"
      )
      .to(root, { yPercent: -100, duration: 1, ease: "power4.inOut" }, "-=0.1");

    return () => {
      tl.kill();
      window.clearTimeout(safety);
      document.body.style.overflow = "";
    };
  }, [onDone]);

  if (done) return null;

  return (
    <div ref={rootRef} className="preloader" role="status" aria-label="Loading">
      <div className="preloader-noise" aria-hidden="true" />
      <div className="preloader-inner">
        <div className="preloader-eyebrow">Portfolio — loading</div>
        <div className="preloader-name" aria-hidden="true">
          {name.split("").map((c, i) => (
            <span className="preloader-char-mask" key={i}>
              <span className="preloader-char">{c === " " ? NBSP : c}</span>
            </span>
          ))}
        </div>
        <div className="preloader-footer">
          <span className="preloader-progress">
            <span ref={barRef} className="preloader-bar" />
          </span>
          <span className="preloader-counter">
            <span ref={counterRef}>000</span>
            <span className="preloader-pct">%</span>
          </span>
        </div>
      </div>
    </div>
  );
};
