import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

export default function Extras() {
    const { pathname, key } = useLocation()
    const navigate = useNavigate()
    const [showTop, setShowTop] = useState(false)

    useEffect(() => {
        document.body.dataset.page = pathname
    }, [pathname])

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [key])

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 300)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <>
            {pathname !== '/' && (
                <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
            )}
            {showTop && (
                <button className="top-btn" aria-label="Go to top"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
            )}
        </>
    )
}