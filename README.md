# Entity Table App – Skeleton

Angular 21 skeleton for the take-home interview task.  
---

## Tech stack

| Layer | Library |
|---|---|
| Framework | Angular 21 (standalone components) |
| UI | Angular Material 21 |
| Data | [JSONPlaceholder](https://jsonplaceholder.typicode.com) – `/users` |

---

## Setup

**Prerequisites:** Node.js ≥ 20 and Angular CLI 21 installed globally.

```bash
# Install Angular CLI globally (skip if already installed)
npm install -g @angular/cli@21

# Install dependencies
cd entity-table-app
npm install

# Start the dev server
ng serve
```

Open `http://localhost:4200` in your browser.

---

## Project structure

```
src/app/
├── models/
│   └── user.model.ts            ✅ Provided – User interface
├── services/
│   └── user.service.ts          ✅ Implemented – HTTP methods
├── pages/
│   ├── user-list/
│   │   ├── user-list.component.ts   ✅ Implemented – Table logic
│   │   └── user-list.component.html ✅ Implemented – Material Table template
│   ├── user-detail/
│   │   ├── user-detail.component.ts   ✅ Implemented – Detail logic
│   │   └── user-detail.component.html ✅ Implemented – Detail template
│   └── error/                   
│       ├── error.component.ts   ✅ Implemented – Global error logic
│       └── error.component.html ✅ Implemented – Global error template
├── app.routes.ts                ✅ Implemented – Core app routing configuration
├── app.config.ts                ✅ Provided – HttpClient, Router, Animations
└── app.component.ts             ✅ Updated - toolbar + router-outlet with styling
```
