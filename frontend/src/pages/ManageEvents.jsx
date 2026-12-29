import { useEffect, useState } from 'react'
import api from '../api'

const empty = {
    categoryId: '', title: '', description: '', imageUrl: '', venue: '',
    eventDate: '', startTime: '', endTime: '', bookingDeadline: '',
    ticketPrice: '', totalCapacity: '',
}

const fields = [
    ['title', 'Title', 'text'],
    ['venue', 'Venue', 'text'],
    ['eventDate', 'Event date', 'date'],
    ['startTime', 'Start time', 'time'],
    ['endTime', 'End time', 'time'],
    ['bookingDeadline', 'Booking deadline', 'datetime-local'],
    ['ticketPrice', 'Ticket price', 'number'],
    ['totalCapacity', 'Total capacity', 'number'],
]

export default function ManageEvents() {
    const [events, setEvents] = useState([])
    const [categories, setCategories] = useState([])
    const [form, setForm] = useState(empty)
    const [editId, setEditId] = useState(null)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    function load() {
        api.get('/admin/events')
            .then(res => setEvents(res.data))
            .catch(err => setError(err.response?.status === 403 ? 'Admins only.' : 'Could not load events.'))
    }

    useEffect(() => {
        load()
        api.get('/categories')
            .then(res => setCategories(res.data))
            .catch(() => setError('Could not load categories.'))
    }, [])

    const change = e => setForm({ ...form, [e.target.name]: e.target.value })

    function reset() {
        setForm(empty)
        setEditId(null)
    }

    function edit(ev) {
        setEditId(ev.id)
        setError('')
        setMessage('')
        setForm({
            categoryId: categories.find(c => c.name === ev.category)?.id || '',
            title: ev.title,
            description: ev.description || '',
            imageUrl: ev.imageUrl || '',
            venue: ev.venue,
            eventDate: ev.eventDate,
            startTime: ev.startTime,
            endTime: ev.endTime,
            bookingDeadline: ev.bookingDeadline.slice(0, 16),
            ticketPrice: ev.ticketPrice,
            totalCapacity: ev.totalCapacity,
        })
        window.scrollTo(0, 0)
    }

    async function save(e) {
        e.preventDefault()
        setError('')
        setMessage('')
        try {
            if (editId) await api.put(`/admin/events/${editId}`, form)
            else await api.post('/admin/events', form)
            setMessage(editId ? 'Event updated.' : 'Event created.')
            reset()
            load()
        } catch (err) {
            setError(err.response?.data?.message || 'Could not save the event.')
        }
    }

    async function activate(id) {
        setError('')
        setMessage('')
        try {
            await api.put(`/admin/events/${id}/activate`)
            load()
        } catch {
            setError('Could not activate the event.')
        }
    }

    async function deactivate(id) {
        if (!window.confirm('Deactivate this event?')) return
        setError('')
        setMessage('')
        try {
            await api.delete(`/admin/events/${id}`)
            load()
        } catch {
            setError('Could not deactivate the event.')
        }
    }

    return (
        <>
            <h1>Manage Events</h1>
            <form className="card form" onSubmit={save}>
                <h2>{editId ? 'Edit Event' : 'Add Event'}</h2>
                <select name="categoryId" value={form.categoryId} onChange={change} required>
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {fields.map(([name, label, type]) => (
                    <label key={name}>
                        {label}
                        <input name={name} type={type} value={form[name]} onChange={change}
                               min={type === 'number' ? 0 : undefined}
                               step={name === 'ticketPrice' ? '0.01' : undefined} required />
                    </label>
                ))}
                <input name="imageUrl" placeholder="Image URL (optional)"
                       value={form.imageUrl} onChange={change} />
                <textarea name="description" placeholder="Description"
                          value={form.description} onChange={change} />
                {error && <p className="error">{error}</p>}
                {message && <p>{message}</p>}
                <button type="submit">{editId ? 'Update' : 'Create'}</button>
                {editId && <button type="button" onClick={reset}>Cancel edit</button>}
            </form>

            <div className="grid">
                {events.map(({ active, event }) => (
                    <div className="card" key={event.id}>
                        <h3>{event.title}</h3>
                        <p>{event.eventDate} | {event.venue}</p>
                        <p>{active ? 'Active' : 'Inactive'} | Seats: {event.availableTickets}</p>
                        <button onClick={() => edit(event)}>Edit</button>{' '}
                        {active
                            ? <button onClick={() => deactivate(event.id)}>Deactivate</button>
                            : <button onClick={() => activate(event.id)}>Activate</button>}
                    </div>
                ))}
            </div>
        </>
    )
}