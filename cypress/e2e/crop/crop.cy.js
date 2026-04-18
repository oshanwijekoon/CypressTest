describe('Crop Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })
  })

  it('TC_CR_01 - Crop tool opens', () => {

    cy.contains('Crop').click()

    cy.contains('To JPG').should('be.visible')

    cy.screenshot('TC_CR_01_crop_menu')

  })

})