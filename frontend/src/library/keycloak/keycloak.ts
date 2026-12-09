import '../feedback/feedback.css'
import Keycloak, { type KeycloakInitOptions } from 'keycloak-js'

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL ?? 'http://keycloak:9090',
  realm: 'solyanka',
  clientId: 'solyanka-frontend',
})

// Show success only after Keycloak has established an authenticated session.
const initialize = keycloak.init.bind(keycloak)
keycloak.init = async (options) => {
  const authenticated = await initialize(options)
  const url = new URL(window.location.href)
  if (authenticated && url.searchParams.get('registration') === 'success') {
    url.searchParams.delete('registration')
    window.history.replaceState(window.history.state, '', url)
    const notice = document.createElement('div')
    notice.setAttribute('role', 'status')
    notice.textContent = 'Аккаунт успешно зарегистрирован'
    notice.className = 'success-notice registration-notice'
    document.body.append(notice)
    window.setTimeout(() => notice.remove(), 4000)
  }
  return authenticated
}

export const keycloakInitOptions: KeycloakInitOptions = {
  onLoad: 'login-required',
  pkceMethod: 'S256',
  checkLoginIframe: false,
}

export default keycloak
