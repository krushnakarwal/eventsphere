import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import api from '../api'

export default function AdminDashboard() {
    const [data, setData] = useState(null)
    const [error, setError] = useState('')
    const [amount, setAmount] = useState(0)
    const navigate = useNavigate()
    useEffect(() => {
        api.get('/admin/bookings')
            .then(res => setAmount(res.data
                .filter(r => r.booking.status === 'CONFIRMED')
                .reduce((sum, r) => sum + Number(r.booking.totalAmount), 0)))
            .catch(() => setAmount(null))
    }, [])

    useEffect(() => {
        api.get('/admin/dashboard')
            .then(res => setData(res.data))
            .catch(err => {
                if (err.response?.status === 401) navigate('/login')
                else if (err.response?.status === 403) setError('Admins only.')
                else setError('Could not load the dashboard.')
            })
    }, [navigate])

    if (!data) return <p>{error || 'Loading...'}</p>

    const cards = [
        ['Total Users', data.totalUsers],
        ['Total Events', data.totalEvents],
        ['Total Bookings', data.totalBookings],
        ['Confirmed', data.confirmedBookings],
        ['Cancelled', data.cancelledBookings],
        ['Total Amount', amount === null ? '-' : `₹${amount}`],
    ]

    return (
        <>
            <h1>Admin Dashboard</h1>
            <div className="grid">
                {cards.map(([label, value]) => (
                    <div className="card" key={label}>
                        <p>{label}</p>
                        <h2>{value}</h2>
                    </div>
                ))}
            </div>

            <h2>Upcoming Events</h2>
            <div className="grid">
                {data.upcomingEvents.map(e => (
                    <div className="card" key={e.id}>
                        <h3>{e.title}</h3>
                        <p>{e.eventDate} | Seats: {e.availableTickets}</p>
                    </div>
                ))}
            </div>

            <h2>Event-wise Bookings</h2>
            {data.eventStats.length === 0 && <p>No confirmed bookings yet.</p>}
            <div className="grid">
                {data.eventStats.map(s => (
                    <div className="card" key={s.eventId}>
                        <h3>{s.title}</h3>
                        <p>Bookings: {s.confirmedBookings} | Tickets sold: {s.ticketsSold}</p>
                    </div>
                ))}
            </div>
        </>
    )
}