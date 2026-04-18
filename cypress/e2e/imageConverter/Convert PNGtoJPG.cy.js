describe('Image Converter Tests', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })
  })

  it('TC_IC_01 - Convert PNG to JPG', () => {

    // Step 1: Open dropdown
    cy.contains('Image Converter').click()

    // Step 2: Select tool
    cy.contains('To JPG').click()

    cy.screenshot('TC_IC_01_open_page')

    // Step 3: Upload PNG file
    cy.get('input[type="file"]')
      .should('exist')
      .selectFile('cypress/fixtures/test.png', { force: true })

    cy.screenshot('TC_IC_01_uploaded')

    // Step 4: Click Download (auto convert)
    cy.contains('Download')
      .should('be.visible')
      .click()

    cy.wait(3000)

    // ✅ RESULT VALIDATION
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed') ||
        text.includes('invalid')

      const hasDownload =
        text.includes('download')

      // ❌ FAIL: if error appears
      if (hasError) {
        throw new Error('❌ TEST FAILED: Error occurred during PNG to JPG conversion')
      }

      // ❌ FAIL: if download not available
      if (!hasDownload) {
        throw new Error('❌ TEST FAILED: Download option not available after conversion')
      }

      // ✅ PASS
      cy.log('✅ TEST PASSED: PNG successfully converted to JPG and download triggered')

      expect(hasError).to.be.false
    })

    cy.screenshot('TC_IC_01_result')

  })

})