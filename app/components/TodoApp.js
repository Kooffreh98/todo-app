'use client';

import { useTodo } from './useTodo';
import TaskInput from './TaskInput';
import FilterTabs from './FilterTabs';
import TaskList from './TaskList';
import Header from './Header';
import styles from '../styles/TodoApp.module.css';

export default function TodoApp() {
  const todo = useTodo();

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <Header
          activeCount={todo.activeCount}
          completedCount={todo.completedCount}
        />
        <TaskInput
          input={todo.input}
          priority={todo.priority}
          onInputChange={todo.setInput}
          onPriorityChange={todo.setPriority}
          onAdd={todo.addTask}
        />
        <FilterTabs
          filter={todo.filter}
          onFilterChange={todo.setFilter}
        />
        <TaskList
          tasks={todo.filteredTasks}
          filter={todo.filter}
          animatingId={todo.animatingId}
          onToggle={todo.toggleTask}
          onDelete={todo.deleteTask}
          onClearCompleted={todo.clearCompleted}
          completedCount={todo.completedCount}
        />
      </div>
    </main>
  );
}
