import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Task } from '../models/task.model';
import { TaskActions } from '../store/tasks/task.actions';
import { selectError, selectLoading, selectSaving, selectTaskViews, selectUserFilter } from '../store/tasks/task.selectors';

@Component({
  selector: 'app-task-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe],
  template: `
    @if (error(); as err) {
      <div class="banner error" role="alert">
        <span>{{ err }}</span>
        <span class="spacer"></span>
        <button (click)="retry()">თავიდან ცდა</button>
        <button class="ghost" (click)="dismiss()">✕</button>
      </div>
    }

    @if (loading()) {
      <div class="state"><span class="spinner"></span> იტვირთება...</div>
    } @else if (views().length === 0 && !error()) {
      <div class="state">დავალებები ვერ მოიძებნა</div>
    } @else {
      <ul class="list" [class.busy]="saving()">
        @for (v of views(); track v.task.id) {
          <li class="item" [class.done]="v.task.status === 'completed'">
            <input
              type="checkbox"
              [checked]="v.task.status === 'completed'"
              [disabled]="saving()"
              (change)="toggle(v.task)"
              aria-label="სტატუსის შეცვლა"
            />
            <div class="body">
              <div class="title">{{ v.task.title }}</div>
              <div class="meta">
                <span>👤 {{ v.userName }}</span>
                @if (v.task.due_on) {
                  <span>📅 {{ v.task.due_on | date: 'dd.MM.yyyy' }}</span>
                }
                <span class="badge" [class.ok]="v.task.status === 'completed'">
                  {{ v.task.status === 'completed' ? 'დასრულებული' : 'მიმდინარე' }}
                </span>
              </div>
            </div>
            <button class="ghost" (click)="edit(v.task.id)">რედაქტირება</button>
            <button class="ghost danger" [disabled]="saving()" (click)="remove(v.task)">წაშლა</button>
          </li>
        }
      </ul>
    }
  `,
  styles: `
    .list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
    .list.busy { opacity: .6; pointer-events: none; }
    .item { display: flex; align-items: center; gap: 14px; padding: 14px 16px; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; }
    .item.done .title { text-decoration: line-through; color: var(--muted); }
    .body { flex: 1; min-width: 0; }
    .title { font-weight: 600; overflow-wrap: anywhere; }
    .meta { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 4px; font-size: 13px; color: var(--muted); }
    .badge { padding: 1px 8px; border-radius: 999px; background: #f59e0b22; color: #b45309; }
    .badge.ok { background: #10b98122; color: #047857; }
    .state { padding: 48px 0; text-align: center; color: var(--muted); }
    .spinner { display: inline-block; width: 16px; height: 16px; border: 2px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin .7s linear infinite; vertical-align: -3px; margin-right: 8px; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .banner { display: flex; align-items: center; gap: 8px; padding: 12px 16px; margin-bottom: 12px; border-radius: 10px; }
    .banner.error { background: #ef444418; color: #b91c1c; border: 1px solid #ef444455; }
    .spacer { flex: 1; }
  `,
})
export class TaskListComponent {
  private readonly store = inject(Store);

  readonly views = this.store.selectSignal(selectTaskViews);
  readonly loading = this.store.selectSignal(selectLoading);
  readonly saving = this.store.selectSignal(selectSaving);
  readonly error = this.store.selectSignal(selectError);
  private readonly userId = this.store.selectSignal(selectUserFilter);

  toggle(task: Task) {
    const status = task.status === 'completed' ? 'pending' : 'completed';
    this.store.dispatch(TaskActions.update({ id: task.id, changes: { status } }));
  }

  edit(id: number) {
    this.store.dispatch(TaskActions.openForm({ id }));
  }

  remove(task: Task) {
    if (confirm(`წავშალო „${task.title}“?`)) {
      this.store.dispatch(TaskActions.remove({ id: task.id }));
    }
  }

  retry() {
    this.store.dispatch(TaskActions.load({ userId: this.userId() }));
  }

  dismiss() {
    this.store.dispatch(TaskActions.clearError());
  }
}
