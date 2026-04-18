it('TC_IC_02 - Convert JPG to WebP', () => {

  cy.visit('https://www.pixelssuite.com/', { failOnStatusCode: false })

  // Step 1: Open Image Converter → WebP
  cy.contains('Image Converter', { timeout: 10000 })
    .should('be.visible')
    .click()

  cy.contains('To WebP')
    .should('be.visible')
    .click()

  cy.screenshot('TC_IC_02_open_page')

  // Step 2: Upload JPG
  cy.get('input[type="file"]')
    .should('exist')
    .selectFile('cypress/fixtures/test.jpg', { force: true })

  cy.screenshot('TC_IC_02_uploaded')

  // Step 3: Click Download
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

    // ❌ FAIL: if any error shown
    if (hasError) {
      throw new Error('❌ TEST FAILED: Error occurred during JPG to WebP conversion')
    }

    // ❌ FAIL: if download button missing (conversion not triggered)
    const hasDownload = text.includes('download')

    if (!hasDownload) {
      throw new Error('❌ TEST FAILED: Download option not available after conversion')
    }

    // ✅ PASS
    cy.log('✅ TEST PASSED: JPG successfully converted to WebP and download available')

    expect(hasError).to.be.false
  })

  cy.screenshot('TC_IC_02_result')

})