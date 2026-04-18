describe('Image → PDF Negative Test (File > 20MB)', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('TC_DC_NEG_02 - Reject JPG larger than 20MB', () => {

    // Step 1: Open Image → PDF
    cy.contains('Document Converter').click()
    cy.contains('Image → PDF').click()

    // Step 2: Upload large image (>20MB)
    cy.get('input[type="file"]', { timeout: 15000 })
      .should('exist')
      .selectFile('cypress/fixtures/large.jpg', { force: true })

    cy.wait(3000)

    // 🚨 STEP 3: VALIDATION LOGIC
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      // ❌ If system allows conversion → FAIL
      const isConversionAllowed =
        text.includes('create pdf') ||
        text.includes('download') ||
        text.includes('pages')

      // ✅ If system shows error → PASS
      const hasError =
        text.includes('max') ||
        text.includes('20mb') ||
        text.includes('limit') ||
        text.includes('too large') ||
        text.includes('error')

      if (isConversionAllowed) {
        throw new Error('❌ TEST FAILED: Large image (>20MB) was accepted and conversion is allowed')
      }

      if (!hasError) {
        throw new Error('❌ TEST FAILED: No validation message shown for large image')
      }

      expect(hasError).to.be.true

    })

    // Screenshot for report
    cy.screenshot('TC_DC_NEG_02_large_image_rejection')

  })

})