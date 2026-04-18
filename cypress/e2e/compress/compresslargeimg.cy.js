describe('TC_CP_03 - Reject Image Larger Than 20MB (STRICT)', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('Should FAIL if >20MB image is accepted', () => {

    // Step 1: Open Compress → Compress Image
    cy.contains('Compress').click()

    cy.contains('Compress Image')
      .scrollIntoView()
      .click({ force: true })

    // Step 2: Wait for UI
    cy.contains('Drag and drop your file here', { timeout: 20000 })
      .should('be.visible')

    cy.screenshot('TC_CP_03_page_loaded')

    // Step 3: Upload large file (>20MB)
    cy.get('input[type="file"]')
      .selectFile('cypress/fixtures/large.jpg', { force: true })

    cy.wait(3000)
    cy.screenshot('TC_CP_03_uploaded_large')

    // Step 4: STRICT VALIDATION
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('max') ||
        text.includes('20mb') ||
        text.includes('too large') ||
        text.includes('limit') ||
        text.includes('error')

      const hasPreview =
        text.includes('preview') ||
        $body.find('img').length > 0

      const hasDownloadBtn =
        $body.find('button:contains("Download")').length > 0

      // ❌ CRITICAL FAIL CONDITION
      if (hasPreview || hasDownloadBtn) {
        throw new Error('❌ TEST FAILED: System ACCEPTED file >20MB (Preview/Download visible)')
      }

      // ❌ FAIL if no error shown
      if (!hasError) {
        throw new Error('❌ TEST FAILED: No error shown for >20MB file')
      }

      // ✅ PASS
      cy.log('✅ TEST PASSED: File >20MB correctly rejected with error message')

      expect(hasError).to.be.true
    })

    cy.screenshot('TC_CP_03_result')

  })

})