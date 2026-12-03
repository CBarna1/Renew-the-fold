import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Renew the Fold campaign page', () => {
  it('renders the campaign identity and parish name', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Renew the Fold' })).toBeInTheDocument()
    expect(screen.getAllByText('Good Shepherd Parish Kabwata').length).toBeGreaterThan(0)
    expect(screen.getByText('68 years of faith. One home worth renewing.')).toBeInTheDocument()
    expect(screen.getByText(/In 1957, Kabwata was a very different place/)).toBeInTheDocument()
  })

  it('labels unconfirmed campaign details as placeholders', () => {
    render(<App />)
    expect(screen.getAllByText(/Parish Council to confirm/i).length).toBeGreaterThan(0)
    expect(screen.queryByText(/Pay now/i)).not.toBeInTheDocument()
    expect(screen.getByText(/Suggested levels from the campaign pack/)).toBeInTheDocument()
    expect(screen.getByText('K[50]')).toBeInTheDocument()
  })

  it('provides a working jump link to campaign information', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Explore the facelift' })).toHaveAttribute(
      'href',
      '#facelift',
    )
  })

  it('renders all supplied parish gallery photos with accessible descriptions', () => {
    render(<App />)
    expect(screen.getAllByRole('img')).toHaveLength(16)
    expect(screen.getAllByRole('link', { name: /Open full-size photo:/ })).toHaveLength(16)
    expect(
      screen.getByRole('img', { name: 'A group of altar servers in red and white vestments inside the church' }),
    ).toHaveAttribute('src', '/Images/WhatsApp%20Image%202026-12-03%20at%2017.36.36.jpeg')
  })
})
