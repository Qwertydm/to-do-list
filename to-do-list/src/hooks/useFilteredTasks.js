import { useMemo } from 'react';

export function useFilteredTasks(tasks, filter) {
  return useMemo(() => {
    if (filter === 'active') return tasks.filter((item) => !item.completed);
    if (filter === 'completed') return tasks.filter((item) => item.completed);
    return tasks;
  }, [tasks, filter]);
}
