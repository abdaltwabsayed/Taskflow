# Taskflow

Taskflow is organized as a separate frontend and backend:

- `frontend/` contains the Angular application.
- `backend/` is reserved for the Spring Boot application.

## Planned structure

```text
taskflow/
├── docs/
│   └── design/                 # design system and screenshots
├── frontend/
│   └── src/
│       └── app/
│           ├── core/           # auth, guards, interceptors
│           ├── layout/         # shell, sidebar
│           ├── shared/         # buttons, badges, pipes
│           └── features/
│               ├── auth/       # login, register
│               ├── dashboard/
│               ├── tasks/      # task list, row, form, service, model
│               ├── projects/
│               └── upcoming/
└── backend/
    └── src/
        ├── main/
        │   ├── java/com/yourname/taskflow/
        │   │   ├── config/     # security, CORS
        │   │   ├── common/     # error handling
        │   │   ├── auth/
        │   │   ├── user/
        │   │   ├── task/       # controller, service, repository, entity, DTOs
        │   │   └── project/
        │   └── resources/     # application.yml, db/migration/
        └── test/java/
```
