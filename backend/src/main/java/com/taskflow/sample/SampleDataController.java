package com.taskflow.sample;

import java.security.Principal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.temporal.ChronoUnit;

import com.taskflow.auth.AuthService;
import com.taskflow.project.Project;
import com.taskflow.project.ProjectColor;
import com.taskflow.project.ProjectRepository;
import com.taskflow.task.Priority;
import com.taskflow.task.Task;
import com.taskflow.task.TaskRepository;
import com.taskflow.user.User;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** Fills an empty workspace with the examples from the design, so you can see the app in action. */
@RestController
public class SampleDataController {

    private final ProjectRepository projects;
    private final TaskRepository tasks;
    private final AuthService authService;

    public SampleDataController(ProjectRepository projects, TaskRepository tasks, AuthService authService) {
        this.projects = projects;
        this.tasks = tasks;
        this.authService = authService;
    }

    @PostMapping("/api/sample-data")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void create(Principal principal) {
        User user = authService.currentUser(principal);
        if (projects.existsByOwnerId(user.getId()) || tasks.existsByOwnerId(user.getId())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "The workspace is not empty");
        }

        Project design = project(user, "Design System v2", ProjectColor.LIME, "Token Audit", 4,
                "Standardizing Electric Botanical tokens, dark-mode contrast curves, and accessible components.");
        Project launch = project(user, "Q1 Product Launch", ProjectColor.GOLD, "Press Kit & Hero", 13,
                "Coordinating keynote narrative, interactive product tour, and partner onboarding.");
        Project mobile = project(user, "Mobile App 3.0", ProjectColor.MINT, "TestFlight Beta", 6,
                "Offline-first task sync, swipe-to-complete gestures, and lock screen widgets.");

        // The numbers are days from today: 0 = today, 1 = tomorrow, -1 = yesterday.
        task(user, launch, "Finalize Q1 launch keynote deck", Priority.URGENT, "Deep Work", 0, 11, false);
        task(user, design, "Audit dark mode token contrast across modals", Priority.HIGH, "Brand & UI", 0, 14, false);
        task(user, mobile, "Review TestFlight crash telemetry", Priority.HIGH, "Engineering", 0, 15, false);
        task(user, design, "Write release notes for v2.4 component kit", Priority.NORMAL, "Deep Work", 0, 17, false);
        task(user, launch, "Approve partner landing page copy", Priority.NORMAL, "Brand & UI", 0, 18, false);
        task(user, design, "Ship Sprouting Checkmark brand icon", Priority.HIGH, "Brand & UI", 0, 9, true);
        task(user, launch, "Sync Q1 engineering sprint capacity", Priority.NORMAL, "Engineering", 0, 10, true);
        task(user, design, "Publish v2.4 Figma token library update", Priority.NORMAL, "Brand & UI", 1, 10, false);
        task(user, design, "Sign off Token Audit milestone", Priority.HIGH, "Deep Work", 4, 12, false);
        task(user, mobile, "Cut TestFlight release candidate", Priority.HIGH, "Engineering", 6, 16, false);
        task(user, mobile, "Publish mobile gesture prototypes", Priority.NORMAL, "Engineering", -1, 12, true);
        task(user, mobile, "Fix offline sync conflict", Priority.HIGH, "Engineering", -1, 15, true);
        task(user, design, "Document spacing scale", Priority.LOW, "Brand & UI", -2, 12, true);
        task(user, launch, "Book the keynote venue", Priority.HIGH, "Deep Work", -3, 12, true);
    }

    private Project project(User user, String name, ProjectColor color, String milestone, int dueInDays,
                            String description) {
        Project project = new Project(user.getId());
        project.setName(name);
        project.setColor(color);
        project.setMilestone(milestone);
        project.setDescription(description);
        project.setDueDate(LocalDate.now().plusDays(dueInDays));
        return projects.save(project);
    }

    private void task(User user, Project project, String title, Priority priority, String category,
                      int dueInDays, int hour, boolean completed) {
        Task task = new Task(user.getId());
        task.setProjectId(project.getId());
        task.setTitle(title);
        task.setPriority(priority);
        task.setCategory(category);
        task.setDueDate(LocalDate.now().plusDays(dueInDays));
        task.setDueTime(LocalTime.of(hour, 0));
        if (completed) {
            task.setCompletedAt(Instant.now().plus(dueInDays, ChronoUnit.DAYS));
        }
        tasks.save(task);
    }
}
