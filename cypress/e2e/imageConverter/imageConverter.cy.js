describe('Image Converter Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })
  })

  it('TC_IC_01 - Image converter opens', () => {

    cy.contains('To JPG').click()

    cy.screenshot('TC_IC_01_converter')

  })

})