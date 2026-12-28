import Image from "next/image";
import dunes from "@/assets/photos/dunes.webp";
import rocks from "@/assets/photos/rocks.webp";
import selfie from "@/assets/photos/selfie.webp";
import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./photo-pile.module.scss";

const sources = { selfie, dunes, rocks };

const order = ["selfie", "dunes", "rocks"] as const;

type PhotoPileProps = {
  photos: Dictionary["about"]["photos"];
};

/** Three taped polaroids. On phones only the first one keeps its caption. */
export function PhotoPile({ photos }: PhotoPileProps) {
  return (
    <div className={styles.pile}>
      {order.map((name) => (
        <figure key={name} className={styles.polaroid}>
          <div aria-hidden="true" className={styles.tape} />
          <Image
            src={sources[name]}
            alt={photos[name].alt}
            sizes="(min-width: 1280px) 230px, 170px"
            className={styles.photo}
          />
          <figcaption>
            <span className="font-hand">{photos[name].caption}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
