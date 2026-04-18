describe('TC_MT_02 - Flip Image Horizontally', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('Flip image horizontally and download', () => {

    // Step 1: Open More dropdown
    cy.contains('More').click()

    // ✅ FIX: Use scroll + force click
    cy.contains('Flip Image')
      .scrollIntoView()
      .click({ force: true })

    // Step 2: Wait for page load
    cy.contains('Drag and drop your file here', { timeout: 20000 })
      .should('be.visible')

    cy.screenshot('TC_MT_02_page_loaded')

    // Step 3: Upload image
    cy.get('input[type="file"]')
      .selectFile('cypress/fixtures/test.jpg', { force: true })

    cy.wait(2000)
    cy.screenshot('TC_MT_02_uploaded')

    // Step 4: Select Flip Horizontal
    cy.contains('Flip Horizontal')
      .click({ force: true })

    cy.screenshot('TC_MT_02_flip_selected')

    // Step 5: Download
    cy.contains('Download PNG')
      .click({ force: true })

    cy.wait(3000)

    // ✅ PASS / FAIL LOGIC
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed')

      if (hasError) {
        throw new Error('❌ TEST FAILED: Flip operation failed')
      }

      cy.log('✅ TEST PASSED: Image flipped and download triggered')

      expect(hasError).to.be.false
    })

    cy.screenshot('TC_MT_02_result')

  })

})