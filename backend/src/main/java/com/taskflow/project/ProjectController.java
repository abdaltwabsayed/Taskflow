package com.taskflow.project;

import java.security.Principal;
import java.time.LocalDate;
import java.util.List;

import com.taskflow.auth.AuthService;
import com.taskflow.task.TaskRepository;
import com.taskflow.user.User;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    public record ProjectRequest(
            @NotBlank @Size(max = 100) String name,
            @Size(max = 500) String description,
            @Size(max = 100) String milestone,
            @NotNull ProjectColor color,
            LocalDate dueDate) {}

    public record ProjectResponse(String id, String name, String description, String milestone,
                                  ProjectColor color, LocalDate dueDate) {
        static ProjectResponse from(Project p) {
            return new ProjectResponse(p.getId(), p.getName(), p.getDescription(), p.getMilestone(),
                    p.getColor(), p.getDueDate());
        }
    }

    private final ProjectRepository projects;
    private final TaskRepository tasks;
    private final AuthService authService;

    public ProjectController(ProjectRepository projects, TaskRepository tasks, AuthService authService) {
        this.projects = projects;
        this.tasks = tasks;
        this.authService = authService;
    }

    @GetMapping
    public List<ProjectResponse> list(Principal principal) {
        User user = authService.currentUser(principal);
        return projects.findByOwnerIdOrderById(user.getId()).stream().map(ProjectResponse::from).toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProjectResponse create(@Valid @RequestBody ProjectRequest request, Principal principal) {
        return save(new Project(authService.currentUser(principal).getId()), request);
    }

    @PutMapping("/{id}")
    public ProjectResponse update(@PathVariable String id, @Valid @RequestBody ProjectRequest request,
                                  Principal principal) {
        return save(find(id, principal), request);
    }

    /** Deleting a project keeps its tasks; they just no longer belong to a project. */
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id, Principal principal) {
        Project project = find(id, principal);
        tasks.detachFromProject(project.getId());
        projects.deleteById(project.getId());
    }

    private Project find(String id, Principal principal) {
        return projects.findByIdAndOwnerId(id, authService.currentUser(principal).getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));
    }

    private ProjectResponse save(Project project, ProjectRequest request) {
        project.setName(request.name().strip());
        project.setDescription(request.description());
        project.setMilestone(request.milestone());
        project.setColor(request.color());
        project.setDueDate(request.dueDate());
        return ProjectResponse.from(projects.save(project));
    }
}
