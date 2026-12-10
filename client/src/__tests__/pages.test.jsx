import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, it, expect, vi } from 'vitest'
import Home from '../pages/Home'
import Services from '../pages/Services'
import Contact from '../pages/Contact'
import { api } from '../api'
import { site } from '../siteConfig'

const renderAt = (element) => render(<MemoryRouter>{element}</MemoryRouter>)
const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } })

describe('Home page', () => {
  it('shows the welcome heading, name and mission', () => {
    renderAt(<Home />)
    expect(screen.getByRole('heading', { name: 'Welcome to my portfolio' })).toBeInTheDocument()
    expect(screen.getByText(new RegExp(site.name))).toBeInTheDocument()
    expect(screen.getByText(new RegExp(site.mission))).toBeInTheDocument()
  })
})

describe('Services page', () => {
  it('lists three services with images', () => {
    renderAt(<Services />)
    expect(screen.getAllByRole('img')).toHaveLength(3)
    expect(screen.getByRole('heading', { name: 'Web Development' })).toBeInTheDocument()
  })
})

describe('Contact page', () => {
  it('sends the form and returns to Home with a message', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue({})
    render(
      <MemoryRouter initialEntries={['/contact']}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </MemoryRouter>
    )
    type('First name', 'Test')
    type('Last name', 'Visitor')
    type('Email', 'visitor@example.com')
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }))

    expect(await screen.findByText('Thanks! Your message was sent.')).toBeInTheDocument()
    expect(post).toHaveBeenCalledWith('/api/contacts', expect.objectContaining({ email: 'visitor@example.com' }))
  })
})
