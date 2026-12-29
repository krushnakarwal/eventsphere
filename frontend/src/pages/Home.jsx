import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import api from '../api'

const slides = [
    { image: '/hero1.jpg', title: 'Feel the Music Live' },
    { image: '/hero2.jpg', title: 'Learn From Tech Experts' },
    { image: '/hero3.jpg', title: 'Cheer for Your Team' },
]
const categories = [
    { name: 'Music', image: '/music.jpg', text: 'Concerts and festivals' },
    { name: 'Technical', image: '/tech.jpg', text: 'Summits and hackathons' },
    { name: 'Sports', image: '/sports.jpg', text: 'Matches and marathons' },
    { name: 'Cultural', image: '/cultural.jpg', text: 'Art, dance and drama' },
]
const steps = [
    ['🔍', 'Discover', 'Search events by name, venue, category or date.'],
    ['🎟️', 'Book', 'Choose your tickets and book in a few clicks.'],
    ['🎉', 'Enjoy', 'Manage or cancel bookings from My Bookings.'],
]

export default function Home() {
    const [index, setIndex] = useState(0)
    const [events, setEvents] = useState([])

    useEffect(() => {
        const timer = setInterval(() => setIndex(i => (i + 1) % slides.length), 5000)
        return () => clearInterval(timer)
    }, [])

    useEffect(() => {
        api.get('/events')
            .then(res => setEvents(res.data.slice(0, 3)))
            .catch(() => setEvents([]))
    }, [])

    return (
        <>
            <section className="hero">
                {slides.map((s, i) => (
                    <div key={s.image} className={i === index ? 'slide active' : 'slide'}
                         style={{ backgroundImage: `url(${s.image})` }} />
                ))}
                <div className="hero-text">
                    <h1>{slides[index].title}</h1>
                    <p>Discover events and book your tickets in seconds.</p>
                    <Link className="cta" to="/events">Explore Events</Link>
                </div>
            </section>

            <section className="section about" id="about">
                <img src="/about.jpg" alt="People enjoying an event" />
                <div>
                    <h2>About EventSphere</h2>
                    <p>EventSphere brings technical, music, sports and cultural events together in one place.</p>
                    <p>Users can find and book events easily, and admins can manage events and bookings from a dashboard.</p>
                    <Link className="cta" to="/events">Start Booking</Link>
                </div>
            </section>

            <section className="section">
                <h2 className="center">Browse by Category</h2>
                <div className="grid">
                    {categories.map(c => (
                        <Link key={c.name} to="/events" className="tile">
                            <img src={c.image} alt={c.name} />
                            <span><strong>{c.name}</strong>{c.text}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="section">
                <h2 className="center">Upcoming Events</h2>
                {events.length === 0 && <p className="center">New events coming soon.</p>}
                <div className="grid">
                    {events.map(e => (
                        <div className="card" key={e.id}>
                            <img className="card-img" alt={e.title}
                                 src={e.imageUrl || categories.find(c => c.name === e.category)?.image || '/about.jpg'} />
                            <h3>{e.title}</h3>
                            <p>{e.eventDate} | {e.venue}</p>
                            <p>₹{e.ticketPrice}</p>
                            <Link to={`/events/${e.id}`}>View Details →</Link>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section">
                <h2 className="center">How It Works</h2>
                <div className="grid">
                    {steps.map(([icon, title, text]) => (
                        <div className="card center" key={title}>
                            <div className="icon">{icon}</div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section banner">
                <h2>Ready for your next experience?</h2>
                <Link className="cta" to="/events">Book Now</Link>
            </section>
        </>
    )
}