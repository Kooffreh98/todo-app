import styles from '../styles/FilterTabs.module.css';

const FILTERS = ['All', 'Active', 'Completed'];

export default function FilterTabs({ filter, onFilterChange }) {
  return (
    <nav className={styles.nav} aria-label="Task filters">
      {FILTERS.map((f) => (
        <button
          key={f}
          className={`${styles.tab} ${filter === f ? styles.active : ''}`}
          onClick={() => onFilterChange(f)}
          aria-pressed={filter === f}
        >
          {f}
        </button>
      ))}
    </nav>
  );
}
