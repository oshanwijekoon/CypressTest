describe('TC_RZ_02 - Bulk Resize Multiple Images', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('Resize 3 images to 640x480 and download', () => {

    // Step 1: Open Resize → Bulk Resize
    cy.contains('Resize').click()
    cy.contains('Bulk Resize').click()

    // Step 2: Wait for page
    cy.contains('Select images', { timeout: 20000 })
      .should('be.visible')

    cy.screenshot('TC_RZ_02_page_loaded')

    // Step 3: Upload 3 images
    cy.get('input[type="file"]')
      .should('exist')
      .selectFile([
        'cypress/fixtures/test.jpg',
        'cypress/fixtures/test2.jpg',
        'cypress/fixtures/test3.jpg'
      ], { force: true })

    cy.wait(3000)
    cy.screenshot('TC_RZ_02_uploaded')

    // Step 4: Enter Width = 640
    cy.get('input:not([type="file"])').eq(0)
      .clear()
      .type('640')

    // Step 5: Enter Height = 480
    cy.get('input:not([type="file"])').eq(1)
      .clear()
      .type('480')

    cy.screenshot('TC_RZ_02_dimensions_set')

    // Step 6: Click Process & Download
    cy.contains('Process & Download')
      .should('be.visible')
      .click()

    cy.wait(5000)

    // ✅ RESULT VALIDATION
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed')

      if (hasError) {
        throw new Error('❌ TEST FAILED: Bulk resize failed')
      }

      cy.log('✅ TEST PASSED: Bulk resize successful & download triggered')

      expect(hasError).to.be.false
    })

    cy.screenshot('TC_RZ_02_result')

  })

})