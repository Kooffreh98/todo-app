'use client';

import { useState } from 'react';

const INITIAL_TASKS = [
  { id: 1, text: 'Review quarterly performance report', completed: false, priority: 'high' },
  { id: 2, text: 'Update team on project milestones', completed: true, priority: 'medium' },
  { id: 3, text: 'Schedule onboarding session for new hires', completed: false, priority: 'medium' },
  { id: 4, text: 'Respond to client emails', completed: false, priority: 'low' },
];

export function useTodo() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('All');
  const [priority, setPriority] = useState('medium');
  const [animatingId, setAnimatingId] = useState(null);

  const addTask = () => {
    const text = input.trim();
    if (!text) return;
    const newTask = { id: Date.now(), text, completed: false, priority };
    setTasks((prev) => [newTask, ...prev]);
    setInput('');
  };

  const toggleTask = (id) => {
    setAnimatingId(id);
    setTimeout(() => setAnimatingId(null), 400);
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'Active') return !t.completed;
    if (filter === 'Completed') return t.completed;
    return true;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  return {
    input,
    setInput,
    filter,
    setFilter,
    priority,
    setPriority,
    animatingId,
    filteredTasks,
    activeCount,
    completedCount,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
  };
}
