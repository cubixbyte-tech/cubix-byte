import type { CSSProperties } from "react";
import { ribbons, type Artwork } from "@/config/artwork";
import styles from "./artwork-flow.module.css";

export function ArtworkFlow({ artwork }: { artwork: Artwork }) {
  if (artwork === "none") return null;

  const flow: Exclude<Artwork, string> =
    typeof artwork === "object"
      ? artwork
      : {
          variant: artwork === "subtle" ? "subtle" : "default",
          segments: [
            {
              asset: "hero",
              position: "hero",
              opacity: artwork === "hero" ? 0.6 : 0.3,
            },
          ],
        };

  return (
    <div aria-hidden="true" className={styles.flow}>
      {flow.continuous && (
        <svg
          className={styles.connector}
          data-variant={flow.variant}
          viewBox="0 0 400 5000"
          preserveAspectRatio="none"
          focusable="false"
        >
          <defs>
            <linearGradient id="ribbon-fold">
              <stop stopColor="var(--surface-muted)" stopOpacity=".25" />
              <stop offset=".42" stopColor="var(--surface-muted)" />
              <stop offset=".72" stopColor="var(--primary)" stopOpacity=".34" />
              <stop offset="1" stopColor="var(--background)" stopOpacity=".6" />
            </linearGradient>
            <linearGradient id="ribbon-silk">
              <stop stopColor="var(--primary)" stopOpacity=".05" />
              <stop offset=".68" stopColor="var(--primary)" stopOpacity=".46" />
              <stop offset=".7" stopColor="var(--primary)" stopOpacity=".25" />
              <stop offset="1" stopColor="var(--surface-muted)" />
            </linearGradient>
          </defs>
          <path
            fill="url(#ribbon-fold)"
            d="M95 0 C55 460 420 570 250 1120 S320 1700 129 2120 S410 2730 238 3210 S98 3620 278 4080 S270 4610 -60 5000 H180 C500 4470 198 4330 236 3880 S436 3450 327 2920 S94 2480 311 1960 S190 1430 354 1050 S250 350 250 0Z"
          />
          <path
            fill="url(#ribbon-silk)"
            d="M165 0 C99 360 478 605 292 1030 S390 1670 158 2160 S425 2690 262 3200 S110 3680 320 4140 S256 4690 16 5000 H295 C510 4510 321 4400 249 4020 S411 3460 350 3010 S94 2450 292 1980 S165 1410 365 935 S280 280 226 0Z"
          />
          <path
            fill="url(#ribbon-fold)"
            d="M190 0 C145 430 440 590 339 995 S168 1540 316 1880 S175 2360 275 2700 S447 3210 295 3590 S420 4150 347 4500 Q316 4700 66 5000 H178 C500 4510 370 4430 305 4040 S463 3310 358 2940 S98 2420 309 2070 S175 1380 312 1010 S231 330 205 0Z"
          />
          <g fill="none" strokeLinecap="round">
            <path
              id="ivory-thread"
              stroke="var(--background)"
              vectorEffect="non-scaling-stroke"
              d="M196 0 C110 490 509 620 300 1160 S430 1710 193 2230 S480 2910 277 3460 S494 4230 85 5000"
            />
            <path
              id="jade-thread"
              stroke="var(--primary)"
              vectorEffect="non-scaling-stroke"
              d="M193 0 C120 460 490 680 299 1050 S395 1600 264 1990 S230 2450 355 2850 S132 3480 308 3970 S380 4640 62 5000"
            />
            <path
              id="outer-thread"
              stroke="var(--primary)"
              strokeOpacity=".62"
              vectorEffect="non-scaling-stroke"
              d="M238 0 C218 380 442 580 357 982 S135 1480 289 1830 S420 2270 283 2570 S136 3140 300 3440 S416 3910 276 4340 S234 4680 110 5000"
            />
            <use href="#jade-thread" className={styles.nodes} strokeDasharray="0 224 0 335 0 193" />
            <use href="#ivory-thread" className={styles.nodes} strokeDasharray="0 318 0 142 0 357" />
            <use href="#outer-thread" className={styles.nodes} strokeDasharray="0 175 0 440" />
          </g>
        </svg>
      )}
      {flow.continuous && (
        <svg
          className={styles.compact}
          data-variant={flow.variant}
          focusable="false"
        >
          <defs>
            {/* Fixed-height turns keep folds proportional as page content grows. */}
            <pattern
              id="compact-ribbon"
              patternUnits="userSpaceOnUse"
              width="100%"
              height="1120"
              viewBox="0 0 400 1400"
              preserveAspectRatio="none"
            >
              <path
                fill="url(#ribbon-fold)"
                d="M130 0 C130 250 356 370 200 650 S130 1110 130 1400 H270 C270 1110 40 990 250 720 S270 250 270 0Z"
              />
              <path
                fill="url(#ribbon-silk)"
                d="M195 0 C195 260 410 400 244 700 S195 1150 195 1400 H330 C330 1150 65 905 270 670 S330 260 330 0Z"
              />
              <path
                fill="url(#ribbon-fold)"
                d="M240 0 C240 235 48 390 230 680 S240 1180 240 1400 H305 C305 1180 424 965 261 680 S305 235 305 0Z"
              />
              <g fill="none" strokeLinecap="round">
                <path
                  id="compact-jade"
                  stroke="var(--primary)"
                  vectorEffect="non-scaling-stroke"
                  d="M255 0 C255 250 462 370 245 720 S255 1150 255 1400"
                />
                <path
                  id="compact-ivory"
                  stroke="var(--background)"
                  vectorEffect="non-scaling-stroke"
                  d="M215 0 C215 280 90 420 248 700 S215 1120 215 1400"
                />
                <use href="#compact-jade" className={styles.nodes} strokeDasharray="0 310 0 265 0 330 0 600" />
                <use href="#compact-ivory" className={styles.nodes} strokeDasharray="0 178 0 370 0 245 0 720" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#compact-ribbon)" />
        </svg>
     )}
      {flow.segments.map(
        (
          { asset, position, opacity = 0.3, scale = 1, mobile, tablet },
          index,
        ) => {
          const [file, ratio] = ribbons[asset];
          const strength = Math.max(
            0,
            Math.min(opacity, position === "hero" ? 0.7 : 0.2),
          );
          return (
            <div
              key={`${position}-${index}`}
              className={styles.segment}
              data-position={position}
              data-mobile={mobile}
              data-tablet={tablet}
              style={
                {
                  "--ribbon": `url("/artwork/${file}")`,
                  positionAnchor: `--ribbon-${position}`,
                  "--ratio": ratio,
                  "--scale": Math.max(0.25, Math.min(scale, 1.25)),
                  "--strength":
                    strength * (flow.variant === "subtle" ? 0.5 : 1),
                } as CSSProperties
              }
            />
          );
        },
      )}
    </div>
  );
}
