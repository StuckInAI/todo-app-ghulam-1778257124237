import { useState, useEffect } from 'react';
import { CheckSquare } from 'lucide-react';
import type { Todo, FilterType } from '@/types';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFilter from '@/components/TodoFilter';
import TodoStats from '@/components/TodoStats';
import styles from './TodoPage.module.css';

const STORAGE_KEY = 'todo-app-todos';

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Todo[];
  } catch {
    return [];
  }
}

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function handleAdd(text: string) {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }

  function handleToggle(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function handleDelete(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function handleEdit(id: string, text: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text } : t))
    );
  }

  function handleClearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  function handleToggleAll() {
    const allCompleted = todos.every((t) => t.completed);
    setTodos((prev) => prev.map((t) => ({ ...t, completed: !allCompleted })));
  }

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.logo}>
            <CheckSquare size={32} color="var(--color-primary)" />
          </div>
          <h1 className={styles.title}>My Todos</h1>
          <p className={styles.subtitle}>Stay organized and productive</p>
        </header>

        <main className={styles.main}>
          <TodoInput onAdd={handleAdd} />

          {todos.length > 0 && (
            <>
              <TodoStats
                activeCount={activeCount}
                completedCount={completedCount}
                onToggleAll={handleToggleAll}
                onClearCompleted={handleClearCompleted}
                allCompleted={todos.length > 0 && todos.every((t) => t.completed)}
              />
              <TodoFilter filter={filter} onFilterChange={setFilter} />
              <TodoList
                todos={filtered}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </>
          )}

          {todos.length === 0 && (
            <div className={styles.empty}>
              <p className={styles.emptyText}>No todos yet. Add one above!</p>
            </div>
          )}

          {todos.length > 0 && filtered.length === 0 && (
            <div className={styles.empty}>
              <p className={styles.emptyText}>No todos match this filter.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
