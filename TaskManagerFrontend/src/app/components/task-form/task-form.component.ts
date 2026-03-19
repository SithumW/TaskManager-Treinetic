import {Component, OnInit} from '@angular/core'
import {ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {ActivatedRoute, Router} from '@angular/router';
import {TaskService} from '../../services/task.service';

@Component({
    selector: 'app-task-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './task-form.component.html'


})

export class TaskFormComponent implements OnInit{
    taskForm!: FormGroup;
    taskId: number | null = null;


    constructor(
        private fb:FormBuilder,
        private taskService: TaskService,
        private route: ActivatedRoute,
        private router:Router
    ) {}


    ngOnInit(): void {
        this.taskForm = this.fb.group({
            title: ['', Validators.required],
            description:[''],
            status: ['TO_DO']
        });
        this.taskId = this.route.snapshot.params['id'];



        if (this.taskId) {
            this.taskService.getTaskById(this.taskId).subscribe(task => {
                this.taskForm.patchValue(task);
            });
        }
    }

    onSubmit(){
        console.log("On the submit functon")
        if (this.taskForm.invalid) return;

        if(this.taskId){
            this.taskService.updateTask(this.taskId, this.taskForm.value)
            .subscribe(()=> this.router.navigate(['/']));
        } else{
            this.taskService.createTask(this.taskForm.value)
            .subscribe(()=> this.router.navigate(['/']))
        }
    }


}