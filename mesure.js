// Mesure Google Ads : compte les appels depuis le site. Aucun cookie sans accord du visiteur.
const COMPTE = 'AW-18535671031', APPEL = COMPTE + '/HuYxCInegc0dEPfJv4ZF', MEMOIRE = 'accord-mesure'
window.dataLayer = window.dataLayer || []
function gtag() { window.dataLayer.push(arguments) }
const lire = () => { try { return localStorage.getItem(MEMOIRE) } catch { return null } }
const noter = (v) => { try { localStorage.setItem(MEMOIRE, v) } catch { /* navigation privée */ } }
const droits = (oui) => ({ ad_storage: oui ? 'granted' : 'denied', ad_user_data: oui ? 'granted' : 'denied', ad_personalization: 'denied', analytics_storage: 'denied' })
gtag('consent', 'default', droits(lire() === 'oui'))
gtag('js', new Date())
gtag('config', COMPTE)
const balise = document.createElement('script')
balise.async = true
balise.src = 'https://www.googletagmanager.com/gtag/js?id=' + COMPTE
document.head.append(balise)

let dejaCompte = false
for (const lien of document.querySelectorAll('a[href^="tel:"]')) lien.addEventListener('click', () => {
  if (dejaCompte) return
  dejaCompte = true
  gtag('event', 'conversion', { send_to: APPEL, transport_type: 'beacon' })
})

const encart = document.getElementById('temoin')
if (encart && (!lire() || location.pathname.startsWith('/cookies'))) encart.hidden = false
encart?.addEventListener('click', (e) => {
  const choix = e.target.dataset.choix
  if (!choix) return
  noter(choix)
  gtag('consent', 'update', droits(choix === 'oui'))
  encart.hidden = true
})
