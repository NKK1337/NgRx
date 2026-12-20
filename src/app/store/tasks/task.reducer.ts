import { createReducer, on } from '@ngrx/store';
import { StatusFilter, Task } from '../../models/task.model';
import { TaskActions } from './task.actions';

export const TASKS_FEATURE_KEY = 'tasks';

export interface TasksState {
  items: Task[];
  loading: boolean;
  saving: boolean;
  error: string | null;
  statusFilter: StatusFilter;
  search: string;
  userId: number | null;
  formOpen: boolean;
  editingId: number | null;
}

export const initialState: TasksState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
  statusFilter: 'all',
  search: '',
  userId: null,
  formOpen: false,
  editingId: null,
};

export const tasksReducer = createReducer(
  initialState,

  on(TaskActions.load, (s) => ({ ...s, loading: true, error: null })),
  on(TaskActions.loadSuccess, (s, { tasks }) => ({ ...s, loading: false, items: tasks })),
  on(TaskActions.loadFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(TaskActions.add, TaskActions.update, TaskActions.remove, (s) => ({ ...s, saving: true, error: null })),

  on(TaskActions.addSuccess, (s, { task }) => ({
    ...s,
    saving: false,
    formOpen: false,
    editingId: null,
    items: s.userId === null || s.userId === task.user_id ? [task, ...s.items] : s.items,
  })),
  on(TaskActions.updateSuccess, (s, { task }) => ({
    ...s,
    saving: false,
    formOpen: false,
    editingId: null,
    items: s.items.map((t) => (t.id === task.id ? task : t)),
  })),
  on(TaskActions.removeSuccess, (s, { id }) => ({
    ...s,
    saving: false,
    items: s.items.filter((t) => t.id !== id),
  })),

  on(TaskActions.addFailure, TaskActions.updateFailure, TaskActions.removeFailure, (s, { error }) => ({
    ...s,
    saving: false,
    error,
  })),

  on(TaskActions.setStatusFilter, (s, { status }) => ({ ...s, statusFilter: status })),
  on(TaskActions.setSearch, (s, { search }) => ({ ...s, search })),
  on(TaskActions.setUserFilter, (s, { userId }) => ({ ...s, userId })),

  on(TaskActions.openForm, (s, { id }) => ({ ...s, formOpen: true, editingId: id, error: null })),
  on(TaskActions.closeForm, (s) => ({ ...s, formOpen: false, editingId: null })),

  on(TaskActions.clearError, (s) => ({ ...s, error: null })),
);
