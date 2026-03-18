package com.example.TaskManagerBackend.controller;

import com.example.TaskManagerBackend.dto.TaskRequest;
import com.example.TaskManagerBackend.dto.TaskResponse;
import com.example.TaskManagerBackend.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/api/task")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @PostMapping
    public ResponseEntity<String> addTask(@RequestBody TaskRequest request) {

        if (taskService.addTask(request)) {
            return ResponseEntity.status(HttpStatus.CREATED).build();

        } else {
            return ResponseEntity.badRequest().body("Task insertion failed");
        }

    }

    @GetMapping
    public ResponseEntity<List<TaskResponse>> fetchTasks() {

        return ResponseEntity.ok(taskService.fetchTasks());

    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> fetchTaskById(@PathVariable Long id){


        return taskService.fetchTaskById(id)
                .map(ResponseEntity::ok)
                .orElseGet(()-> ResponseEntity.notFound().build());


    }

    //update
    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(@PathVariable Long id, @RequestBody TaskRequest task){
        return taskService.updateTask(id,task)
                .map(ResponseEntity::ok)
                .orElseGet(()->ResponseEntity.notFound().build());

    }

    //Delete
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable long id){

        boolean isTaskDeleted = taskService.deleteTask(id);

        return isTaskDeleted? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

}
