# Taskflow backend

A Spring Boot 4 API (Java 25) that stores its data in MongoDB.

## Run it

You need MongoDB running on `localhost:27017`, and JDK 25. `run.cmd` finds it in `%USERPROFILE%\.jdk`; otherwise point `JAVA_HOME` to it.

```powershell
.\run.cmd         # start the API on http://localhost:8080
.\run.cmd test    # run the tests (they use a separate "taskflow_test" database)
```

Use `run.cmd` instead of `mvnw spring-boot:run`: Java on Windows cannot handle a project path with Arabic folder names on the command line, and the script works around it.

To see the data, connect MongoDB Compass to `mongodb://localhost:27017` and open the `taskflow` database.

## How a request travels

`Angular -> SecurityConfig (is the token valid?) -> Controller -> Repository -> MongoDB`

- **`Task.java`**: one document in the `tasks` collection.
- **`TaskRepository.java`**: an interface. Spring writes the queries from the method names.
- **`TaskController.java`**: the URLs, and the `record` types that describe the JSON.

## API

| Method | URL | What it does |
| --- | --- | --- |
| POST | `/api/auth/register`, `/api/auth/login` | Returns a token and the user |
| GET | `/api/auth/me` | The current user |
| GET, POST | `/api/tasks`, `/api/projects` | List, create |
| PUT, DELETE | `/api/tasks/{id}`, `/api/projects/{id}` | Update, delete |
| PATCH | `/api/tasks/{id}/completed` | `{"completed": true}` |
| POST | `/api/sample-data` | Fills an empty workspace with examples |

Everything except register and login needs the header `Authorization: Bearer <token>`.

## Settings

Optional environment variables:

- `MONGODB_URI`: another MongoDB server, for example Atlas.
- `MONGODB_DATABASE`: the database name. The default is `taskflow`.
- `PORT`: the default is `8080`.
- `JWT_SECRET`: at least 32 characters. Without it, everyone has to log in again after each restart. Always set it when you deploy.
