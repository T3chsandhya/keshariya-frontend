import Image from 'next/image';
import Link from 'next/link';
import { BRAND, BRAND_SHORT } from '@/lib/seo';
import { LOGO_SRC } from '@/lib/assets';
import styles from './logo.module.css';

export default function Logo({
  size = 'md',
  className = '',
  onDark = false,
  onClick,
  showWordmark = false,
  wordmarkStacked = false,
  wordmark = BRAND_SHORT,
}) {
  const wordmarkParts = wordmark.trim().split(/\s+/);
  const stackedLines =
    wordmarkStacked && wordmarkParts.length > 1
      ? [wordmarkParts[0], wordmarkParts.slice(1).join(' ')]
      : null;
  return (
    <Link
      href="/"
      className={`${styles.logo} ${styles[size] || ''} ${onDark ? styles.onDark : ''} ${className}`.trim()}
      aria-label={`${BRAND} home`}
      onClick={onClick}
    >
      <Image
        src={LOGO_SRC}
        alt=""
        width={256}
        height={256}
        unoptimized
        className={styles.image}
        priority={size === 'md'}
      />
      {showWordmark ? (
        stackedLines ? (
          <span className={`${styles.wordmark} ${styles.wordmarkStacked}`}>
            {stackedLines.map((line) => (
              <span key={line} className={styles.wordmarkLine}>
                {line}
              </span>
            ))}
          </span>
        ) : (
          <span className={styles.wordmark}>{wordmark}</span>
        )
      ) : null}
    </Link>
  );
}
