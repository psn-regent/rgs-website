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
      <svg
        className="currents"
        aria-hidden="true"
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
        fill="none"
      >
        {Array.from({ length: 22 }, (_, i) => (
          <path
            key={i}
            stroke={i % 4 ? "#56bacd" : "#5286ff"}
            opacity={0.06 + i * 0.004}
            strokeWidth=".85"
            d={`M-40 ${385 - i * 5} C 390 ${90 + i * 18} 630 ${640 - i * 5} 1010 ${320 + i * 3} S 1370 ${65 + i * 7} 1540 ${115 - i * 9}`}
          />
        ))}
      </svg>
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
                <g stroke="#82deef" strokeWidth=".8" fill="none">
                  <circle cx="360" cy="340" r="314" opacity=".17" />
                  <circle
                    cx="360"
                    cy="340"
                    r="301"
                    opacity=".39"
                    strokeDasharray="1 9"
                  />
                  <ellipse
                    cx="360"
                    cy="340"
                    rx="442"
                    ry="187"
                    transform="rotate(-24 360 340)"
                    opacity=".24"
                  />
                </g>
                {[
                  [122, 135],
                  [462, 43],
                  [661, 428],
                  [205, 613],
                  [694, 113],
                ].map(([cx, cy], i) => (
                  <g
                    key={cx}
                    className="spark"
                    style={{ animationDelay: i * 0.44 + "s" }}
                    fill="#80efe8"
                  >
                    <circle cx={cx} cy={cy} r="9" opacity=".11" />
                    <circle cx={cx} cy={cy} r="3" />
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
          <a className="scroll-link" href="#journey">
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
