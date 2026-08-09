# Todo App — Next.js

A modern todo list application built with Next.js 14 (App Router), with JavaScript, HTML, and CSS fully separated.

## Project Structure

```
todo-app/
├── app/
│   ├── layout.js              # Root layout
│   ├── page.js                # Home page (renders TodoApp)
│   ├── components/
│   │   ├── useTodo.js         # All business logic (custom hook)
│   │   ├── TodoApp.js         # Root component & layout
│   │   ├── Header.js          # Title + stats
│   │   ├── TaskInput.js       # Input + priority selector
│   │   ├── FilterTabs.js      # All / Active / Completed tabs
│   │   ├── TaskList.js        # List wrapper + empty state
│   │   └── TaskItem.js        # Individual task row
│   └── styles/
│       ├── globals.css        # Global styles & CSS variables
│       ├── TodoApp.module.css
│       ├── Header.module.css
│       ├── TaskInput.module.css
│       ├── FilterTabs.module.css
│       ├── TaskList.module.css
│       └── TaskItem.module.css
├── package.json
└── next.config.js
```

## Getting Started

```bash
# 1. Delete any existing node_modules and lock file (if upgrading)
rm -rf node_modules package-lock.json

# 2. Install dependencies fresh
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- Add tasks with Enter key or + button
- Priority levels: High / Medium / Low (colour-coded)
- Complete tasks with animated checkbox
- Delete tasks (hover to reveal trash icon)
- Filter: All / Active / Completed
- Live counters for active and completed tasks
- Clear all completed tasks at once
