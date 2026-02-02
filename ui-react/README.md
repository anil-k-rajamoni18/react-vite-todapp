# ToDo App – React + TypeScript + Vite

This is a simple ToDo application built using React, TypeScript, and Vite. The app uses in-memory state only, meaning tasks are stored only while the app is running (no backend, no database, no localStorage).

This project is mainly meant for:
- Learning React with TypeScript
- Understanding component structure
- Practicing modern tooling (Vite + Docker)
- Demo / interview / practice use cases

## Features

- Add new todo items
- Mark todos as completed
- Delete todos
- Clean and minimal UI
- Fast development using Vite
- Production-ready Docker setup

## Tech Stack

- React 18
- TypeScript
- Vite
- Nginx (for production build)
- Docker & Docker Compose

## Project Structure

```
src/
├── components/
│   └── TodoItem.tsx
├── types/
│   └── todo.ts
├── App.tsx
├── main.tsx
├── index.css
```

## Running the App Locally (Without Docker)

### 1. Install dependencies

```bash
npm install
```

### 2. Start dev server

```bash
npm run dev
```

Open your browser at:

```
http://localhost:5173
```

## Running the App Using Docker (Production Style)

This setup builds the app and serves it using Nginx, just like a real production deployment.

### 1. Build & start containers

```bash
docker-compose up --build
```

### 2. Open the app

```
http://localhost:3000
```

## Why Nginx for Production (Not Node.js)?

Since this is a **static React app** (just HTML, CSS, and JavaScript files after build), we use **Nginx** instead of Node.js in production because:

### Advantages of Nginx:
- **Lightweight & Fast**: Nginx is specifically designed to serve static files efficiently
- **Lower Memory Footprint**: Uses significantly less RAM compared to a Node.js runtime
- **Better Performance**: Handles high concurrent connections with minimal resources
- **Industry Standard**: Common practice for serving production React/Vue/Angular apps
- **No Runtime Needed**: React apps don't need Node.js after they're built—they run entirely in the browser

### When to Use Node.js Instead:
- If you have a backend API (Express, NestJS, etc.)
- If you need server-side rendering (SSR) with Next.js or similar
- If you need dynamic server-side logic

For pure frontend React apps like this one, **Nginx is the optimal choice** for production deployments.

## How the App Works

- Todos are stored in React state using `useState`
- Each todo has:
  - `id`
  - `title`
  - `completed`
- State updates are done immutably
- No external storage is used (data resets on refresh)

## Notes & Limitations

- Todos are not persisted
- Refreshing the page will clear all data
- No authentication or backend integration

This is intentional to keep the project simple and focused.

## Possible Improvements

If you want to extend this app later:
- Save todos to `localStorage`
- Add filters (All / Active / Completed)
- Use `useReducer`
- Add tests
- Add backend integration
- Improve UI styling

## Author

Built as a learning project using modern React tooling.