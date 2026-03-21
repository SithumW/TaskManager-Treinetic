package com.example.TaskManagerBackend.controller;

import com.example.TaskManagerBackend.dto.TaskRequest;
import com.example.TaskManagerBackend.dto.TaskResponse;
import com.example.TaskManagerBackend.service.TaskService;
import jakarta.validation.Valid;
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


    //Add Task
    @PostMapping
    public ResponseEntity<TaskResponse> addTask(@Valid @RequestBody TaskRequest request, Authentication authentication) {

        TaskResponse taskResponse = taskService.addTask(request, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(taskResponse);
    }

    //Get the tasks of the current user
    @GetMapping
    public ResponseEntity<List<TaskResponse>> fetchTasks(Authentication authentication) {

        return ResponseEntity.ok(taskService.fetchTasks(authentication.getName()));

    }

    //Get task by ID
    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> fetchTaskById(@PathVariable Long id, Authentication authentication) {

        return taskService.fetchTaskById(id, authentication.getName())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());

    }


    //Update Task by ID
    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(@PathVariable Long id, @RequestBody TaskRequest task, Authentication authentication) {


        TaskResponse taskResponse = taskService.updateTask(id, task, authentication.getName());
        return ResponseEntity.ok(taskResponse);

    }

    //Delete task
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable long id, Authentication authentication) {

        taskService.deleteTask(id, authentication.getName());
        return ResponseEntity.noContent().build();


    }
}
