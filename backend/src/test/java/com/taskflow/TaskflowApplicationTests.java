package com.taskflow;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.List;

import com.jayway.jsonpath.JsonPath;
import com.taskflow.project.Project;
import com.taskflow.task.Task;
import com.taskflow.user.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;

/** Calls the real API with a separate "taskflow_test" database, so your own data is never touched. */
@SpringBootTest(properties = "spring.mongodb.uri=mongodb://localhost:27017/taskflow_test")
@AutoConfigureMockMvc
class TaskflowApplicationTests {

    @Autowired
    MockMvc mvc;

    @Autowired
    MongoTemplate mongo;

    @BeforeEach
    void startEmpty() {
        assertEquals("taskflow_test", mongo.getDb().getName());
        for (Class<?> type : List.of(User.class, Project.class, Task.class)) {
            mongo.remove(new Query(), type);
        }
    }

    @Test
    void tasksNeedALogin() throws Exception {
        mvc.perform(get("/api/tasks")).andExpect(status().isUnauthorized());
    }

    @Test
    void registerAndLogin() throws Exception {
        register("login@example.com");
        mvc.perform(json(post("/api/auth/register"), user("LOGIN@example.com"))).andExpect(status().isConflict());
        mvc.perform(json(post("/api/auth/login"), user("login@example.com"))).andExpect(status().isOk())
                .andExpect(jsonPath("$.user.passwordHash").doesNotExist());
        mvc.perform(json(post("/api/auth/login"),
                "{\"email\":\"login@example.com\",\"password\":\"wrong-password\"}"))
                .andExpect(status().isUnauthorized());
        mvc.perform(json(post("/api/auth/register"), "{\"name\":\"\",\"email\":\"nope\",\"password\":\"1\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void createCompleteAndDeleteATask() throws Exception {
        String token = register("tasks@example.com");
        String id = createTask(token, "{\"title\":\"مهمة\",\"priority\":\"HIGH\",\"dueDate\":\"2027-01-05\",\"dueTime\":\"14:30\"}");

        mvc.perform(json(patch("/api/tasks/" + id + "/completed"), "{\"completed\":true}").header("Authorization", token))
                .andExpect(jsonPath("$.title").value("مهمة"))
                .andExpect(jsonPath("$.dueDate").value("2027-01-05"))
                .andExpect(jsonPath("$.dueTime").value("14:30:00"))
                .andExpect(jsonPath("$.completedAt").isNotEmpty());
        mvc.perform(delete("/api/tasks/" + id).header("Authorization", token)).andExpect(status().isNoContent());
        mvc.perform(get("/api/tasks").header("Authorization", token)).andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void usersCannotTouchEachOthersData() throws Exception {
        String alice = register("alice@example.com");
        String bob = register("bob@example.com");
        String task = createTask(alice, "{\"title\":\"Private\",\"priority\":\"LOW\"}");
        String project = createProject(alice);

        mvc.perform(get("/api/tasks").header("Authorization", bob)).andExpect(jsonPath("$", hasSize(0)));
        mvc.perform(delete("/api/tasks/" + task).header("Authorization", bob)).andExpect(status().isNotFound());
        mvc.perform(delete("/api/projects/" + project).header("Authorization", bob)).andExpect(status().isNotFound());
        mvc.perform(json(post("/api/tasks"), "{\"title\":\"x\",\"priority\":\"LOW\",\"projectId\":\"" + project + "\"}")
                .header("Authorization", bob)).andExpect(status().isBadRequest());
    }

    @Test
    void deletingAProjectKeepsItsTasks() throws Exception {
        String token = register("projects@example.com");
        String project = createProject(token);
        createTask(token, "{\"title\":\"Keep me\",\"priority\":\"LOW\",\"projectId\":\"" + project + "\"}");

        mvc.perform(delete("/api/projects/" + project).header("Authorization", token)).andExpect(status().isNoContent());
        mvc.perform(get("/api/tasks").header("Authorization", token))
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].projectId").isEmpty());
    }

    @Test
    void sampleDataOnlyFillsAnEmptyWorkspace() throws Exception {
        String token = register("sample@example.com");
        mvc.perform(post("/api/sample-data").header("Authorization", token)).andExpect(status().isNoContent());
        mvc.perform(get("/api/projects").header("Authorization", token)).andExpect(jsonPath("$", hasSize(3)));
        mvc.perform(post("/api/sample-data").header("Authorization", token)).andExpect(status().isConflict());
    }

    // ---- helpers ----

    private String user(String email) {
        return "{\"name\":\"Test\",\"email\":\"" + email + "\",\"password\":\"password123\"}";
    }

    private String register(String email) throws Exception {
        String body = mvc.perform(json(post("/api/auth/register"), user(email)))
                .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
        return "Bearer " + JsonPath.read(body, "$.token");
    }

    private String createTask(String token, String task) throws Exception {
        return create("/api/tasks", token, task);
    }

    private String createProject(String token) throws Exception {
        return create("/api/projects", token, "{\"name\":\"P\",\"color\":\"MINT\"}");
    }

    private String create(String url, String token, String body) throws Exception {
        return JsonPath.read(mvc.perform(json(post(url), body).header("Authorization", token))
                .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString(), "$.id");
    }

    private MockHttpServletRequestBuilder json(MockHttpServletRequestBuilder request, String body) {
        return request.contentType(MediaType.APPLICATION_JSON).content(body);
    }
}
