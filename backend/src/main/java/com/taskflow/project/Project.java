package com.taskflow.project;

import java.time.LocalDate;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("projects")
public class Project {

    @Id
    private String id; // MongoDB creates it

    @Indexed
    private String ownerId;

    private String name;

    private String description;

    private String milestone;

    private ProjectColor color;

    private LocalDate dueDate;

    protected Project() {}

    public Project(String ownerId) {
        this.ownerId = ownerId;
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getMilestone() { return milestone; }
    public void setMilestone(String milestone) { this.milestone = milestone; }
    public ProjectColor getColor() { return color; }
    public void setColor(ProjectColor color) { this.color = color; }
    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
}
