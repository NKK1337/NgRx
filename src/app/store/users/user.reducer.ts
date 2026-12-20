import { createReducer, on } from '@ngrx/store';
import { User } from '../../models/user.model';
import { UserActions } from './user.actions';

export const USERS_FEATURE_KEY = 'users';

export interface UsersState {
  items: User[];
  loading: boolean;
  error: string | null;
}

export const initialState: UsersState = { items: [], loading: false, error: null };

export const usersReducer = createReducer(
  initialState,
  on(UserActions.load, (s) => ({ ...s, loading: true, error: null })),
  on(UserActions.loadSuccess, (s, { users }) => ({ ...s, loading: false, items: users })),
  on(UserActions.loadFailure, (s, { error }) => ({ ...s, loading: false, error })),
);
