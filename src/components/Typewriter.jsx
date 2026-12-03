/**
 * Typewriter – le texte apparaît lettre par lettre avec un curseur clignotant.
 *
 * @param {string} text - Texte complet.
 * @param {number} [speed=100] - Délai en ms entre chaque lettre.
 * @param {string} [className] - Classes du conteneur.
 *
 * Le texte n'est présent qu'une seule fois dans le DOM (lecteurs d'écran, copier-coller, robots).
 * Mise en page : la partie pas encore tapée est rendue transparente et réserve la place finale (aucun décalage).
 * prefers-reduced-motion : le texte s'affiche directement.
 */

import { useState, useEffect } from 'react'

export default function Typewriter({ text = '', speed = 100, className = '' }) {
  const [display, setDisplay] = useState('')

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDisplay(text)
      return
    }
    setDisplay('')
    let i = 0
    const id = setInterval(() => {
      if (i < text.length) {
        setDisplay(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(id)
      }
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])

  // Le texte n'existe qu'une fois dans le DOM : partie déjà tapée + reste transparent (réserve la place finale).
  const typed = text.slice(0, display.length)
  const rest = text.slice(display.length)

  return (
    <span className={`block ${className}`}>
      {typed}
      <span className="relative inline-block w-0" aria-hidden>
        <span className="cursor-blink absolute left-0.5 top-[0.2em] h-[1.1em] w-[2px] bg-accent" />
      </span>
      {rest && <span className="opacity-0">{rest}</span>}
    </span>
  )
}
