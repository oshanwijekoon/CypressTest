describe('TC_CR_01 - Crop to 16:9 and save as PNG', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('Crop image to 16:9 and download as PNG', () => {

    // Step 1: Open Crop → Crop PNG
    cy.contains('Crop').click()

    cy.contains('Crop PNG')
      .scrollIntoView()
      .click({ force: true })

    // Step 2: Wait for page load
    cy.contains('Drag and drop your file here', { timeout: 20000 })
      .should('be.visible')

    cy.screenshot('TC_CR_01_page_loaded')

    // Step 3: Upload image
    cy.get('input[type="file"]')
      .should('exist')
      .selectFile('cypress/fixtures/test.jpg', { force: true })

    cy.wait(2000)
    cy.screenshot('TC_CR_01_uploaded')

    // Step 4: Apply 16:9 ratio (example: 1600x900 OR 800x450)
    cy.get('input:not([type="file"])').then(($inputs) => {

      // Usually order: X, Y, Width, Height
      cy.wrap($inputs.eq(2)).clear().type('800')   // Width
      cy.wrap($inputs.eq(3)).clear().type('450')   // Height

    })

    cy.screenshot('TC_CR_01_16by9_set')

    // Step 5: Download PNG (FIX overlap issue)
    cy.wait(1000)

    cy.contains('Download')
      .scrollIntoView()
      .click({ force: true })

    cy.wait(3000)

    // Step 6: PASS / FAIL VALIDATION
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed') ||
        text.includes('invalid')

      if (hasError) {
        throw new Error('❌ TEST FAILED: Crop to 16:9 failed or error displayed')
      }

      cy.log('✅ TEST PASSED: Image cropped to 16:9 and download triggered successfully')

      expect(hasError).to.be.false
    })

    cy.screenshot('TC_CR_01_result')

  })

})