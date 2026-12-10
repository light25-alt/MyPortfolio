describe('Portfolio end-to-end', () => {
  it('navigates through the public pages', () => {
    cy.visit('/')
    cy.contains('h1', 'Welcome to my portfolio')
    const pages = [
      ['About', '/about'], ['Projects', '/projects'], ['Education', '/education'],
      ['Services', '/services'], ['Contact', '/contact']
    ]
    pages.forEach(([label, path]) => {
      cy.get('nav').contains('a', label).click()
      cy.location('pathname').should('eq', path)
      cy.get('main h1').should('be.visible')
      cy.wait(600)
    })
    cy.screenshot('contact-page')
  })

  it('submits the contact form', () => {
    // The API call is stubbed so the test does not write to the real database.
    cy.intercept('POST', '/api/contacts', { statusCode: 201, body: {} }).as('send')
    cy.visit('/contact')
    cy.get('input[name=firstname]').type('Test')
    cy.get('input[name=lastname]').type('Visitor')
    cy.get('input[name=email]').type('visitor@example.com')
    cy.get('textarea[name=message]').type('Hello from Cypress')
    cy.contains('button', 'Send message').click()
    cy.wait('@send')
    cy.contains('Thanks! Your message was sent.')
    cy.screenshot('contact-sent')
  })

  it('keeps visitors out of the admin page', () => {
    cy.visit('/admin')
    cy.location('pathname').should('not.eq', '/admin')
    cy.screenshot('admin-blocked')
  })
})
