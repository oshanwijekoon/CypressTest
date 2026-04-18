describe('Document Converter - Large File Negative Test', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('TC_DC_NEG_01 - Reject PDF larger than 20MB', () => {

    cy.contains('Document Converter').click()
    cy.contains('PDF → Word').click()

    // Upload large file (>20MB)
    cy.get('input[type="file"]', { timeout: 15000 })
      .should('exist')
      .selectFile('cypress/fixtures/large.pdf', { force: true })

    cy.wait(4000)

    // 🚨 STRICT VALIDATION
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      // ✅ ONLY REAL ERROR MESSAGES
      const hasRealError =
        text.includes('file too large') ||
        text.includes('exceeds') ||
        text.includes('please upload a valid file') ||
        text.includes('upload failed')

      const fileAccepted = text.includes('large.pdf')

      // ❌ FAIL: File accepted without error
      if (fileAccepted && !hasRealError) {
        throw new Error('❌ TEST FAILED: System accepted file >20MB without validation message')
      }

      // ✅ PASS: Proper validation shown
      if (hasRealError) {
        cy.log('✅ TEST PASSED: Large file correctly rejected')
      }

      expect(hasRealError).to.be.true

    })

    cy.screenshot('TC_DC_NEG_01_large_file_validation')

  })

})