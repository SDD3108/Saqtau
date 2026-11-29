"use client";

import styles from "./PartnersMarquee.module.css";

export default function PartnersMarquee({ children }) {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        <div className={styles.group}>{children}</div>

        <div className={styles.group} aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}