package com.taskflow.task;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.mongodb.repository.Update;

public interface TaskRepository extends MongoRepository<Task, String> {
    List<Task> findByOwnerIdOrderById(String ownerId);
    Optional<Task> findByIdAndOwnerId(String id, String ownerId);
    boolean existsByOwnerId(String ownerId);

    @Query("{ projectId: ?0 }")
    @Update("{ $unset: { projectId: 1 } }")
    void detachFromProject(String projectId);
}
