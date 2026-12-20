import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { TaskStatus } from '../models/task.model';
import { TaskActions } from '../store/tasks/task.actions';
import { selectEditingTask, selectError, selectFormOpen, selectSaving } from '../store/tasks/task.selectors';
import { selectUsers } from '../store/users/user.selectors';

@Component({
  selector: 'app-task-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    @if (open()) {
      <div class="backdrop" (click)="close()">
        <form class="dialog" [formGroup]="form" (ngSubmit)="submit()" (click)="$event.stopPropagation()">
          <h2>{{ editing() ? 'დავალების რედაქტირება' : 'ახალი დავალება' }}</h2>

          @if (error(); as err) {
            <div class="err" role="alert">{{ err }}</div>
          }

          <label>
            სათაური
            <input formControlName="title" placeholder="რა უნდა გაკეთდეს?" />
            @if (form.controls.title.touched && form.controls.title.invalid) {
              <small class="err-text">სათაური სავალდებულოა (მინ. 3 სიმბოლო)</small>
            }
          </label>

          <label>
            მომხმარებელი
            <select formControlName="user_id" [attr.disabled]="editing() ? '' : null">
              <option [ngValue]="null" disabled>აირჩიეთ...</option>
              @for (u of users(); track u.id) {
                <option [ngValue]="u.id">{{ u.name }}</option>
              }
            </select>
          </label>

          <div class="row">
            <label>
              ვადა
              <input type="date" formControlName="due_on" />
            </label>
            <label>
              სტატუსი
              <select formControlName="status">
                <option value="pending">მიმდინარე</option>
                <option value="completed">დასრულებული</option>
              </select>
            </label>
          </div>

          <div class="actions">
            <button type="button" class="ghost" (click)="close()">გაუქმება</button>
            <button type="submit" [disabled]="saving()">{{ saving() ? 'ინახება...' : 'შენახვა' }}</button>
          </div>
        </form>
      </div>
    }
  `,
  styles: `
    .backdrop { position: fixed; inset: 0; background: #0006; display: grid; place-items: center; padding: 16px; z-index: 10; }
    .dialog { background: var(--surface); border-radius: 14px; padding: 24px; width: min(480px, 100%); display: grid; gap: 14px; }
    h2 { margin: 0; font-size: 20px; }
    label { display: grid; gap: 6px; font-size: 13px; color: var(--muted); }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px; }
    .err { background: #ef444418; color: #b91c1c; padding: 10px 12px; border-radius: 8px; font-size: 13px; }
    .err-text { color: #b91c1c; }
  `,
})
export class TaskFormComponent {
  private readonly store = inject(Store);
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly open = this.store.selectSignal(selectFormOpen);
  readonly editing = this.store.selectSignal(selectEditingTask);
  readonly saving = this.store.selectSignal(selectSaving);
  readonly error = this.store.selectSignal(selectError);
  readonly users = this.store.selectSignal(selectUsers);

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    user_id: [null as number | null, Validators.required],
    due_on: [''],
    status: ['pending' as TaskStatus],
  });

  constructor() {
    effect(() => {
      if (!this.open()) return;
      const t = this.editing();
      this.form.reset({
        title: t?.title ?? '',
        user_id: t?.user_id ?? null,
        due_on: t?.due_on?.slice(0, 10) ?? '',
        status: t?.status ?? 'pending',
      });
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const due_on = v.due_on ? new Date(v.due_on).toISOString() : null;
    const t = this.editing();

    if (t) {
      this.store.dispatch(TaskActions.update({ id: t.id, changes: { title: v.title, due_on, status: v.status } }));
    } else {
      this.store.dispatch(TaskActions.add({ draft: { title: v.title, user_id: v.user_id!, due_on, status: v.status } }));
    }
  }

  close() {
    this.store.dispatch(TaskActions.closeForm());
  }
}
