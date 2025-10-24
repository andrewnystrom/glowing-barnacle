'use client'
import { useTheme } from 'next-themes'
import { Button } from 'primereact/button'
import { useEffect, useState } from 'react'

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)


  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }
  return (
    <Button
      variant="outlined"
      iconOnly
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      <i data-testid="theme-switcher" className={`pi ${theme === 'dark' ? 'pi-sun' : 'pi-moon'}`}></i>
    </Button>
  )
}