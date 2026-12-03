import { Link } from 'react-router-dom'
import { useKeycloak } from '@react-keycloak/web'
import { useQueryClient } from '@tanstack/react-query'
import { NoticeContext } from "../../library/feedback/notice"
import { useContext, useState } from 'react'
import logo from '../../assets/images/logo.svg'

function Header() {
    const { keycloak } = useKeycloak()
    const { message, noticeId } = useContext(NoticeContext)
    const queryClient = useQueryClient()
    const [loggingOut, setLoggingOut] = useState(false)
    const [logoutError, setLogoutError] = useState('')

    async function logout() {
        if (loggingOut) return
        setLoggingOut(true)
        setLogoutError('')
        try {
            await queryClient.cancelQueries()
            queryClient.clear()
            await keycloak.logout({ redirectUri: new URL('/', window.location.href).href })
        } catch {
            setLogoutError('Не удалось выйти. Попробуйте ещё раз.')
            setLoggingOut(false)
        }
    }
    return (
        <header className="site-header">
            <Link className="brand" to="/" aria-label="Солянка — главная страница">
                <img src={logo} alt="Солянка" />
            </Link>

            <nav className="main-nav" aria-label="Основная навигация">
                <Link to="/recipes">Все рецепты</Link>
                <Link to="/my-recipes">Мои рецепты</Link>
            </nav>

            <nav className="user-nav" aria-label="Навигация пользователя">
                <Link to="/profile">Профиль</Link>
                <button id="header-logout" className="nav-button" type="button" disabled={loggingOut} onClick={() => void logout()}>
                    {loggingOut ? 'Выход…' : 'Выйти'}
                </button>
                {logoutError && <span role="alert">{logoutError}</span>}
            </nav>
            {message && <div key={noticeId} className="success-notice" role="status">{message}</div>}
        </header>
    )
}

export default Header
