import TaskItem from './TaskItem';
import styles from '../styles/TaskList.module.css';

export default function TaskList({
  tasks,
  filter,
  animatingId,
  onToggle,
  onDelete,
  onClearCompleted,
  completedCount,
}) {
  if (tasks.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>✓</span>
        <p className={styles.emptyTitle}>
          {filter === 'Completed' ? 'No completed tasks yet' : 'All caught up!'}
        </p>
        <p className={styles.emptyHint}>
          {filter === 'All'
            ? 'Add a task above to get started'
            : 'Switch to All to see everything'}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.listWrapper}>
      <ul className={styles.list}>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            isAnimating={animatingId === task.id}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
      {completedCount > 0 && (
        <div className={styles.footer}>
          <button className={styles.clearBtn} onClick={onClearCompleted}>
            Clear {completedCount} completed
          </button>
        </div>
      )}
    </div>
  );
}
