import { useEffect, useState } from 'react'
import api from '../api'

export default function AdminUsers() {
    const [users, setUsers] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        api.get('/admin/users')
            .then(res => setUsers(res.data))
            .catch(() => setError('Could not load users.'))
    }, [])

    return (
        <>
            <h1>Users</h1>
            {error && <p className="error">{error}</p>}
            <div className="table-wrap">
                <table>
                    <thead>
                    <tr><th>Name</th><th>Email</th><th>Role</th></tr>
                    </thead>
                    <tbody>
                    {users.map(u => (
                        <tr key={u.id}>
                            <td>{u.fullName}</td>
                            <td>{u.email}</td>
                            <td>{u.role === 'ROLE_ADMIN' ? 'Admin' : 'User'}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}