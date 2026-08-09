import { useRef } from 'react';
import styles from '../styles/TaskInput.module.css';

const PRIORITIES = ['high', 'medium', 'low'];
const PRIORITY_LABELS = { high: 'High', medium: 'Med', low: 'Low' };

export default function TaskInput({
  input,
  priority,
  onInputChange,
  onPriorityChange,
  onAdd,
}) {
  const inputRef = useRef(null);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onAdd();
      inputRef.current?.focus();
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.inputWrapper}>
        <div className={styles.priorityDots}>
          {PRIORITIES.map((p) => (
            <button
              key={p}
              className={`${styles.dot} ${styles[p]} ${priority === p ? styles.active : ''}`}
              title={PRIORITY_LABELS[p]}
              onClick={() => onPriorityChange(p)}
              aria-label={`Set priority to ${PRIORITY_LABELS[p]}`}
            />
          ))}
        </div>
        <input
          ref={inputRef}
          type="text"
          className={styles.input}
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a new task…"
          aria-label="New task"
        />
        <button className={styles.addButton} onClick={onAdd} aria-label="Add task">
          <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
            <path
              d="M8 3v10M3 8h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      <div className={styles.legend}>
        {PRIORITIES.map((p) => (
          <div key={p} className={styles.legendItem}>
            <span className={`${styles.legendDot} ${styles[p]}`} />
            <span className={styles.legendLabel}>{PRIORITY_LABELS[p]}</span>
          </div>
        ))}
        <span className={styles.legendHint}>· click dots to set priority</span>
      </div>
    </section>
  );
}
