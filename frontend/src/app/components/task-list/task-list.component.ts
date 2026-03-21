import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule, Router} from '@angular/router';
import {MatDialog} from '@angular/material/dialog';

import {TaskService} from '../../services/task.service';
import {Auth} from '../../services/auth'
import {Task} from '../../models/task';
import { TaskDetailsDialogComponent } from './task-details-dialog';

@Component({
    selector: 'app-task-list',
    standalone:true,
    imports: [CommonModule, RouterModule],
    templateUrl: './task-list.component.html',
    styleUrl: './task-list.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskListComponent implements OnInit {
    tasks : Task[] = [];
    filteredTasks: any[] = [];
    selectedStatus: string= 'ALL';
    errorMessage: string = '';
    successMessage: string = '';
    firstName: string = '';
    readonly dialog = inject(MatDialog);

    constructor(private taskService: TaskService, private cdr: ChangeDetectorRef, private authService: Auth, private router: Router) {
        this.firstName = this.authService.getFirstName();
    }

    ngOnInit() : void {
        this.loadTasks();
    }

    loadTasks(){
        this.taskService.getAllTasks().subscribe({
            next: (data) => {
                this.tasks = data;
                this.filteredTasks=data; //all(initial)
                console.log(data);
                this.successMessage = '';
                this.errorMessage = '';
                this.cdr.detectChanges();
            },
            error: (error) => {
                this.errorMessage = `Failed to load tasks: ${error.message}`;
                this.successMessage = '';
                this.cdr.detectChanges();
            }
        });
    }

    setFilter(status: string) {
        this.selectedStatus = status;
        if (status === 'ALL') {
            this.filteredTasks = this.tasks;
        } else {
            this.filteredTasks = this.tasks.filter(
                task => task.status === status
            );
        }
    }

    openTaskDetails(task: Task) {
        this.dialog.open(TaskDetailsDialogComponent, {
            data: task,
            width: '400px'
        });
    }

    deleteTask(id: number) {
        this.errorMessage = '';
        this.taskService.deleteTask(id).subscribe({
            next: () => {
                this.successMessage = 'Task Deleted';
                this.cdr.detectChanges();
                setTimeout(() => {
                  this.loadTasks();
                }, 1500);
            },
            error: (error) => {
                this.errorMessage = `Failed to delete task: ${error.message}`;
                this.cdr.detectChanges();
            }
        });
    }

    logout() {
        this.errorMessage = '';
        this.authService.logout();
        this.successMessage = 'Logged Out';
        this.cdr.detectChanges();
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
    }
}