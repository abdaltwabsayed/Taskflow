package com.taskflow.user;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

/** Spring writes the queries for us based on the method names. */
public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByEmail(String email);
}
