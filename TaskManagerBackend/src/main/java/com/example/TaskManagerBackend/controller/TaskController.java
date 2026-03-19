package com.example.TaskManagerBackend.controller;

import com.example.TaskManagerBackend.dto.TaskRequest;
import com.example.TaskManagerBackend.dto.TaskResponse;
import com.example.TaskManagerBackend.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.net.Authenticator;
import java.util.List;

@Controller
@RequestMapping("/api/task")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @PostMapping
    public ResponseEntity<String> addTask(@RequestBody TaskRequest request, Authentication authentication) {

        if (taskService.addTask(request,authentication.getName())){
            return ResponseEntity.status(HttpStatus.CREATED).build();

        } else {
            return ResponseEntity.badRequest().body("Task insertion failed");
        }

    }

    //Get the tasks of the current user
    @GetMapping
    public ResponseEntity<List<TaskResponse>> fetchTasks(Authentication authentication) {

        return ResponseEntity.ok(taskService.fetchTasks(authentication.getName()));

    }

    //Get task by Id (Current user)
    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> fetchTaskById(@PathVariable Long id,Authentication authentication){


        return taskService.fetchTaskById(id,authentication.getName())
                .map(ResponseEntity::ok)
                .orElseGet(()-> ResponseEntity.notFound().build());


    }

    //update
    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(@PathVariable Long id, @RequestBody TaskRequest task, Authentication authentication){
        return taskService.updateTask(id,task,authentication.getName())
                .map(ResponseEntity::ok)
                .orElseGet(()->ResponseEntity.notFound().build());

    }

    //Delete
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable long id, Authentication authentication){

        boolean isTaskDeleted = taskService.deleteTask(id, authentication.getName());

        return isTaskDeleted? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

}
