import { NavLink, Outlet } from 'react-router-dom'
import './App.css'

export default function AppShell() {
  return (
    <div className="app">
      <header className="appHeader">
        <h1 className="brand">Productivity Planner</h1>
        <nav className="nav">
          <NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>Tasks</NavLink>
          <NavLink to="/goals" className={({isActive}) => isActive ? 'active' : ''}>Goals</NavLink>
          <NavLink to="/calendar" className={({isActive}) => isActive ? 'active' : ''}>Calendar</NavLink>
          <NavLink to="/progress" className={({isActive}) => isActive ? 'active' : ''}>Progress</NavLink>
        </nav>
      </header>
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">Personal use • LocalStorage • React + TypeScript</footer>
    </div>
  )
}
