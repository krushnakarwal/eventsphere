import { Link, useLocation } from 'react-router'

export default function Footer() {
    useLocation() // re-render the footer when the page changes
    const loggedIn = localStorage.getItem('token')
    return (
        <footer className="footer">
            <div className="footer-grid">
                <div>
                    <h3>EventSphere</h3>
                    <p>Your place to discover and book events.</p>
                </div>
                <div>
                    <h4>Quick Links</h4>
                    <Link to="/">Home</Link>
                    <Link to="/events">Events</Link>
                    {!loggedIn && <Link to="/register">Register</Link>}
                    {!loggedIn && <Link to="/login">Login</Link>}
                    {loggedIn && <Link to="/profile">Profile</Link>}
                </div>
                <div>
                    <h4>Categories</h4>
                    <p>Music</p><p>Technical</p><p>Sports</p><p>Cultural</p>
                </div>
                <div>
                    <h4>Location</h4>
                    <p>📍 Pune, Maharashtra</p>
                </div>
                <div>
                    <h4>Designed & Developed </h4>
                    <p>🧑‍💻 Krushna Karwal</p>
                </div>
            </div>
            <p className="copy">© 2026 EventSphere. All rights reserved.</p>
        </footer>
    )
}