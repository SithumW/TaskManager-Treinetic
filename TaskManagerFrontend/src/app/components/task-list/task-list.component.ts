import {ChangeDetectorRef, Component,OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';

import {TaskService} from '../../services/task.service';
import {Task} from '../../models/task';


@Component({


    selector: 'app-task-list',
    standalone:true,
    imports: [CommonModule, RouterModule],
    templateUrl: './task-list.component.html'

})
export class TaskListComponent implements OnInit {
    tasks : Task[] = [];

    constructor(private taskService: TaskService, private cdr: ChangeDetectorRef) {}

    ngOnInit() : void {
        this.loadTasks();
    }

    loadTasks(){
        this.taskService.getAllTasks().subscribe(data=> {
            this.tasks=data;
            console.log(data);
            this.cdr.detectChanges();
        })

    }
    deleteTask(id: number) {
        this.taskService.deleteTask(id).subscribe(()=>{
            this.loadTasks();
        })
    }
}