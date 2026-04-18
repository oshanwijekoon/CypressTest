describe('More Tools Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })
  })

  it('TC_MT_01 - Rotate tool opens', () => {

    cy.contains('Rotate').click()

    cy.screenshot('TC_MT_01_rotate')

  })

  it('TC_MT_02 - Flip tool opens', () => {

    cy.contains('Flip').click()

    cy.screenshot('TC_MT_02_flip')

  })

})