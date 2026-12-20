import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { TaskFiltersComponent } from './components/task-filters.component';
import { TaskFormComponent } from './components/task-form.component';
import { TaskListComponent } from './components/task-list.component';
import { TaskActions } from './store/tasks/task.actions';
import { selectCounts } from './store/tasks/task.selectors';
import { UserActions } from './store/users/user.actions';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TaskFiltersComponent, TaskListComponent, TaskFormComponent],
  template: `
    <main class="page">
      <header class="head">
        <div>
          <h1>დავალებები</h1>
          <p class="muted">
            სულ {{ counts().total }} · მიმდინარე {{ counts().pending }} · დასრულებული {{ counts().completed }}
          </p>
        </div>
        <button (click)="add()">+ ახალი დავალება</button>
      </header>

      <app-task-filters />
      <app-task-list />
      <app-task-form />
    </main>
  `,
  styles: `
    .page { max-width: 860px; margin: 0 auto; padding: 32px 16px 64px; display: grid; gap: 20px; }
    .head { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
    h1 { margin: 0; font-size: 28px; }
    .muted { margin: 4px 0 0; color: var(--muted); font-size: 14px; }
  `,
})
export class App implements OnInit {
  private readonly store = inject(Store);
  readonly counts = this.store.selectSignal(selectCounts);

  ngOnInit() {
    this.store.dispatch(UserActions.load());
    this.store.dispatch(TaskActions.load({ userId: null }));
  }

  add() {
    this.store.dispatch(TaskActions.openForm({ id: null }));
  }
}
