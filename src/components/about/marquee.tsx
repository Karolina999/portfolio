import { Sparkle } from "@/components/ui/icon";
import styles from "./marquee.module.scss";

type MarqueeProps = {
  words: string[];
};

/**
 * Decorative scrolling strip; the same terms appear in the page content.
 * CSS shows the words, so the repeated text stays out of the page text.
 */
export function Marquee({ words }: MarqueeProps) {
  // Two identical halves of three rounds each make the loop seamless.
  const items = Array.from({ length: 6 }, () => words).flat();

  return (
    <div aria-hidden="true" className={styles.strip}>
      <div className={styles.track}>
        {items.map((word, index) => (
          <span key={index} data-word={word} className={styles.item}>
            <Sparkle size={9} className="text-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
