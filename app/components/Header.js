import styles from '../styles/Header.module.css';

export default function Header({ activeCount, completedCount }) {
  return (
    <header className={styles.header}>
      <div className={styles.titleGroup}>
        <span className={styles.eyebrow}>My Workspace</span>
        <h1 className={styles.title}>
          Tasks<span className={styles.dot}>.</span>
        </h1>
      </div>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statNumber}>{activeCount}</span>
          <span className={styles.statLabel}>Active</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={`${styles.statNumber} ${styles.statNumberDone}`}>
            {completedCount}
          </span>
          <span className={styles.statLabel}>Done</span>
        </div>
      </div>
    </header>
  );
}
