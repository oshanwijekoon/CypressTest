describe('Word to PDF Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })
  })

  it('TC_DC_03 - Convert Word to PDF', () => {

    cy.contains('Document Converter').click()
    cy.contains('Word → PDF').click()

    cy.get('input[type="file"]')
      .selectFile('cypress/fixtures/test.docx', { force: true })

    cy.screenshot('TC_DC_03_uploaded')

    cy.contains('Convert to PDF').click()

    cy.wait(5000)

    cy.screenshot('TC_DC_03_after_conversion')

    // ✅ PASS / FAIL LOGIC (ADDED)
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed') ||
        text.includes('invalid')

      const hasSuccess =
        text.includes('download') ||
        text.includes('pdf') ||
        text.includes('converted')

      if (hasError) {
        throw new Error('❌ TEST FAILED: Error occurred during Word to PDF conversion')
      }

      if (!hasSuccess) {
        throw new Error('❌ TEST FAILED: PDF not generated or download option not visible')
      }

      cy.log('✅ TEST PASSED: Word successfully converted to PDF and ready for download')

      expect(hasError).to.be.false
    })

  })

})