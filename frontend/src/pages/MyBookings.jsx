import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import api from '../api'

export default function MyBookings() {
    const [bookings, setBookings] = useState([])
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        api.get('/bookings')
            .then(res => setBookings(res.data))
            .catch(err => {
                if (err.response?.status === 401) navigate('/login')
                else setError('Could not load your bookings.')
            })
    }, [navigate])

    async function cancel(id) {
        if (!window.confirm('Cancel this booking?')) return
        setError('')
        try {
            const res = await api.put(`/bookings/${id}/cancel`)
            setBookings(list => list.map(b => (b.id === id ? res.data : b)))
        } catch (err) {
            setError(err.response?.data?.message || 'Cancellation failed')
        }
    }

    return (
        <>
            <h1>My Bookings</h1>
            {error && <p className="error">{error}</p>}
            <div className="grid">
                {bookings.map(b => (
                    <div className="card" key={b.id}>
                        <h2>{b.eventTitle}</h2>
                        <p>{b.bookingCode}</p>
                        <p>{b.eventDate} | {b.venue}</p>
                        <p>Tickets: {b.quantity} | ₹{b.totalAmount}</p>
                        <p>Status: {b.status}</p>
                        {b.status === 'CONFIRMED' && (
                            <button onClick={() => cancel(b.id)}>Cancel Booking</button>
                        )}
                    </div>
                ))}
            </div>
        </>
    )
}