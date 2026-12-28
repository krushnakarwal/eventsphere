import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import MyBookings from './pages/MyBookings'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import ManageEvents from './pages/ManageEvents'

function getRole() {
    try {
        const payload = localStorage.getItem('token').split('.')[1]
        return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))).role
    } catch {
        return null
    }
}

function Navbar() {
    const navigate = useNavigate()
    useLocation() // re-render the navbar when the page changes
    const loggedIn = localStorage.getItem('token')
    const role = getRole()

    function logout() {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
        <nav className="nav">
            <strong>EventSphere</strong>
            <Link to="/">Events</Link>
            {role === 'ROLE_USER' && <Link to="/my-bookings">My Bookings</Link>}
            {role === 'ROLE_ADMIN' && <Link to="/admin">Dashboard</Link>}
            {role === 'ROLE_ADMIN' && <Link to="/admin/events">Manage Events</Link>}
            {loggedIn && <Link to="/profile">Profile</Link>}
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
                    <Route path="/events/:id" element={<EventDetails />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/my-bookings" element={<MyBookings />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/admin/events" element={<ManageEvents />} />
                </Routes>
            </main>
        </BrowserRouter>
    )
}