# Taskflow

A task manager in English and Arabic, built with Angular, Spring Boot and MongoDB.

## Run it

MongoDB must be running. Then use two terminals:

```powershell
# Terminal 1: the API, on http://localhost:8080
cd backend
.\run.cmd

# Terminal 2: the website, on http://localhost:4200
cd frontend
npm install
npm start
```

Open http://localhost:4200, create an account, and press **Load sample data** to see the app filled in.

Tests: `.\run.cmd test` in `backend`, `npm test` in `frontend`.

## Structure

```text
taskflow/
├── docs/design/                # design system and screenshots
├── frontend/src/app/
│   ├── core/                   # login, API calls, shared state, translations (i18n/en.ts, ar.ts)
│   ├── layout/                 # shell (page frame) and sidebar
│   ├── shared/                 # task row, dialogs, poem quote, mouse light
│   ├── features/               # one folder per page: auth, dashboard, projects, upcoming, focus, settings
│   └── pages/                  # about, not found
└── backend/src/main/java/com/taskflow/
    ├── config/                 # security, MongoDB
    ├── auth/  user/            # register, login, users
    ├── task/  project/         # entity, repository, controller
    └── sample/                 # example data
```

The website calls `/api/...` on its own address, and `frontend/proxy.conf.json` forwards those calls to the backend.
