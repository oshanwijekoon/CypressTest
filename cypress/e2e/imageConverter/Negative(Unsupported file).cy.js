it('TC_IC_03 - Upload invalid file', () => {

  // Step 0: Open website
  cy.visit('https://www.pixelssuite.com/', {
    failOnStatusCode: false
  })

  // Step 1: Open Image Converter
  cy.contains('Image Converter', { timeout: 10000 })
    .should('be.visible')
    .click()

  // Step 2: Select To JPG
  cy.contains('To JPG')
    .should('be.visible')
    .click()

  // Step 3: Upload invalid file (.txt)
  cy.get('input[type="file"]')
    .should('exist')
    .selectFile('cypress/fixtures/test.txt', { force: true })

  cy.wait(2000)

  cy.screenshot('TC_IC_03_invalid_upload')

  // ✅ RESULT VALIDATION
  cy.get('body').then(($body) => {

    const text = $body.text().toLowerCase()

    const hasError =
      text.includes('error') ||
      text.includes('invalid') ||
      text.includes('unsupported') ||
      text.includes('please upload')

    const hasPreview =
      $body.find('img').length > 0

    const hasDownload =
      $body.find('button:contains("Download")').length > 0

    // ❌ FAIL: System accepted invalid file
    if (hasPreview || hasDownload) {
      throw new Error('❌ TEST FAILED: Unsupported file format (.txt) was accepted and processed')
    }

    // ❌ FAIL: No validation message
    if (!hasError) {
      throw new Error('❌ TEST FAILED: No validation message shown for invalid file')
    }

    // ✅ PASS
    cy.log('✅ TEST PASSED: Invalid file correctly rejected with validation message')

    expect(hasError).to.be.true

  })

  cy.screenshot('TC_IC_03_result')

})