describe('Invalid Upload Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })
  })

  it('TC_DC_04 - Upload invalid file', () => {

    cy.contains('Document Converter').click()
    cy.contains('Image → PDF').click()

    // Upload invalid file (.txt)
    cy.get('input[type="file"]', { timeout: 15000 })
      .should('exist')
      .selectFile('cypress/fixtures/test.txt', { force: true })

    cy.wait(2000)

    cy.screenshot('TC_DC_04_invalid_upload')

    // 🚨 VALIDATION WITH RESULT MESSAGE
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const isAccepted =
        text.includes('create pdf') ||
        text.includes('pages') ||
        text.includes('download')

      const hasError =
        text.includes('invalid') ||
        text.includes('unsupported') ||
        text.includes('error') ||
        text.includes('please upload')

      // ❌ FAIL: system accepted invalid file
      if (isAccepted) {
        throw new Error('❌ TEST FAILED: Invalid file (.txt) was accepted and ready for conversion')
      }

      // ❌ FAIL: no validation message
      if (!hasError) {
        throw new Error('❌ TEST FAILED: No error message displayed for invalid file upload')
      }

      // ✅ PASS
      cy.log('✅ TEST PASSED: Invalid file correctly rejected with validation message')

      expect(hasError).to.be.true

    })

  })

})