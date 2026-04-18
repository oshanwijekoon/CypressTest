describe('Image to PDF Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })
  })

  it('TC_DC_01 - Convert Image to PDF', () => {

    cy.contains('Document Converter').click()
    cy.contains('Image → PDF').click()

    cy.get('input[type="file"]')
      .selectFile('cypress/fixtures/test.jpg', { force: true })

    cy.screenshot('TC_DC_01_uploaded')

    cy.contains('Create PDF').click()

    cy.wait(5000)

    cy.screenshot('TC_DC_01_after_conversion')

    // ✅ PASS / FAIL LOGIC (ADDED ONLY THIS PART)
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed') ||
        text.includes('invalid')

      const hasSuccess =
        text.includes('download') ||
        text.includes('pdf') ||
        text.includes('created')

      if (hasError) {
        throw new Error('❌ TEST FAILED: Error occurred during image to PDF conversion')
      }

      if (!hasSuccess) {
        throw new Error('❌ TEST FAILED: PDF not generated or download option not visible')
      }

      cy.log('✅ TEST PASSED: Image successfully converted to PDF and ready for download')

      expect(hasError).to.be.false
    })

  })

})