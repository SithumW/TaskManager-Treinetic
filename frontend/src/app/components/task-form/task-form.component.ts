import {Component, OnInit, ChangeDetectorRef} from '@angular/core'
import {ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {ActivatedRoute, Router, RouterModule} from '@angular/router';
import {TaskService} from '../../services/task.service';

@Component({
    selector: 'app-task-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './task-form.component.html',
    styleUrl: './task-form.component.css'
})

export class TaskFormComponent implements OnInit{
    taskForm!: FormGroup;
    taskId: number | null = null;
    errorMessage: string = '';
    successMessage: string = '';

    constructor(
        private fb:FormBuilder,
        private taskService: TaskService,
        private route: ActivatedRoute,
        private router:Router,
        private cdr: ChangeDetectorRef
    ) {}

    ngOnInit(): void {
        this.taskForm = this.fb.group({
            title: ['', Validators.required],
            description:[''],
            status: ['TO_DO', Validators.required]
        });
        this.taskId = this.route.snapshot.params['id'];

        if (this.taskId) {
            this.taskService.getTaskById(this.taskId).subscribe({
                next: (task) => this.taskForm.patchValue(task),
                error: (error) => {
                    this.errorMessage = `Failed to load task: ${error.message}`;
                    this.cdr.detectChanges();
                }
            });
        }
    }

    onSubmit(){
        console.log("On the submit functon")
        if (this.taskForm.invalid) return;
        this.errorMessage = '';

        if(this.taskId){
            this.taskService.updateTask(this.taskId, this.taskForm.value).subscribe({
                next: () => {
                    this.successMessage = 'Task Updated';
                    this.cdr.detectChanges();
                    setTimeout(() => {
                      this.router.navigate(['/']);
                    }, 1500);
                },
                error: (error) => {
                    this.errorMessage = `Failed to update task: ${error.message}`;
                    this.cdr.detectChanges();
                }
            });
        } else{
            this.taskService.createTask(this.taskForm.value).subscribe({
                next: () => {
                    this.successMessage = 'Task Added';
                    this.cdr.detectChanges();
                    setTimeout(() => {
                      this.router.navigate(['/']);
                    }, 1500);
                },
                error: (error) => {
                    this.errorMessage = `Failed to create task: ${error.message}`;
                    this.cdr.detectChanges();
                }
            });
        }
    }
}