describe('Compress Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })
  })

  it('TC_CP_01 - Compress tool opens', () => {

    cy.contains('Compress').click()

    cy.contains('Compress Image').should('be.visible')

    cy.screenshot('TC_CP_01_compress_menu')

  })

})