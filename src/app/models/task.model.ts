export type TaskStatus = 'pending' | 'completed';
export type StatusFilter = 'all' | TaskStatus;

export interface Task {
  id: number;
  user_id: number;
  title: string;
  due_on: string | null;
  status: TaskStatus;
}

export type TaskDraft = Omit<Task, 'id'>;
