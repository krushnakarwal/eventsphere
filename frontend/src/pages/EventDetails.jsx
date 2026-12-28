import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import api from '../api'

export default function EventDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [event, setEvent] = useState(null)
    const [quantity, setQuantity] = useState(1)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        api.get(`/events/${id}`)
            .then(res => setEvent(res.data))
            .catch(() => setError('Could not load the event.'))
    }, [id])

    async function book(e) {
        e.preventDefault()
        if (!localStorage.getItem('token')) {
            navigate('/login')
            return
        }
        setError('')
        setMessage('')
        setLoading(true)
        try {
            const res = await api.post('/bookings', {
                eventId: Number(id),
                quantity: Number(quantity),
            })
            setMessage(`Booking confirmed! Code: ${res.data.bookingCode}, Total: ₹${res.data.totalAmount}`)
            setEvent(prev => ({ ...prev, availableTickets: prev.availableTickets - res.data.quantity }))
        } catch (err) {
            if (err.response?.status === 401) navigate('/login')
            else if (err.response?.status === 403) setError('Only user accounts can book tickets.')
            else setError(err.response?.data?.message || 'Booking failed')
        } finally {
            setLoading(false)
        }
    }

    if (!event) return <p>{error || 'Loading...'}</p>

    return (
        <form className="card form" onSubmit={book}>
            <h1>{event.title}</h1>
            <p>{event.description}</p>
            <p>{event.category} | {event.eventDate} | {event.startTime}</p>
            <p>{event.venue}</p>
            <p>₹{event.ticketPrice} | Seats: {event.availableTickets}</p>
            <input type="number" min="1" max={Math.min(10, event.availableTickets)}
                   value={quantity} onChange={e => setQuantity(e.target.value)} required />
            {error && <p className="error">{error}</p>}
            {message && <p>{message}</p>}
            <button type="submit" disabled={loading || event.availableTickets === 0}>
                {event.availableTickets === 0 ? 'Sold Out' : loading ? 'Booking...' : 'Book Now'}
            </button>
        </form>
    )
}