import { HttpErrorResponse } from '@angular/common/http';

export function toErrorMessage(err: unknown): string {
  if (!(err instanceof HttpErrorResponse)) return 'უცნობი შეცდომა';
  if (err.status === 0) return 'სერვერთან კავშირი ვერ დამყარდა';
  if (err.status === 401) return 'ავტორიზაცია ვერ მოხერხდა (შეამოწმეთ ტოკენი)';
  if (err.status === 429) return 'ძალიან ბევრი მოთხოვნა, სცადეთ ერთი წუთის შემდეგ';
  const body = err.error;
  if (Array.isArray(body) && body[0]?.message) {
    return body.map((e: { field?: string; message: string }) => `${e.field ?? ''} ${e.message}`.trim()).join('; ');
  }
  return body?.message ?? err.message;
}
