import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { StatusFilter } from '../models/task.model';
import { TaskActions } from '../store/tasks/task.actions';
import { selectSearch, selectStatusFilter, selectUserFilter } from '../store/tasks/task.selectors';
import { selectUsers } from '../store/users/user.selectors';

@Component({
  selector: 'app-task-filters',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="filters">
      <input
        type="search"
        placeholder="ძებნა სათაურით..."
        [value]="search()"
        (input)="onSearch($event)"
      />

      <select [value]="status()" (change)="onStatus($event)">
        <option value="all">ყველა სტატუსი</option>
        <option value="pending">მიმდინარე</option>
        <option value="completed">დასრულებული</option>
      </select>

      <select [value]="userId() ?? ''" (change)="onUser($event)">
        <option value="">ყველა მომხმარებელი</option>
        @for (u of users(); track u.id) {
          <option [value]="u.id">{{ u.name }}</option>
        }
      </select>
    </div>
  `,
  styles: `
    .filters { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 12px; }
    @media (max-width: 700px) { .filters { grid-template-columns: 1fr; } }
  `,
})
export class TaskFiltersComponent {
  private readonly store = inject(Store);

  readonly search = this.store.selectSignal(selectSearch);
  readonly status = this.store.selectSignal(selectStatusFilter);
  readonly userId = this.store.selectSignal(selectUserFilter);
  readonly users = this.store.selectSignal(selectUsers);

  onSearch(e: Event) {
    this.store.dispatch(TaskActions.setSearch({ search: (e.target as HTMLInputElement).value }));
  }

  onStatus(e: Event) {
    this.store.dispatch(TaskActions.setStatusFilter({ status: (e.target as HTMLSelectElement).value as StatusFilter }));
  }

  onUser(e: Event) {
    const v = (e.target as HTMLSelectElement).value;
    this.store.dispatch(TaskActions.setUserFilter({ userId: v ? Number(v) : null }));
  }
}
