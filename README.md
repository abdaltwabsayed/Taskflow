<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="frontend/public/taskflow-logo-dark.png">
  <img src="frontend/public/taskflow-logo.png" alt="Taskflow" width="360">
</picture>

**A calm workspace for tasks and projects, in English and Arabic.**

Angular 22 · Spring Boot 4 · MongoDB · Tailwind CSS 4

[Features](#features) · [Run it](#run-it) · [Deploy it](docs/DEPLOY.md) · [How it works](#how-it-works)

<img src="docs/images/dashboard.webp" alt="The dashboard: today's tasks, focus streak, on-time rate and weekly output" width="900">

</div>

## Features

- **Dashboard:** today's and overdue tasks, with your streak, on-time rate and weekly output.
- **Projects:** group tasks, set a milestone and a due date, and follow the progress.
- **Upcoming:** a seven-day calendar of what is scheduled.
- **Focus Queue:** one task at a time, the most important first.
- **English and Arabic:** every text is translated, and the layout switches to right-to-left.
- **Private accounts:** you only see your own tasks and projects.
- **Phone friendly:** the sidebar becomes a slide-over menu.
- **Keyboard shortcuts:** `N` new task, `/` search, `G` projects.

## Screenshots

| Home page | Dashboard in Arabic |
| --- | --- |
| ![The public home page](docs/images/home.webp) | ![The dashboard in Arabic, laid out right-to-left](docs/images/dashboard-ar.webp) |
| **Projects** | **Upcoming** |
| ![Project cards with their progress](docs/images/projects.webp) | ![The seven-day calendar and its tasks](docs/images/upcoming.webp) |
| **Focus Queue** | **Page not found** |
| ![The next task, shown large](docs/images/focus.webp) | ![The 404 page: a sheet of paper in sunglasses runs away with a suitcase](docs/images/not-found.webp) |

<p align="center">
  <img src="docs/images/mobile.webp" alt="The dashboard on a phone" width="240">
  &nbsp;&nbsp;
  <img src="docs/images/mobile-menu.webp" alt="The menu on a phone" width="240">
</p>

## Run it

You need [Node.js 24](https://nodejs.org), [JDK 25](https://adoptium.net) and [MongoDB](https://www.mongodb.com/try/download/community) running on your computer.

```powershell
git clone https://github.com/abdaltwabsayed/Taskflow.git
cd Taskflow
```

Then use two terminals:

```powershell
# Terminal 1: the API, on http://localhost:8080
cd backend
.\run.cmd
```

```powershell
# Terminal 2: the website, on http://localhost:4200
cd frontend
npm install
npm start
```

Open http://localhost:4200, create an account, and press **Load sample data** to fill the app with examples.

On macOS or Linux, start the API with `sh mvnw spring-boot:run` instead of `run.cmd`.

### Tests

```powershell
cd backend;  .\run.cmd test    # needs MongoDB; uses a separate "taskflow_test" database
cd frontend; npm test
```

## How it works

```mermaid
flowchart LR
  A[Angular website] -- "/api requests + login token" --> B[Spring Boot API]
  B --> C[(MongoDB)]
```

The website always calls `/api/...` on its own address. On your computer, `frontend/proxy.conf.json` forwards those calls to the API; on Vercel, `vercel.json` does.

```text
taskflow/
├── docs/                       # deployment guide, screenshots, design system
├── frontend/src/app/
│   ├── core/                   # login, API calls, shared state, translations (i18n/en.ts, ar.ts)
│   ├── layout/                 # shell (page frame) and sidebar
│   ├── shared/                 # task row, dialogs, poem, mouse light
│   ├── features/               # pages after login: dashboard, projects, upcoming, focus, settings
│   └── pages/                  # public home page, about, not found
├── backend/src/main/java/com/taskflow/
│   ├── config/                 # security, MongoDB
│   ├── auth/  user/            # register, login, users
│   ├── task/  project/         # entity, repository, controller
│   └── sample/                 # example data
└── vercel.json                 # how Vercel builds and connects both parts
```

The API endpoints and settings are listed in the [backend README](backend/README.md).

## Deploy it

The [deployment guide](docs/DEPLOY.md) puts the website and the API on Vercel, and the database on MongoDB Atlas.

## License

[MIT](LICENSE)
