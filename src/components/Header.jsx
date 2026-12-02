import { useLayoutEffect, useRef, useState } from 'react'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']

export default function Header() {
  const [activeSection, setActiveSection] = useState('')
  const [compact, setCompact] = useState(false)
  const headerRef = useRef(null)
  const navRef = useRef(null)

  useLayoutEffect(() => {
    const header = headerRef.current
    const nav = navRef.current
    const root = document.documentElement
    const headings = links.map(({ id }) => document.getElementById(id)).reverse()
    const targets = [...headings, document.getElementById('main')]
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pending = null
    let settleTimer = 0
    let historyFrame = 0
    let clearance = 0
    let highlightFrame = 0
    let highlightPosition = 0
    let selectedSection = ''
    let initialized = false

    function selectSection(id, animate) {
      if (id === selectedSection) return
      selectedSection = id
      setActiveSection(id)
      window.cancelAnimationFrame(highlightFrame)

      const target = Math.max(0, links.findIndex((link) => link.id === id))
      const from = highlightPosition

      function place(position) {
        highlightPosition = position
        nav.style.setProperty('--pill-position', position)
      }

      if (!animate || from === target) {
        place(target)
        return
      }

      const started = window.performance.now()
      function step(now) {
        // Closed-form critically damped response, starting at the current position.
        const elapsed = Math.max(0, now - started) / 1000
        const time = 17 * elapsed
        const remaining = (1 + time) * Math.exp(-time)
        if (remaining <= 0.002) {
          place(target)
          return
        }
        place(target + (from - target) * remaining)
        highlightFrame = window.requestAnimationFrame(step)
      }
      highlightFrame = window.requestAnimationFrame(step)
    }


    function hashTarget(hash = window.location.hash) {
      return targets.find(({ id }) => `#${id}` === hash)
    }

    function maxScroll() {
      return Math.max(0, root.scrollHeight - window.innerHeight)
    }

    function destination(target) {
      const top = window.scrollY + target.getBoundingClientRect().top - clearance
      return Math.max(0, Math.min(top, maxScroll()))
    }

    function reached(target) {
      return Math.abs(window.scrollY - destination(target)) <= 2
    }

    function updateNavigation() {
      setCompact(window.scrollY > 200)
      if (pending) return

      const atEnd = window.scrollY > 0 && window.scrollY >= maxScroll() - 2
      const heading = headings.find((item) => item.getBoundingClientRect().top <= clearance + 2)
      selectSection(atEnd ? 'contact' : heading?.id ?? '', initialized && !reducedMotion.matches)
    }

    function finishNavigation() {
      window.clearTimeout(settleTimer)
      pending = null
      updateNavigation()
    }

    function onScroll() {
      updateNavigation()
      if (!pending) return
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(finishNavigation, 180)
    }

    function onScrollEnd() {
      if (pending && reached(pending)) finishNavigation()
    }

    function measureHeader() {
      clearance = Math.ceil(header.getBoundingClientRect().height) + 12
      root.style.setProperty('--header-clearance', `${clearance}px`)
      updateNavigation()
    }

    function onClick(event) {
      const link = event.target.closest('a[data-section-link]')
      if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const hash = link.getAttribute('href')
      const target = hashTarget(hash)
      if (!target) return

      event.preventDefault()
      window.cancelAnimationFrame(historyFrame)
      window.clearTimeout(settleTimer)
      if (window.location.hash !== hash) window.history.pushState(null, '', hash)
      target.focus({ preventScroll: true })

      const instant = reducedMotion.matches || target.id === 'main'
      pending = instant ? null : target
      if (target.id !== 'main') selectSection(target.id, true)
      window.scrollTo({ top: destination(target), behavior: instant ? 'instant' : 'smooth' })
      if (!pending || reached(target)) finishNavigation()
      else settleTimer = window.setTimeout(finishNavigation, 240)
    }

    function onHistory() {
      interruptScroll()
      window.cancelAnimationFrame(historyFrame)
      historyFrame = window.requestAnimationFrame(() => {
        const target = hashTarget()
        if (target && !reached(target)) {
          window.scrollTo({ top: destination(target), behavior: 'instant' })
        }
        updateNavigation()
      })
    }

    function interruptScroll() {
      if (!pending) return
      window.scrollTo({ top: window.scrollY, behavior: 'instant' })
      finishNavigation()
    }

    function onKeyDown(event) {
      if (!scrollKeys.includes(event.key) || event.defaultPrevented) return
      if (event.key === ' ' && event.target.closest('button, a, input, textarea, select, [contenteditable]')) return
      interruptScroll()
    }

    const resizeObserver = new ResizeObserver(measureHeader)
    resizeObserver.observe(header)
    measureHeader()
    const initialTarget = hashTarget()
    if (initialTarget && !reached(initialTarget)) {
      window.scrollTo({ top: destination(initialTarget), behavior: 'instant' })
      updateNavigation()
    }

    initialized = true
    document.addEventListener('click', onClick)
    document.addEventListener('scrollend', onScrollEnd)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measureHeader)
    window.addEventListener('popstate', onHistory)
    window.addEventListener('hashchange', onHistory)
    window.addEventListener('wheel', interruptScroll, { passive: true })
    window.addEventListener('touchmove', interruptScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    reducedMotion.addEventListener('change', interruptScroll)

    return () => {
      resizeObserver.disconnect()
      root.style.removeProperty('--header-clearance')
      window.clearTimeout(settleTimer)
      window.cancelAnimationFrame(historyFrame)
      window.cancelAnimationFrame(highlightFrame)
      nav.style.removeProperty('--pill-position')
      document.removeEventListener('click', onClick)
      document.removeEventListener('scrollend', onScrollEnd)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measureHeader)
      window.removeEventListener('popstate', onHistory)
      window.removeEventListener('hashchange', onHistory)
      window.removeEventListener('wheel', interruptScroll)
      window.removeEventListener('touchmove', interruptScroll)
      window.removeEventListener('keydown', onKeyDown)
      reducedMotion.removeEventListener('change', interruptScroll)
    }
  }, [])

  return (
    <header className="site-header wrap" ref={headerRef} data-compact={compact}>
      <a className="wordmark" href={import.meta.env.BASE_URL}>Jignesh R.</a>
      <button className="theme-toggle" type="button" data-theme-toggle>
        <span className="theme-light">Switch to light</span>
        <span className="theme-dark">Switch to dark</span>
        <span className="theme-orb" aria-hidden="true" />
      </button>
      <nav className="pill-nav" ref={navRef} aria-label="Main navigation" data-current={activeSection || 'work'}>
        {links.map(({ id, label }) => (
          <a href={`#${id}`} key={id} data-section-link aria-current={activeSection === id ? 'location' : undefined}>
            {label}
          </a>
        ))}
        <span className="pill-mask" aria-hidden="true">
          <span className="pill-mask-labels">
            {links.map(({ id, label }) => <span key={id}>{label}</span>)}
          </span>
        </span>
      </nav>
    </header>
  )
}
