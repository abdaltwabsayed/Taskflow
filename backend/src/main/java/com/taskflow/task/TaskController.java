package com.taskflow.task;

import java.security.Principal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import com.taskflow.auth.AuthService;
import com.taskflow.project.ProjectRepository;
import com.taskflow.user.User;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    public record TaskRequest(
            @NotBlank @Size(max = 200) String title,
            @Size(max = 1000) String notes,
            @NotNull Priority priority,
            @Size(max = 40) String category,
            LocalDate dueDate,
            LocalTime dueTime,
            String projectId) {}

    public record CompletedRequest(@NotNull Boolean completed) {}

    public record TaskResponse(String id, String title, String notes, Priority priority, String category,
                               LocalDate dueDate, LocalTime dueTime, String projectId, Instant completedAt) {
        static TaskResponse from(Task t) {
            return new TaskResponse(t.getId(), t.getTitle(), t.getNotes(), t.getPriority(), t.getCategory(),
                    t.getDueDate(), t.getDueTime(), t.getProjectId(), t.getCompletedAt());
        }
    }

    private final TaskRepository tasks;
    private final ProjectRepository projects;
    private final AuthService authService;

    public TaskController(TaskRepository tasks, ProjectRepository projects, AuthService authService) {
        this.tasks = tasks;
        this.projects = projects;
        this.authService = authService;
    }

    @GetMapping
    public List<TaskResponse> list(Principal principal) {
        User user = authService.currentUser(principal);
        return tasks.findByOwnerIdOrderById(user.getId()).stream().map(TaskResponse::from).toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TaskResponse create(@Valid @RequestBody TaskRequest request, Principal principal) {
        User user = authService.currentUser(principal);
        return save(new Task(user.getId()), request, user);
    }

    @PutMapping("/{id}")
    public TaskResponse update(@PathVariable String id, @Valid @RequestBody TaskRequest request, Principal principal) {
        User user = authService.currentUser(principal);
        return save(find(id, user), request, user);
    }

    @PatchMapping("/{id}/completed")
    public TaskResponse setCompleted(@PathVariable String id, @Valid @RequestBody CompletedRequest request,
                                     Principal principal) {
        Task task = find(id, authService.currentUser(principal));
        if (!request.completed()) {
            task.setCompletedAt(null);
        } else if (task.getCompletedAt() == null) {
            task.setCompletedAt(Instant.now());
        }
        return TaskResponse.from(tasks.save(task));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id, Principal principal) {
        tasks.delete(find(id, authService.currentUser(principal)));
    }

    private Task find(String id, User user) {
        return tasks.findByIdAndOwnerId(id, user.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
    }

    private TaskResponse save(Task task, TaskRequest request, User user) {
        if (request.projectId() != null
                && projects.findByIdAndOwnerId(request.projectId(), user.getId()).isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Project not found");
        }
        task.setTitle(request.title().strip());
        task.setNotes(request.notes());
        task.setPriority(request.priority());
        task.setCategory(request.category());
        task.setDueDate(request.dueDate());
        task.setDueTime(request.dueTime());
        task.setProjectId(request.projectId());
        return TaskResponse.from(tasks.save(task));
    }
}
