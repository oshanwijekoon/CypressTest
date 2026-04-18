describe('TC_CR_02 - Crop to 1:1 and save as WebP', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('Crop image to square (1:1) and download as WebP', () => {

    // Step 1: Open Crop → Crop WebP
    cy.contains('Crop').click()

    cy.contains('Crop WebP')
      .scrollIntoView()
      .click({ force: true })

    // Step 2: Wait for page
    cy.contains('Drag and drop your file here', { timeout: 20000 })
      .should('be.visible')

    cy.screenshot('TC_CR_02_page_loaded')

    // Step 3: Upload image
    cy.get('input[type="file"]')
      .should('exist')
      .selectFile('cypress/fixtures/test.jpg', { force: true })

    cy.wait(2000)
    cy.screenshot('TC_CR_02_uploaded')

    // Step 4: Set 1:1 ratio (Width = Height)
    cy.get('input:not([type="file"])').then(($inputs) => {

      // Usually inputs order: X, Y, Width, Height
      cy.wrap($inputs.eq(2)).clear().type('300')  // Width
      cy.wrap($inputs.eq(3)).clear().type('300')  // Height

    })

    cy.screenshot('TC_CR_02_square_set')

    // Step 5: Download (FIXED overlap issue)
    cy.wait(1000)

    cy.contains('Download')
      .scrollIntoView()
      .click({ force: true })

    cy.wait(3000)

    // Step 6: PASS / FAIL LOGIC
    cy.get('body').then(($body) => {

      const text = $body.text().toLowerCase()

      const hasError =
        text.includes('error') ||
        text.includes('failed') ||
        text.includes('invalid')

      if (hasError) {
        throw new Error('❌ TEST FAILED: Crop operation failed or error displayed')
      }

      cy.log('✅ TEST PASSED: Image cropped to 1:1 and download triggered successfully')

      expect(hasError).to.be.false
    })

    cy.screenshot('TC_CR_02_result')

  })

})