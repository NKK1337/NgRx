import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { StatusFilter, Task, TaskDraft } from '../../models/task.model';

export const TaskActions = createActionGroup({
  source: 'Tasks',
  events: {
    'Load': props<{ userId: number | null }>(),
    'Load Success': props<{ tasks: Task[] }>(),
    'Load Failure': props<{ error: string }>(),

    'Add': props<{ draft: TaskDraft }>(),
    'Add Success': props<{ task: Task }>(),
    'Add Failure': props<{ error: string }>(),

    'Update': props<{ id: number; changes: Partial<TaskDraft> }>(),
    'Update Success': props<{ task: Task }>(),
    'Update Failure': props<{ error: string }>(),

    'Remove': props<{ id: number }>(),
    'Remove Success': props<{ id: number }>(),
    'Remove Failure': props<{ error: string }>(),

    'Set Status Filter': props<{ status: StatusFilter }>(),
    'Set Search': props<{ search: string }>(),
    'Set User Filter': props<{ userId: number | null }>(),

    'Open Form': props<{ id: number | null }>(),
    'Close Form': emptyProps(),

    'Clear Error': emptyProps(),
  },
});
