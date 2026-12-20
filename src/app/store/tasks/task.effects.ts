import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, concatMap, map, mergeMap, of, switchMap } from 'rxjs';
import { toErrorMessage } from '../../core/http-error';
import { TaskService } from '../../services/task.service';
import { TaskActions } from './task.actions';

@Injectable()
export class TaskEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(TaskService);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.load),
      switchMap(({ userId }) =>
        this.api.getAll(userId).pipe(
          map((tasks) => TaskActions.loadSuccess({ tasks })),
          catchError((e) => of(TaskActions.loadFailure({ error: toErrorMessage(e) }))),
        ),
      ),
    ),
  );

  reloadOnUserFilter$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.setUserFilter),
      map(({ userId }) => TaskActions.load({ userId })),
    ),
  );

  add$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.add),
      concatMap(({ draft }) =>
        this.api.create(draft).pipe(
          map((task) => TaskActions.addSuccess({ task })),
          catchError((e) => of(TaskActions.addFailure({ error: toErrorMessage(e) }))),
        ),
      ),
    ),
  );

  update$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.update),
      concatMap(({ id, changes }) =>
        this.api.update(id, changes).pipe(
          map((task) => TaskActions.updateSuccess({ task })),
          catchError((e) => of(TaskActions.updateFailure({ error: toErrorMessage(e) }))),
        ),
      ),
    ),
  );

  remove$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.remove),
      mergeMap(({ id }) =>
        this.api.delete(id).pipe(
          map(() => TaskActions.removeSuccess({ id })),
          catchError((e) => of(TaskActions.removeFailure({ error: toErrorMessage(e) }))),
        ),
      ),
    ),
  );
}
