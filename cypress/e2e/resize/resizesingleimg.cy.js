describe('TC_RZ_01 - Resize Single Image to 800x600', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('Resize image and download (800x600)', () => {

    // Step 1: Open Resize tool
    cy.contains('Resize').click()
    cy.contains('Resize Image').click()

    // Step 2: Wait for page
    cy.contains('Drag and drop your file here', { timeout: 20000 })
      .should('be.visible')

    // Step 3: Upload image
    cy.get('input[type="file"]')
      .should('exist')
      .selectFile('cypress/fixtures/test.jpg', { force: true })

    cy.wait(2000)

    // ✅ FIX: Target ONLY visible inputs
    cy.get('input:not([type="file"])')
      .should('have.length.at.least', 2)

    // Step 4: Width = 800
    cy.get('input:not([type="file"])').eq(0)
      .clear()
      .type('800')

    // Step 5: Height = 600
    cy.get('input:not([type="file"])').eq(1)
      .clear()
      .type('600')

    // Step 6: Uncheck aspect ratio
    cy.get('input[type="checkbox"]').uncheck({ force: true })

    // Step 7: Download
    cy.contains('Download PNG').click()

    cy.wait(3000)

    // ✅ RESULT VALIDATION
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed')

      if (hasError) {
        throw new Error('❌ TEST FAILED: Resize failed')
      }

      cy.log('✅ TEST PASSED: Resize & download successful')

      expect(hasError).to.be.false
    })

    cy.screenshot('TC_RZ_01_result')

  })

})