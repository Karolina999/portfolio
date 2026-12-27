import Image from "next/image";
import portrait from "@/assets/photos/portrait.webp";
import { Sparkle } from "@/components/ui/icon";
import styles from "./hero.module.scss";

type HeroPhotoProps = {
  ringText: string;
};

export function HeroPhoto({ ringText }: HeroPhotoProps) {
  return (
    <div className={styles.photo}>
      <div aria-hidden="true" className={styles.blobLarge} />
      <div aria-hidden="true" className={styles.blobSmall} />
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        fill="none"
        className={styles.orbit}
      >
        <circle
          cx="100"
          cy="100"
          r="97"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          opacity="0.6"
          className="stroke-ink"
        />
        <rect
          x="-4.5"
          y="-4.5"
          width="9"
          height="9"
          transform="translate(100 3) rotate(45)"
          className="fill-ink"
        />
        <rect
          x="-3.5"
          y="-3.5"
          width="7"
          height="7"
          transform="translate(168.6 168.6) rotate(45)"
          className="fill-ink"
        />
        <circle cx="9" cy="134" r="4.5" className="fill-accent" />
      </svg>
      <Image
        src={portrait}
        alt="Karolina Średniawa"
        sizes="(min-width: 1024px) 380px, (min-width: 768px) 30vw, 220px"
        loading="eager"
        fetchPriority="high"
        className={styles.portrait}
      />
      <div aria-hidden="true" className={styles.ring}>
        <svg viewBox="0 0 200 200" className={styles.ringText}>
          <path
            id="hero-ring"
            d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1-144 0"
            fill="none"
          />
          <text fill="currentColor">
            <textPath href="#hero-ring" textLength="446">
              {ringText}
            </textPath>
          </text>
        </svg>
        <Sparkle size={44} className="absolute inset-0 m-auto text-pink-line" />
      </div>
    </div>
  );
}
