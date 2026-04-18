describe('TC_RZ_04 - Invalid Width (0 or below)', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('Should not allow resize when width is 0', () => {

    // Step 1: Open Resize tool
    cy.contains('Resize').click()
    cy.contains('Resize Image').click()

    // Step 2: Wait for page
    cy.contains('Drag and drop your file here', { timeout: 20000 })
      .should('be.visible')

    // Step 3: Upload valid image
    cy.get('input[type="file"]')
      .selectFile('cypress/fixtures/test.jpg', { force: true })

    cy.wait(2000)

    // Step 4: Enter invalid width = 0
    cy.get('input:not([type="file"])').eq(0)
      .clear()
      .type('0')

    // Step 5: Enter valid height
    cy.get('input:not([type="file"])').eq(1)
      .clear()
      .type('500')

    // Step 6: Uncheck aspect ratio
    cy.get('input[type="checkbox"]').uncheck({ force: true })

    cy.wait(2000)

    // Step 7: Try clicking download
    cy.contains('Download PNG').click()

    cy.wait(2000)

    // ✅ VALIDATION
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('width must') ||
        text.includes('invalid') ||
        text.includes('greater than') ||
        text.includes('error')

      const hasDownload =
        text.includes('download')

      // ❌ FAIL CASE: If system allows invalid resize
      if (!hasError && hasDownload) {
        throw new Error('❌ TEST FAILED: Invalid width accepted and resize proceeded')
      }

      // ✅ PASS CASE
      cy.log('✅ TEST PASSED: Invalid width blocked successfully')

      expect(hasError || !hasDownload).to.be.true

    })

    cy.screenshot('TC_RZ_04_result')

  })

})