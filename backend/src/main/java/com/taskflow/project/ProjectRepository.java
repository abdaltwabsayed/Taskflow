package com.taskflow.project;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProjectRepository extends MongoRepository<Project, String> {
    List<Project> findByOwnerIdOrderById(String ownerId);
    // Always search by owner too, so nobody can open another user's project.
    Optional<Project> findByIdAndOwnerId(String id, String ownerId);
    boolean existsByOwnerId(String ownerId);
}
