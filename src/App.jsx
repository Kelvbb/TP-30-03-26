import { lazy, Suspense } from 'react'
import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Spinner from './components/Spinner.jsx'

const HomeView = lazy(() => import('./views/HomeView.jsx'))
const UsersView = lazy(() => import('./views/UsersView.jsx'))
const AboutView = lazy(() => import('./views/AboutView.jsx'))

function AppRoot() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <nav className="app-nav" aria-label="Navigation principale">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `app-nav-link${isActive ? ' app-nav-link--active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `app-nav-link${isActive ? ' app-nav-link--active' : ''}`
            }
          >
            Users
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `app-nav-link${isActive ? ' app-nav-link--active' : ''}`
            }
          >
            About
          </NavLink>
        </nav>

        <main className="app-main">
          <Suspense fallback={<Spinner label="Chargement de la page..." />}>
            <Routes>
              <Route path="/" element={<HomeView />} />
              <Route path="/users" element={<UsersView />} />
              <Route path="/about" element={<AboutView />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default AppRoot

