# Productivity Planner

A personal, responsive web application to plan tasks and goals across daily, monthly, and yearly horizons. Built with React + TypeScript (Vite), it offers task management, goal setting, progress tracking, recommendations, and a calendar view.

## Features
- Task Management
  - Add tasks with title, description, due date, and priority weight
  - Edit, delete, view tasks
  - Prioritize tasks (by priority, due date)
  - Search tasks by title/description
- Goal Setting
  - Yearly resolutions
  - Monthly goals
  - Daily goals
- Progress Tracking
  - Weekly, Monthly, Yearly progress summaries
  - Course-correction recommendations when behind
- Calendar View
  - Visualize tasks on calendar with drill-down: monthly → weekly → daily
- Responsive UI across devices

## Tech Stack
- React + TypeScript (Vite)
- State: LocalStorage + modular domain services
- Styling: CSS Modules
- Tests: Vitest + React Testing Library

## Getting Started
1. Install dependencies
   - `npm install`
2. Run locally
   - `npm run dev`
3. Build for production
   - `npm run build`
4. Preview production build
   - `npm run preview`

## Project Structure (Key)
- src/
  - app/ (App shell, routing, layout)
  - components/ (reusable UI components)
  - features/
    - tasks/ (Task CRUD, search, prioritize, calendar mapping)
    - goals/ (yearly/monthly/daily goals)
    - progress/ (progress metrics + recommendations)
  - lib/ (date utils, storage, types)
  - test/ (unit/integration tests)

## Data Persistence
- LocalStorage for personal use, no backend required.

## Accessibility
- Keyboard navigable lists and forms
- Semantic elements and labels

## License
This project is for personal productivity use. You may adapt it for your needs.