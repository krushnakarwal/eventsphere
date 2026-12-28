import { useState } from 'react'
import { useNavigate } from 'react-router'
import api from '../api'

export default function Register() {
    const [form, setForm] = useState({ fullName: '', email: '', password: '' })
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const change = e => setForm({ ...form, [e.target.name]: e.target.value })

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        try {
            await api.post('/auth/register', form)
            navigate('/login')
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed')
        }
    }

    return (
        <form className="card form" onSubmit={handleSubmit}>
            <h1>Register</h1>
            <input name="fullName" placeholder="Full name" value={form.fullName}
                   onChange={change} required />
            <input name="email" type="email" placeholder="Email" value={form.email}
                   onChange={change} required />
            <input name="password" type="password" placeholder="Password (min 8)"
                   value={form.password} onChange={change} minLength={8} required />
            {error && <p className="error">{error}</p>}
            <button type="submit">Register</button>
        </form>
    )
}