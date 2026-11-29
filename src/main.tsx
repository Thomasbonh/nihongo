import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Mode hors ligne : uniquement en production, pour ne pas interférer avec le HMR de Vite.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  /**
   * Sans ce rechargement, une mise à jour n'apparaissait qu'à la DEUXIÈME
   * ouverture : le nouveau service worker prenait le contrôle après que la page
   * avait déjà été servie depuis le cache. L'app installée affichait donc une
   * version périmée sans que rien ne l'indique.
   *
   * On ne recharge que s'il y avait déjà un contrôleur — à la première visite,
   * la page est de toute façon à jour, et recharger serait inutile.
   */
  const hadController = !!navigator.serviceWorker.controller
  let reloaded = false
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded) return
    reloaded = true
    window.location.reload()
  })

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      // Force la vérification à chaque lancement plutôt qu'au bon vouloir du navigateur.
      .then((reg) => reg.update())
      .catch(() => {
        // Sans service worker l'app reste parfaitement utilisable en ligne.
      })
  })
}
