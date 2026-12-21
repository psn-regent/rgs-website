"use client";
import { useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { home, number } from "@/content/site";
import { usePreferences } from "./experience";

export function Hero() {
  const [index, setIndex] = useState(0);
  const { reduce } = usePreferences();
  const total = home.slides.length;
  const slide = home.slides[index];
  const pointer = useRef(0);
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const spring = { stiffness: 85, damping: 19 };
  const sx = useSpring(x, spring),
    sy = useSpring(y, spring);
  const rx = useTransform(sy, (v) => v * -0.26),
    ry = useTransform(sx, (v) => v * 0.23);
  const dx = useTransform(sx, (v) => v * -0.75),
    dy = useTransform(sy, (v) => v * -0.75);
  function move(by: number) {
    setIndex((i) => (i + by + total) % total);
  }
  return (
    <section
      className="hero"
      aria-label="Education services"
      aria-roledescription="carousel"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * 34);
        y.set(((e.clientY - r.top) / r.height - 0.5) * 29);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <div className="wrap hero-wrap">
        <div
          className="hero-stage"
          onTouchStart={(e) => (pointer.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const delta = e.changedTouches[0].clientX - pointer.current;
            if (Math.abs(delta) > 90 && !window.getSelection()?.toString())
              move(delta < 0 ? 1 : -1);
          }}
        >
          <div className="hero-content" key={index}>
            <p className="kicker intro">{slide.label}</p>
            <h1>
              {slide.h1.map((line, i) => (
                <span key={line} className={i === 2 ? "ink" : ""}>
                  {line}
                  {i < 2 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="lead">{slide.description}</p>
            <div className="hero-buttons flex items-center flex-wrap">
              <Link className="pill" href={slide.href}>
                {slide.action}
                {index === 0 ? (
                  <ArrowDown size={20} />
                ) : (
                  <ArrowRight size={20} />
                )}
              </Link>
              <Link href="/about" className="text-link">
                Our story <ArrowUpRight size={19} />
              </Link>
            </div>
          </div>
          <div className="scene" aria-hidden="true">
            <motion.div
              className="orbit"
              style={reduce ? {} : { x: dx, y: dy }}
            >
              <svg viewBox="0 0 720 680" fill="none" aria-hidden="true">
                <g stroke="#4f929f" strokeWidth=".85">
                  <circle cx="370" cy="338" r="309" opacity=".2" />
                  <circle
                    cx="370"
                    cy="338"
                    r="271"
                    strokeDasharray="2 7"
                    opacity=".49"
                  />
                  <ellipse
                    cx="371"
                    cy="351"
                    rx="405"
                    ry="161"
                    transform="rotate(-26 371 351)"
                    opacity=".33"
                  />
                  <ellipse
                    cx="369"
                    cy="345"
                    rx="412"
                    ry="144"
                    transform="rotate(-31 369 345)"
                    strokeDasharray="3 6"
                    opacity=".32"
                  />
                </g>
                {[
                  [110, 171],
                  [71, 561],
                  [583, 114],
                  [660, 446],
                  [271, 45],
                ].map(([cx, cy], i) => (
                  <g key={cx} fill={i % 2 ? "#175f9e" : "#35b4af"}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={i === 0 ? 11 : 8}
                      opacity=".12"
                    />
                    <circle cx={cx} cy={cy} r={i === 0 ? 5 : 3.4} />
                  </g>
                ))}
              </svg>
            </motion.div>
            <motion.div
              className="object"
              style={
                reduce
                  ? { transform: "none" }
                  : { x: sx, y: sy, rotateX: rx, rotateY: ry }
              }
            >
              <Image
                className={"sculpture art-" + slide.image}
                key={slide.image}
                src={"/art/" + slide.image + ".webp"}
                alt=""
                width={1254}
                height={1254}
                loading="eager"
                fetchPriority="high"
                unoptimized
                draggable={false}
              />
            </motion.div>
          </div>
        </div>
        <div className="hero-base flex items-center justify-between">
          <a className="scroll-link" href="#services">
            <span aria-hidden="true" className="mouse" />
            Scroll to explore
          </a>
          <div
            className="slide-controls flex items-center"
            role="group"
            aria-label="Slide controls"
          >
            <span className="sr-only" role="status" aria-atomic="true">
              {index + 1} of {total}. {slide.h1.join(" ")} {slide.description}
            </span>
            <div className="count" aria-hidden="true">
              {number(index)}
              <span className="progress">
                <span style={{ width: ((index + 1) / total) * 100 + "%" }} />
              </span>
              <span>{number(total - 1)}</span>
            </div>
            <button
              className="circle"
              aria-label="Previous slide"
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              className="circle"
              aria-label="Next slide"
              onClick={() => move(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
