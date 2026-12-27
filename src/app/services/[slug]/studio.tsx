"use client";

import Image from "next/image";
import { useId, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock3,
  CloudUpload,
  Layers,
  Monitor,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { PlatformSection } from "./platform-section";
import css from "./studio.module.css";

const products = [
  {
    label: "Websites & CMS",
    icon: Monitor,
    title: "Publish a new service",
    body: "A visitor needs the price, location and a way to book. An editor needs to change those details without waiting for a developer. We design the public pages and the content management system (CMS) together.",
    screen: "Service page",
    rows: [
      ["Consultation", "30 minutes"],
      ["Location", "Online"],
      ["Availability", "This week"],
    ],
    action: "Choose a time",
  },
  {
    label: "Apps & portals",
    icon: Layers,
    title: "Give each person the right view",
    body: "In an employee portal, a colleague requests leave, a manager checks cover and payroll sees the approved dates. We design each role’s screens, the approval rules and the record of what changed.",
    screen: "Leave request",
    rows: [
      ["Annual leave", "2 days"],
      ["Team cover", "Available"],
      ["Manager review", "Approved"],
    ],
    action: "Balance updated",
  },
  {
    label: "Progressive web apps",
    icon: Smartphone,
    title: "Keep working between connections",
    body: "A field team may need to finish an inspection where reception is poor. We build installable progressive web apps (PWAs) that can save selected work on the device, show what is pending and sync when the connection returns.",
    screen: "Site inspection",
    rows: [
      ["Safety checks", "Complete"],
      ["Photos", "3 attached"],
      ["Report", "Saved on device"],
    ],
    action: "Waiting to sync",
  },
];

export function Development() {
  const [active, setActive] = useState(0);
  const id = useId();
  const product = products[active];
  const Status = [ArrowRight, Check, CloudUpload][active];
  return (
    <PlatformSection className="tint" id="development">
      <div className="wrap section">
        <div className={css.intro}>
          <div>
            <p className="kicker">What we build</p>
            <h2>
              What should people be able to <em className="editorial">do?</em>
            </h2>
          </div>
          <dl className={css.figures}>
            <div>
              <dt>Websites built</dt>
              <dd>Hundreds</dd>
            </div>
            <div>
              <dt>Web apps &amp; PWAs built</dt>
              <dd>20+</dd>
            </div>
          </dl>
        </div>
        <div className={css.build}>
          <div
            className={css.choices}
            role="group"
            aria-label="Choose a product type"
          >
            {products.map(({ label, icon: Icon }, i) => (
              <button
                key={label}
                aria-pressed={active === i}
                aria-controls={id}
                onClick={() => setActive(i)}
              >
                <Icon size={23} />
                {label}
                <ArrowRight size={19} />
              </button>
            ))}
          </div>
          <div
            id={id}
            aria-live="polite"
            aria-atomic="true"
            className={css.workspace}
          >
            {products.map(({ title, body }, i) => (
              <div
                key={title}
                hidden={i !== active}
                className={css.productCopy}
              >
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
            <div className={css.preview} key={active}>
              <div className={css.sample} data-icon-area>
                <div className={css.status}>
                  <span>Example</span>
                  {active === 2 ? <WifiOff size={17} /> : <Clock3 size={17} />}
                </div>
                <strong>{product.screen}</strong>
                <dl>
                  {product.rows.map(([term, value]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <span className={css.result}>
                  {product.action}
                  <Status size={18} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PlatformSection>
  );
}

const applications = [
  {
    label: "Logo",
    title: "From a full name to a small mark",
    body: "Our graphic designers have created logos and brand identities for a range of businesses. We develop the mark, wordmark and colour variants, then check that the identity still reads at the size of a profile picture.",
    files: "Vector originals, full and compact logos, single-colour versions",
  },
  {
    label: "Print",
    title: "Design for the material",
    body: "On a business card, the weight of a line and the space around a name matter. We carry the same identity into stationery, brochures and event materials, preparing artwork to the printer’s specifications.",
    files: "Stationery layouts, print-ready artwork and usage guidance",
  },
  {
    label: "Social",
    title: "A feed people recognise",
    body: "The headline, image crop and logo placement change with the format. We build a family of layouts for announcements, carousels and paid adverts, then plan captions, approvals and publishing with your team.",
    files:
      "Editable templates, channel-specific artwork and a publishing calendar",
  },
];

function RegentLogo({ white = false }: { white?: boolean }) {
  return (
    <Image
      unoptimized
      src={white ? "/regent-white.svg" : "/regent.svg"}
      height={55}
      width={170}
      alt=""
    />
  );
}

function BrandSample({ active }: { active: number }) {
  return (
    <div className={css.canvas} aria-hidden="true">
      <div key={active} className={css.art}>
        {active === 0 ? (
          <>
            <div className={css.master}>
              <RegentLogo />
            </div>
            <div className={css.swatches}>
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className={css.mark}>
              <Image
                src="/regent-mark-white.svg"
                alt=""
                width={68}
                height={80}
                unoptimized
              />
            </div>
          </>
        ) : active === 1 ? (
          <div className={css.paper}>
            <div>
              <RegentLogo white />
            </div>
            <div>
              <RegentLogo />
              <span>
                Regent Global Services
                <br />
                rgsin.com
              </span>
            </div>
          </div>
        ) : (
          <div className={css.social}>
            <Image
              unoptimized
              src="/art/workshop.webp"
              alt=""
              fill
              sizes="450px"
            />
            <RegentLogo white />
            <strong>
              Meet the people
              <br />
              behind <em>RGS.</em>
            </strong>
          </div>
        )}
      </div>
    </div>
  );
}

export function BrandStudio() {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <PlatformSection className="wrap section" id="brand-studio">
      <div className={css.studio}>
        <div>
          <p className="kicker">Logo design &amp; visual identity</p>
          <h2>
            One brand, <em className="editorial">many formats.</em>
          </h2>
          <p className={css.lead}>
            Try our own identity in three settings to see how a design changes
            with its purpose.
          </p>
          <div
            role="group"
            className={css.switcher}
            aria-label="Preview the Regent identity"
          >
            {applications.map(({ label }, i) => (
              <button
                key={label}
                aria-controls={id}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div id={id} aria-live="polite" aria-atomic="true">
            {applications.map(({ title, body, files }, i) => (
              <div className={css.detail} key={title} hidden={active !== i}>
                <h3>{title}</h3>
                <p>{body}</p>
                <p>
                  <strong>Design handover</strong> {files}
                </p>
              </div>
            ))}
          </div>
        </div>
        <BrandSample active={active} />
      </div>
    </PlatformSection>
  );
}
