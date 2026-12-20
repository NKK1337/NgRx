import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { authInterceptor } from './core/auth.interceptor';
import { TaskEffects } from './store/tasks/task.effects';
import { TASKS_FEATURE_KEY, tasksReducer } from './store/tasks/task.reducer';
import { UserEffects } from './store/users/user.effects';
import { USERS_FEATURE_KEY, usersReducer } from './store/users/user.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideStore({
      [TASKS_FEATURE_KEY]: tasksReducer,
      [USERS_FEATURE_KEY]: usersReducer,
    }),
    provideEffects([TaskEffects, UserEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
  ],
};
