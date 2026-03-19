package com.example.TaskManagerBackend.service;


import com.example.TaskManagerBackend.dto.TaskRequest;
import com.example.TaskManagerBackend.dto.TaskResponse;
import com.example.TaskManagerBackend.model.Task;
import com.example.TaskManagerBackend.model.TaskStatus;
import com.example.TaskManagerBackend.model.User;
import com.example.TaskManagerBackend.repository.TaskRepository;
import com.example.TaskManagerBackend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.parameters.P;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@RequiredArgsConstructor
@Service
@Transactional
public class TaskService {


private final TaskRepository taskRepository;
private final UserRepository userRepository;

//Create
public boolean addTask(TaskRequest request, String username){


    Optional<User> user = findUser(username);

   if (user.isEmpty()){
       throw new RuntimeException("User Not found");
   }



    try{

        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setStatus(TaskStatus.valueOf(request.getStatus()));
        task.setUser(user.get());
        taskRepository.save(task);

        return true;

    }catch(Exception e){
        System.out.println("Error Occurred While Inserting Task");
        return  false;
    }

}

//Retrieve tasks of relevent user
public List<TaskResponse> fetchTasks(String username){

    Optional<User> user = findUser(username);

    if (user.isEmpty()){
        throw new RuntimeException("User Not found");
    }


    return taskRepository.findByUserId(user.get().getId()).stream()
            .map(this::mapToTaskResponse).toList();


}

//RetrieveById
public Optional<TaskResponse> fetchTaskById(Long id, String username){


        Optional<User> user = findUser(username);

        if (user.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        return taskRepository.findByUserIdAndId(user.get().getId(),id)
                .map(this::mapToTaskResponse);



    }

//Update
public Optional<TaskResponse> updateTask(Long id, TaskRequest taskRequest, String username){

    Optional<User> user = findUser(username);

    if (user.isEmpty()){
        throw new RuntimeException("User not found");
    }

    return taskRepository.findByUserIdAndId(user.get().getId(),id).map( existingTask ->{ updateTaskFromRequest(taskRequest,existingTask);
       System.out.println("Error1");

        Task savedTask = taskRepository.save(existingTask);

        System.out.println("Error2");

        return mapToTaskResponse(savedTask);
    });

}

//Delete
public boolean deleteTask(Long id, String username){


    Optional<User> user = userRepository.findByUsername(username);

    if(user.isEmpty()){
        return false;
    }


    if (taskRepository.findByUserIdAndId(user.get().getId(),id).isPresent()){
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
        existingTask.setStatus(TaskStatus.valueOf(newTask.getStatus()));
        return existingTask;

    }

    public Optional<User> findUser(String username){
    return userRepository.findByUsername(username);
    }

}

