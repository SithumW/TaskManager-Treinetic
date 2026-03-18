package com.example.TaskManagerBackend.service;


import com.example.TaskManagerBackend.dto.TaskRequest;
import com.example.TaskManagerBackend.dto.TaskResponse;
import com.example.TaskManagerBackend.model.Task;
import com.example.TaskManagerBackend.repository.TaskRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@RequiredArgsConstructor
@Service
@Transactional
public class TaskService {


private final TaskRepository taskRepository;



//Create
public boolean addTask(TaskRequest request){

    try{

        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        taskRepository.save(task);

        return true;

    }catch(Exception e){
        System.out.println("Error Occurred While Inserting Task");
        return  false;
    }

}

//Retrieve all
public List<TaskResponse> fetchTasks(){

    return taskRepository.findAll().stream()
            .map(this::mapToTaskResponse).toList();


}

//RetrieveById
public Optional<TaskResponse> fetchTaskById(Long id){

        return taskRepository.findById(id).map(this::mapToTaskResponse);

    }

//Update
public Optional<TaskResponse> updateTask(Long id, TaskRequest taskRequest){

    return taskRepository.findById(id).map( existingTask ->{ updateTaskFromRequest(taskRequest,existingTask);
        Task savedTask = taskRepository.save(existingTask);
        return mapToTaskResponse(savedTask);
    });

}

//Delete
public boolean deleteTask(Long id){

    if (taskRepository.findById(id).isPresent()){
        taskRepository.deleteById(id);
        return true;
    }
    else {
        return false;

    }
}



    public TaskResponse mapToTaskResponse(Task task){

        TaskResponse taskResponse = new TaskResponse();
        taskResponse.setId(task.getId());
        taskResponse.setDescription(task.getDescription());
        taskResponse.setTitle(task.getTitle());
        taskResponse.setStatus(String.valueOf(task.getStatus()));
        taskResponse.setCreatedAt(task.getCreatedAt());
        return taskResponse;
    }

    public Task updateTaskFromRequest(TaskRequest newTask, Task existingTask){

        existingTask.setTitle(newTask.getTitle());
        existingTask.setDescription(newTask.getDescription());
        return existingTask;

    }


}

