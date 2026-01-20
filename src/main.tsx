import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppShell from './App'
import './index.css'
import TasksPage from './features/tasks/components/TasksPage'
import GoalsPage from './features/goals/components/GoalsPage'
import CalendarPage from './features/tasks/components/CalendarPage'
import ProgressPage from './features/progress/ProgressPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <TasksPage /> },
      { path: 'goals', element: <GoalsPage /> },
      { path: 'calendar', element: <CalendarPage /> },
      { path: 'progress', element: <ProgressPage /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
