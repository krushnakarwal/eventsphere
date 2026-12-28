import { Link } from 'react-router'
import { useEffect, useState } from 'react'
import api from '../api'

export default function Events() {
    const [events, setEvents] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        api.get('/events')
            .then(res => setEvents(res.data))
            .catch(() => setError('Events load zale nahit.'))
    }, [])

    return (
        <>
            <h1>Upcoming Events</h1>
            {error && <p>{error}</p>}
            <div className="grid">
                {events.map(e => (
                    <div className="card" key={e.id}>
                        <h2>{e.title}</h2>
                        <p>{e.category} | {e.eventDate}</p>
                        <p>{e.venue}</p>
                        <p>₹{e.ticketPrice} | Seats: {e.availableTickets}</p>
                        <Link to={`/events/${e.id}`}>View Details</Link>
                    </div>
                ))}
            </div>
        </>
    )
}