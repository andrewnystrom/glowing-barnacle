import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'

import PrimeProvider from '../providers/prime-provider'
import { ThemeProvider } from '../providers/theme-provider'

import ThemeSwitcher from './theme-switcher'

describe('ThemeSwitcher', () => {
  it('changes from dark to light when clicked', async () => {
    const user = userEvent.setup()

    render(
      <PrimeProvider>
        <ThemeProvider>
          <ThemeSwitcher />
        </ThemeProvider>
      </PrimeProvider>
    )

    expect(screen.getByTestId('theme-switcher')).toHaveClass('pi-moon')

    await user.click(screen.getByRole('button'))

    expect(screen.getByTestId('theme-switcher')).toHaveClass('pi-sun')
  })
})