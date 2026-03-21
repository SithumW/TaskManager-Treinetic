import {Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Observable, throwError} from 'rxjs';
import {Task} from '../models/task';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

interface ErrorResponse {
    error?: string;
    details?: string;
}

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    private apiUrl = `${environment.apiUrl}/api/task`;

    constructor(private http: HttpClient) {}

    private handleError(error: HttpErrorResponse) {
        let errorMessage = 'An error occurred';

        if (error.error instanceof ErrorEvent) {
            errorMessage = error.error.message;
        } else {

            const backendError = error.error as ErrorResponse;
            errorMessage = backendError.error || error.statusText || 'An error occurred';
        }

        console.error('Error:', errorMessage, error);
        return throwError(() => new Error(errorMessage));
    }

    getAllTasks(): Observable<Task[]> {
        return this.http.get<Task[]>(this.apiUrl).pipe(
            catchError(error => this.handleError(error))
        );
    }

    getTaskById(id: number): Observable<Task> {
        return this.http.get<Task>(`${this.apiUrl}/${id}`).pipe(
            catchError(error => this.handleError(error))
        );
    }

    createTask(task: Task): Observable<Task> {
        return this.http.post<Task>(this.apiUrl, task).pipe(
            catchError(error => this.handleError(error))
        );
    }

    updateTask(id: number, task: Task): Observable<Task> {
        return this.http.put<Task>(`${this.apiUrl}/${id}`, task).pipe(
            catchError(error => this.handleError(error))
        );
    }

    deleteTask(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
            catchError(error => this.handleError(error))
        );
    }
}