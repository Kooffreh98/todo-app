import styles from '../styles/TaskItem.module.css';

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" width="14" height="14" aria-hidden="true">
    <path
      d="M3 8l3.5 3.5L13 5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" width="14" height="14" aria-hidden="true">
    <path
      d="M2 4h12M6 4V2.5a.5.5 0 01.5-.5h3a.5.5 0 01.5.5V4M6 7v5M10 7v5M3 4l1 9.5a.5.5 0 00.5.5h7a.5.5 0 00.5-.5L13 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function TaskItem({ task, isAnimating, onToggle, onDelete }) {
  return (
    <li
      className={`${styles.item} ${task.completed ? styles.completed : ''}`}
      aria-label={task.text}
    >
      <span
        className={`${styles.priorityBar} ${styles[task.priority]} ${task.completed ? styles.priorityDone : ''}`}
      />

      <button
        className={`${styles.checkbox} ${task.completed ? styles.checked : ''} ${isAnimating ? styles.pulse : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark as active' : 'Mark as complete'}
      >
        {task.completed && <CheckIcon />}
      </button>

      <span className={`${styles.text} ${task.completed ? styles.textDone : ''}`}>
        {task.text}
      </span>

      <button
        className={styles.deleteBtn}
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        <TrashIcon />
      </button>
    </li>
  );
}
