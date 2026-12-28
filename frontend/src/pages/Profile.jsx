import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import api from '../api'

export default function Profile() {
    const [user, setUser] = useState(null)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        api.get('/profile')
            .then(res => setUser(res.data))
            .catch(err => {
                if (err.response?.status === 401) navigate('/login')
                else setError('Could not load your profile.')
            })
    }, [navigate])

    if (!user) return <p>{error || 'Loading...'}</p>

    return (
        <div className="card form">
            <h1>My Profile</h1>
            <p><strong>Name:</strong> {user.fullName}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role === 'ROLE_ADMIN' ? 'Admin' : 'User'}</p>
        </div>
    )
}