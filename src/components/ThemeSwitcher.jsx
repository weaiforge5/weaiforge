import { useEffect, useState } from 'react'
import { applyTheme, applyMode, getStoredTheme, getModePreference, themes } from '../theme'

export default function ThemeSwitcher() {
  const [accent, setAccent] = useState(getStoredTheme)
  const [mode, setMode] = useState(getModePreference)

  useEffect(() => {
    applyMode(mode)
    if (mode !== 'system') return
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () => applyMode('system')
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [mode])

  return <div className="appearance-controls">
    <select aria-label="Appearance" value={mode} onChange={event => setMode(event.target.value)}>
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
    <select aria-label="Accent color" value={accent} onChange={event => {
      setAccent(event.target.value)
      applyTheme(event.target.value)
    }}>
      {themes.map(theme => <option key={theme.id} value={theme.id}>{theme.id === 'terracotta' ? 'Forge orange' : theme.label}</option>)}
    </select>
  </div>
}
