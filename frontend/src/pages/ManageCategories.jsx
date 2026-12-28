import { useEffect, useState } from 'react'
import api from '../api'

const empty = { name: '', description: '' }

export default function ManageCategories() {
    const [categories, setCategories] = useState([])
    const [form, setForm] = useState(empty)
    const [editId, setEditId] = useState(null)
    const [error, setError] = useState('')

    function load() {
        api.get('/categories')
            .then(res => setCategories(res.data))
            .catch(() => setError('Could not load categories.'))
    }

    useEffect(load, [])

    const change = e => setForm({ ...form, [e.target.name]: e.target.value })

    function reset() {
        setForm(empty)
        setEditId(null)
    }

    async function save(e) {
        e.preventDefault()
        setError('')
        try {
            if (editId) await api.put(`/admin/categories/${editId}`, form)
            else await api.post('/admin/categories', form)
            reset()
            load()
        } catch (err) {
            setError(err.response?.data?.message || 'Could not save the category.')
        }
    }

    async function remove(id) {
        if (!window.confirm('Delete this category?')) return
        setError('')
        try {
            await api.delete(`/admin/categories/${id}`)
            load()
        } catch (err) {
            setError(err.response?.data?.message || 'Could not delete the category.')
        }
    }

    return (
        <>
            <h1>Manage Categories</h1>
            <form className="card form" onSubmit={save}>
                <input name="name" placeholder="Name" value={form.name}
                       onChange={change} maxLength={80} required />
                <input name="description" placeholder="Description" value={form.description}
                       onChange={change} maxLength={255} />
                {error && <p className="error">{error}</p>}
                <button type="submit">{editId ? 'Update' : 'Add'}</button>
                {editId && <button type="button" onClick={reset}>Cancel edit</button>}
            </form>
            <div className="grid">
                {categories.map(c => (
                    <div className="card" key={c.id}>
                        <h3>{c.name}</h3>
                        <p>{c.description}</p>
                        <button onClick={() => {
                            setEditId(c.id)
                            setForm({ name: c.name, description: c.description || '' })
                        }}>Edit</button>{' '}
                        <button onClick={() => remove(c.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </>
    )
}