import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Task, TaskDraft } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  getAll(userId: number | null): Observable<Task[]> {
    const url = userId ? `${this.base}/users/${userId}/todos` : `${this.base}/todos`;
    return this.http.get<Task[]>(url, { params: { per_page: 100 } });
  }

  create(draft: TaskDraft): Observable<Task> {
    return this.http.post<Task>(`${this.base}/users/${draft.user_id}/todos`, {
      title: draft.title,
      due_on: draft.due_on,
      status: draft.status,
    });
  }

  update(id: number, changes: Partial<TaskDraft>): Observable<Task> {
    return this.http.patch<Task>(`${this.base}/todos/${id}`, changes);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/todos/${id}`);
  }
}
