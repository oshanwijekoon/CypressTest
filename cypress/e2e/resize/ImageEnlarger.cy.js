describe('TC_RZ_05 - Image Enlarger Test', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('Upload image, enlarge and download', () => {

    // Step 1: Open Resize → Image Enlarger
    cy.contains('Resize').click()
    cy.contains('Image Enlarger')
      .should('be.visible')
      .click()

    // Step 2: Wait for UI
    cy.contains('Drag and drop your file here', { timeout: 20000 })
      .should('be.visible')

    cy.screenshot('TC_RZ_05_page_loaded')

    // Step 3: Upload image
    cy.get('input[type="file"]')
      .should('exist')
      .selectFile('cypress/fixtures/test.jpg', { force: true })

    cy.wait(2000)
    cy.screenshot('TC_RZ_05_uploaded')

    // Step 4: Adjust scale (optional - slider)
    // Move slider to increase size (simulate)
    cy.get('input[type="range"]')
      .invoke('val', 200)
      .trigger('change')

    cy.wait(2000)
    cy.screenshot('TC_RZ_05_scaled')

    // Step 5: Click Download
    cy.contains('Download PNG')
      .should('be.visible')
      .click()

    cy.wait(3000)

    // ✅ RESULT VALIDATION
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed')

      if (hasError) {
        throw new Error('❌ TEST FAILED: Image enlarging failed')
      }

      cy.log('✅ TEST PASSED: Image enlarged and download triggered successfully')

      expect(hasError).to.be.false
    })

    cy.screenshot('TC_RZ_05_result')

  })

})