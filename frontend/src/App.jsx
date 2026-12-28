import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router'
import Events from './pages/Events'
import Login from './pages/Login'
import Register from './pages/Register'

function Navbar() {
  const navigate = useNavigate()
  useLocation() // page badalla ki navbar parat render hoto
  const loggedIn = localStorage.getItem('token')

  function logout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
      <nav className="nav">
        <strong>EventSphere</strong>
        <Link to="/">Events</Link>
        {!loggedIn && <Link to="/register">Register</Link>}
        {loggedIn
            ? <button onClick={logout}>Logout</button>
            : <Link to="/login">Login</Link>}
      </nav>
  )
}

export default function App() {
  return (
      <BrowserRouter>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Events />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </BrowserRouter>
  )
}