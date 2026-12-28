import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import api from '../api'

const empty = { keyword: '', categoryId: '', date: '' }

export default function Events() {
    const [events, setEvents] = useState([])
    const [categories, setCategories] = useState([])
    const [filters, setFilters] = useState(empty)
    const [error, setError] = useState('')

    async function load(f) {
        setError('')
        try {
            const res = await api.get('/events', {
                params: {
                    keyword: f.keyword || undefined,
                    categoryId: f.categoryId || undefined,
                    date: f.date || undefined,
                },
            })
            setEvents(res.data)
        } catch {
            setError('Could not load events.')
        }
    }

    useEffect(() => {
        load(empty)
        api.get('/categories')
            .then(res => setCategories(res.data))
            .catch(() => setError('Could not load categories.'))
    }, [])

    const change = e => setFilters({ ...filters, [e.target.name]: e.target.value })

    function search(e) {
        e.preventDefault()
        load(filters)
    }

    function clear() {
        setFilters(empty)
        load(empty)
    }

    return (
        <>
            <h1>Upcoming Events</h1>
            <form className="filters" onSubmit={search}>
                <input name="keyword" placeholder="Search by name or venue"
                       value={filters.keyword} onChange={change} />
                <select name="categoryId" value={filters.categoryId} onChange={change}>
                    <option value="">All categories</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <input name="date" type="date" value={filters.date} onChange={change} />
                <button type="submit">Search</button>
                <button type="button" onClick={clear}>Clear</button>
            </form>
            {error && <p className="error">{error}</p>}
            {!error && events.length === 0 && <p>No events found.</p>}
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