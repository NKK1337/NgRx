import { createFeatureSelector, createSelector } from '@ngrx/store';
import { USERS_FEATURE_KEY, UsersState } from './user.reducer';

export const selectUsersState = createFeatureSelector<UsersState>(USERS_FEATURE_KEY);

export const selectUsers = createSelector(selectUsersState, (s) => s.items);
export const selectUsersLoading = createSelector(selectUsersState, (s) => s.loading);

export const selectUserNames = createSelector(selectUsers, (users) =>
  Object.fromEntries(users.map((u) => [u.id, u.name])) as Record<number, string>,
);
