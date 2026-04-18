describe('UI Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })
  })

  it('TC_UI_01 - Homepage loads correctly', () => {
    cy.contains('Free Online Tools').should('be.visible')
  })

})