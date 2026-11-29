import { useEffect, useRef, useState } from 'react'

export interface NavItem {
  key: string
  label: string
  badge?: number
}

export interface NavGroup {
  key: string
  label: string
  items: NavItem[]
}

/**
 * Navigation à deux niveaux. Le premier jet alignait onze onglets sur une seule
 * rangée défilante : à 375 px, six d'entre eux étaient hors écran sans le moindre
 * indice de défilement, donc introuvables. Quatre entrées de premier niveau
 * tiennent sur n'importe quel téléphone.
 */
export function Nav({
  groups,
  current,
  onSelect,
}: {
  groups: NavGroup[]
  current: string
  onSelect: (key: string) => void
}) {
  const [open, setOpen] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  // Fermeture au clic extérieur et à Échap : sans ça un menu ouvert piège l'écran.
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('touchstart', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('touchstart', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="nav-wrap" ref={ref}>
      <nav className="nav">
        {groups.map((group) => {
        const single = group.items.length === 1
        const item = group.items[0]
        const activeHere = group.items.some((i) => i.key === current)
        const badge = group.items.reduce((n, i) => n + (i.badge ?? 0), 0)

        if (single) {
          return (
            <button
              key={group.key}
              className="nav-top"
              aria-current={current === item.key}
              onClick={() => {
                setOpen(null)
                onSelect(item.key)
              }}
            >
              {item.label}
              {badge > 0 && <span className="nav-badge">{badge}</span>}
            </button>
          )
        }

        return (
          <div key={group.key} className="nav-group">
            <button
              className="nav-top"
              aria-current={activeHere}
              aria-expanded={open === group.key}
              onClick={() => setOpen(open === group.key ? null : group.key)}
            >
              {group.label}
              <span className="nav-caret" aria-hidden="true">
                ▾
              </span>
            </button>
            {open === group.key && (
              <div className="nav-menu" role="menu">
                {group.items.map((i) => (
                  <button
                    key={i.key}
                    className="nav-menu-item"
                    role="menuitem"
                    aria-current={current === i.key}
                    onClick={() => {
                      setOpen(null)
                      onSelect(i.key)
                    }}
                  >
                    {i.label}
                    {i.badge ? <span className="nav-badge">{i.badge}</span> : null}
                  </button>
                ))}
              </div>
            )}
            </div>
          )
        })}
      </nav>
    </div>
  )
}
