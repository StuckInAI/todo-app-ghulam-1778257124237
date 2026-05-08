import styles from './TodoStats.module.css';

type TodoStatsProps = {
  activeCount: number;
  completedCount: number;
  allCompleted: boolean;
  onToggleAll: () => void;
  onClearCompleted: () => void;
};

export default function TodoStats({
  activeCount,
  completedCount,
  allCompleted,
  onToggleAll,
  onClearCompleted,
}: TodoStatsProps) {
  return (
    <div className={styles.stats}>
      <div className={styles.counts}>
        <span className={styles.badge}>
          <span className={styles.dot} style={{ background: 'var(--color-primary)' }} />
          {activeCount} active
        </span>
        <span className={styles.badge}>
          <span className={styles.dot} style={{ background: 'var(--color-success)' }} />
          {completedCount} done
        </span>
      </div>
      <div className={styles.actions}>
        <button className={styles.actionBtn} onClick={onToggleAll}>
          {allCompleted ? 'Uncheck all' : 'Check all'}
        </button>
        {completedCount > 0 && (
          <button className={styles.actionBtn} onClick={onClearCompleted}>
            Clear done
          </button>
        )}
      </div>
    </div>
  );
}
