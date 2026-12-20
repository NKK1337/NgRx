import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { toErrorMessage } from '../../core/http-error';
import { UserService } from '../../services/user.service';
import { UserActions } from './user.actions';

@Injectable()
export class UserEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(UserService);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.load),
      switchMap(() =>
        this.api.getAll().pipe(
          map((users) => UserActions.loadSuccess({ users })),
          catchError((e) => of(UserActions.loadFailure({ error: toErrorMessage(e) }))),
        ),
      ),
    ),
  );
}
