import { useState } from 'react'
import { useNavigate } from 'react-router'
import api from '../api'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        try {
            const res = await api.post('/auth/login', { email, password })
            localStorage.setItem('token', res.data.token)
            navigate('/')
        } catch (err) {
            setError(err.response?.data?.message || 'Login zala nahi')
        }
    }

    return (
        <form className="card form" onSubmit={handleSubmit}>
            <h1>Login</h1>
            <input type="email" placeholder="Email" value={email}
                   onChange={e => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password}
                   onChange={e => setPassword(e.target.value)} required />
            {error && <p className="error">{error}</p>}
            <button type="submit">Login</button>
        </form>
    )
}