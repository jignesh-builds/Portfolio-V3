import { useEffect, useState } from 'react'

const name = 'Jignesh'
const symbols = '&#*+%?@§$'

export default function TextScramble() {
  const [display, setDisplay] = useState(name)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let step = 0
    const animation = window.setInterval(() => {
      const revealed = Math.floor(step / 4)
      if (revealed >= name.length) {
        setDisplay(name)
        window.clearInterval(animation)
        return
      }

      setDisplay([...name].map((letter, index) => (
        index < revealed ? letter : symbols[Math.floor(Math.random() * symbols.length)]
      )).join(''))
      step += 1
    }, 28)

    return () => window.clearInterval(animation)
  }, [])

  return (
    <span className="scrambled-name">
      <span className="visually-hidden">{name}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  )
}
