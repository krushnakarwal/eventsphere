import { useEffect, useState } from 'react'
import api from '../api'

export default function AdminBookings() {
    const [rows, setRows] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        api.get('/admin/bookings')
            .then(res => setRows(res.data))
            .catch(() => setError('Could not load bookings.'))
    }, [])

    return (
        <>
            <h1>All Bookings</h1>
            {error && <p className="error">{error}</p>}
            <div className="table-wrap">
                <table>
                    <thead>
                    <tr>
                        <th>Code</th><th>User</th><th>Event</th>
                        <th>Tickets</th><th>Amount</th><th>Status</th>
                    </tr>
                    </thead>
                    <tbody>
                    {rows.map(({ userName, booking }) => (
                        <tr key={booking.id}>
                            <td>{booking.bookingCode}</td>
                            <td>{userName}</td>
                            <td>{booking.eventTitle}</td>
                            <td>{booking.quantity}</td>
                            <td>₹{booking.totalAmount}</td>
                            <td>{booking.status}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}