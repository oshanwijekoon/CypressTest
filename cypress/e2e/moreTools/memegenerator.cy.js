describe('TC_MT_03 - Meme Generator Test', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('Generate meme with top and bottom text and download', () => {

    cy.contains('More').click()

    cy.contains('Meme Generator')
      .scrollIntoView()
      .click({ force: true })

    cy.contains('Drag and drop your file here', { timeout: 20000 })
      .should('be.visible')

    cy.screenshot('TC_MT_03_page_loaded')

    // Upload image
    cy.get('input[type="file"]')
      .selectFile('cypress/fixtures/test.jpg', { force: true })

    cy.wait(2000)
    cy.screenshot('TC_MT_03_uploaded')

    // ✅ FIXED INPUT HANDLING
    cy.get('input:not([type="file"])')
      .eq(0)
      .clear()
      .type('WHEN YOUR CODE WORKS')

    cy.get('input:not([type="file"])')
      .eq(1)
      .clear()
      .type('FIRST TRY')

    cy.screenshot('TC_MT_03_text_entered')

    // Download
    cy.contains('Download Meme')
      .click({ force: true })

    cy.wait(3000)

    // PASS / FAIL LOGIC
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed')

      if (hasError) {
        throw new Error('❌ TEST FAILED: Meme generation failed')
      }

      cy.log('✅ TEST PASSED: Meme generated successfully')

      expect(hasError).to.be.false
    })

    cy.screenshot('TC_MT_03_result')

  })

})