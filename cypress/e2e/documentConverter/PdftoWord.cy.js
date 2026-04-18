describe('TC_DC_02 - PDF to Word', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('TC_DC_02 - Convert PDF to Word', () => {

    // Step 1: Open Document Converter
    cy.contains('Document Converter', { timeout: 10000 })
      .should('be.visible')
      .click()

    // Step 2: Click PDF → Word
    cy.contains('PDF → Word')
      .should('be.visible')
      .click()

    cy.screenshot('TC_DC_02_open_page')

    // Step 3: Upload PDF
    cy.get('input[type="file"]', { timeout: 15000 })
      .should('exist')
      .selectFile('cypress/fixtures/test.pdf', { force: true })

    cy.screenshot('TC_DC_02_uploaded')

    // Step 4: Click Convert
    cy.contains('Convert to Word')
      .should('be.visible')
      .click()

    // Step 5: Wait for processing
    cy.wait(7000)

    // ✅ RESULT VALIDATION (ONLY ERROR CHECK)
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('conversion failed') ||
        text.includes('error') ||
        text.includes('invalid')

      // ❌ FAIL if error found
      if (hasError) {
        throw new Error('❌ TEST FAILED: Conversion error displayed')
      }

      // ✅ PASS if no error
      cy.log('✅ TEST PASSED: No error message displayed after conversion')

      expect(hasError).to.be.false
    })

    cy.screenshot('TC_DC_02_result')

  })

})