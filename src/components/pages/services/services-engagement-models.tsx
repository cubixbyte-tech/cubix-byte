"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, Check, ClipboardCheck, CodeXml, Compass,
  GitBranch, Layers, PackageCheck, Plus, Search, Settings, UserRound, Workflow,
} from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { models } from "@/content/services/overview";
import styles from "./services-engagement-models.module.css";

type ModelId = (typeof models)[number]["id"];

function ModelVisual({ model }: { model: ModelId }) {
  switch (model) {
    case "project":
      return (
        <div className={styles.project} aria-hidden>
          {[ClipboardCheck, CodeXml, PackageCheck].map((Icon, i) => (
            <div key={i} className={styles.milestone}>
              <Icon size={27} strokeWidth={1.45} />
              <span className={styles.milestoneDot}><Check size={11} /></span>
            </div>
          ))}
        </div>
      );
    case "team":
      return (
        <div className={styles.team} aria-hidden>
          <div className={styles.teamCore}><Layers size={32} strokeWidth={1.45} /></div>
          <div className={styles.teamPeople}>
            {[Compass, CodeXml, Workflow, ClipboardCheck].map((Icon, i) => (
              <div key={i} className={styles.teamPerson}><Icon size={22} strokeWidth={1.5} /></div>
            ))}
          </div>
        </div>
      );
    case "specialist":
      return (
        <div className={styles.specialist} aria-hidden>
          <div className={styles.teamGrid}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={i === 3 ? styles.emptySlot : styles.person}>
                {i === 3 ? <Plus size={23} /> : <UserRound size={23} strokeWidth={1.4} />}
              </div>
            ))}
          </div>
          <ArrowRight size={26} strokeWidth={1.5} className="text-primary" />
          <div className={styles.specialistTile}><CodeXml size={32} strokeWidth={1.5} /></div>
        </div>
      );
    case "discovery":
      return (
        <div className={styles.discovery} aria-hidden>
          <div className={styles.discoverySource}><Search size={34} strokeWidth={1.4} /></div>
          <div className={styles.decisionStem} />
          <div className={styles.decisionBranches}>
            <div className={styles.decisionOption}><GitBranch size={22} /><span /></div>
            <div className={styles.decisionChosen}><Check size={22} /><span /></div>
          </div>
        </div>
      );
    case "support":
      return (
        <div className={styles.support} aria-hidden>
          <div className={styles.supportRing} />
          <div className={styles.supportCore}><Activity size={36} strokeWidth={1.5} /></div>
          {[Search, Settings, ClipboardCheck].map((Icon, i) => (
            <div key={i} className={styles.supportNode} data-position={i}>
              <Icon size={21} strokeWidth={1.5} />
            </div>
          ))}
        </div>
      );
  }
}

export function ServicesEngagementModels() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState({ first: 1, last: 1, atStart: true, atEnd: false });
  const syncPosition = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const bounds = track.getBoundingClientRect();
    const visible = Array.from(track.children).flatMap((item, index) => {
      const rect = item.getBoundingClientRect();
      const overlap = Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left);
      return overlap >= rect.width * 0.5 ? [index + 1] : [];
    });
    setPosition({
      first: visible[0] ?? 1,
      last: visible.at(-1) ?? 1,
      atStart: track.scrollLeft <= 2,
      atEnd: track.scrollLeft >= track.scrollWidth - track.clientWidth - 2,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(syncPosition);
    observer.observe(track);
    syncPosition();
    return () => observer.disconnect();
  }, [syncPosition]);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;
    track.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section id="models" className={styles.section} aria-labelledby="engagement-heading">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <Eyebrow>Engagement models</Eyebrow>
          <h2 id="engagement-heading" className="typography-h2 text-balance">
            How the work <span className="text-primary">can begin.</span>
          </h2>
          <p className="typography-body mt-4 max-w-[52ch] text-muted-foreground">
            Choose how much of the work you want us to take on.
          </p>
        </div>
        <div className="flex items-center gap-3" role="group" aria-label="Engagement model controls">
          <span className="typography-label text-muted-foreground" aria-live="polite">
            {position.first === position.last ? position.first : `${position.first}–${position.last}`} / {models.length}
          </span>
          <button type="button" className={styles.arrow} aria-label="Previous engagement model" aria-controls="engagement-track" disabled={position.atStart} onClick={() => move(-1)}>
            <ArrowLeft size={20} aria-hidden />
          </button>
          <button type="button" className={styles.arrow} aria-label="Next engagement model" aria-controls="engagement-track" disabled={position.atEnd} onClick={() => move(1)}>
            <ArrowRight size={20} aria-hidden />
          </button>
        </div>
      </div>
      <ul id="engagement-track" ref={trackRef} tabIndex={0}
        aria-label="Five ways to work with CubixByte; scroll horizontally to compare"
        className={styles.track} onScroll={syncPosition}>
        {models.map((model) => (
          <li key={model.id} className={styles.card}>
            <figure className={styles.figure}>
              <div className={styles.art}><ModelVisual model={model.id} /></div>
              <figcaption className="typography-label px-3 pb-3 text-center text-foreground">{model.caption}</figcaption>
            </figure>
            <div className={styles.copy}>
              <h3 className="typography-h4 text-balance">{model.title}</h3>
              <p className="typography-body mt-3 text-muted-foreground">{model.fit}</p>
              <p className="typography-body-small mt-auto border-t border-border pt-4">
                <strong>Your role: </strong>{model.role}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
