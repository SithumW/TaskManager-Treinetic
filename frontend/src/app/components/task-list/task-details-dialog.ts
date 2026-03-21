import { Component, Inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-details-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule,
  ],
  template: `
    <h2 mat-dialog-title>Task Details</h2>
    <mat-dialog-content>
      <div class="task-details">
        <div class="detail-item">
          <strong>Title:</strong>
          <p>{{ data.title }}</p>
        </div>
        <div class="detail-item">
          <strong>Description:</strong>
          <p>{{ data.description }}</p>
        </div>
        <div class="detail-item">
          <strong>Status:</strong>
          <p>
            <span
              class="badge"
              [ngClass]="{
                'badge-todo': data.status === 'TO_DO',
                'badge-in-progress': data.status === 'IN_PROGRESS',
                'badge-done': data.status === 'DONE'
              }">
              {{ data.status }}
            </span>
          </p>
        </div>
        <div class="detail-item" *ngIf="data.createdAt">
          <strong>Created:</strong>
          <p>{{ data.createdAt | date: 'medium' }}</p>
        </div>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button matDialogClose>Close</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .task-details {
      padding: 20px 0;
    }

    .detail-item {
      margin-bottom: 15px;
    }

    .detail-item strong {
      display: block;
      margin-bottom: 5px;
      color: #333;
    }

    .detail-item p {
      margin: 0;
      color: #666;
      padding-left: 10px;
      border-left: 3px solid #007bff;
    }

    .badge {
      padding: 5px 10px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
      color: white;
    }

    .badge-todo {
      background-color: #dc3545;
    }

    .badge-in-progress {
      background-color: #ffc107;
      color: #333;
    }

    .badge-done {
      background-color: #28a745;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskDetailsDialogComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: Task) {}
}
