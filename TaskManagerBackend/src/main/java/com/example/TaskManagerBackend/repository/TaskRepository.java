package com.example.TaskManagerBackend.repository;

import com.example.TaskManagerBackend.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task,Long> {


}
