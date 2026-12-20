import { createFeatureSelector, createSelector } from '@ngrx/store';
import { Task } from '../../models/task.model';
import { selectUserNames } from '../users/user.selectors';
import { TASKS_FEATURE_KEY, TasksState } from './task.reducer';

export const selectTasksState = createFeatureSelector<TasksState>(TASKS_FEATURE_KEY);

export const selectAllTasks = createSelector(selectTasksState, (s) => s.items);
export const selectLoading = createSelector(selectTasksState, (s) => s.loading);
export const selectSaving = createSelector(selectTasksState, (s) => s.saving);
export const selectError = createSelector(selectTasksState, (s) => s.error);
export const selectStatusFilter = createSelector(selectTasksState, (s) => s.statusFilter);
export const selectSearch = createSelector(selectTasksState, (s) => s.search);
export const selectUserFilter = createSelector(selectTasksState, (s) => s.userId);
export const selectFormOpen = createSelector(selectTasksState, (s) => s.formOpen);
export const selectEditingId = createSelector(selectTasksState, (s) => s.editingId);

export const selectEditingTask = createSelector(
  selectAllTasks,
  selectEditingId,
  (items, id): Task | null => (id === null ? null : (items.find((t) => t.id === id) ?? null)),
);

export const selectFilteredTasks = createSelector(
  selectAllTasks,
  selectStatusFilter,
  selectSearch,
  (items, status, search) => {
    const q = search.trim().toLowerCase();
    return items.filter(
      (t) => (status === 'all' || t.status === status) && (!q || t.title.toLowerCase().includes(q)),
    );
  },
);

export interface TaskView {
  task: Task;
  userName: string;
}

export const selectTaskViews = createSelector(
  selectFilteredTasks,
  selectUserNames,
  (tasks, names): TaskView[] =>
    tasks.map((task) => ({ task, userName: names[task.user_id] ?? `User #${task.user_id}` })),
);

export const selectCounts = createSelector(selectAllTasks, (items) => ({
  total: items.length,
  pending: items.filter((t) => t.status === 'pending').length,
  completed: items.filter((t) => t.status === 'completed').length,
}));
