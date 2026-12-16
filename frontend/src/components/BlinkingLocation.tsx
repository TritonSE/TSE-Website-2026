import styles from "./BlinkingLocation.module.css";

type BlinkingLocationProps = {
  text?: string;
  className?: string;
  compact?: boolean;
};

export default function BlinkingLocation({
  text = "San Diego, CA",
  className,
  compact = false,
}: BlinkingLocationProps) {
  const classes = [styles.location, compact ? styles.compact : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <span className={styles.dot} aria-hidden="true" />
      <span className={styles.locationText}>{text}</span>
    </div>
  );
}
