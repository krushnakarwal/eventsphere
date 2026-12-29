import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router'
import Home from './pages/Home'
import Footer from './pages/Footer'
import Extras from './pages/Extras'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import MyBookings from './pages/MyBookings'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import ManageEvents from './pages/ManageEvents'
import AdminUsers from './pages/AdminUsers'
import AdminBookings from './pages/AdminBookings'
import ManageCategories from './pages/ManageCategories'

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
            <Link to="/" className="brand"><strong>EventSphere</strong></Link>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/" onClick={() => setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100)}>About</Link>
                <Link to="/events">Events</Link>
                {role === 'ROLE_USER' && <Link to="/my-bookings">My Bookings</Link>}
                {role === 'ROLE_ADMIN' && <Link to="/admin">Dashboard</Link>}
                {role === 'ROLE_ADMIN' && <Link to="/admin/events">Manage Events</Link>}
                {role === 'ROLE_ADMIN' && <Link to="/admin/categories">Categories</Link>}
                {role === 'ROLE_ADMIN' && <Link to="/admin/users">Users</Link>}
                {role === 'ROLE_ADMIN' && <Link to="/admin/bookings">Bookings</Link>}
            </div>
            <div className="nav-right">
                {loggedIn && <Link to="/profile">Profile</Link>}
                {!loggedIn && <Link to="/register">Register</Link>}
                {loggedIn
                    ? <button onClick={logout}>Logout</button>
                    : <Link to="/login">Login</Link>}
            </div>
        </nav>
    )
}

export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <main className="container">
                <Routes>
                    <Route path="/" element={<Home />} />\
                    <Route path="/events" element={<Events />} />
                    <Route path="/events/:id" element={<EventDetails />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/my-bookings" element={<MyBookings />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/admin/events" element={<ManageEvents />} />
                    <Route path="/admin/users" element={<AdminUsers />} />
                    <Route path="/admin/bookings" element={<AdminBookings />} />
                    <Route path="/admin/categories" element={<ManageCategories />} />
                </Routes>
            </main>
            <Footer />
            <Extras />
        </BrowserRouter>
    )
}