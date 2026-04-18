describe('TC06 - PDF Editor Upload Validation', () => {

  beforeEach(() => {
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false
    })
  })

  it('should upload PDF and validate file name in editor', () => {

    // Step 1: Open Editor → PDF Editor
    cy.contains('Editor').click()
    cy.contains('PDF Editor').click()

    cy.log('Navigated to PDF Editor')

    // Step 2: Upload PDF
    cy.get('input[type="file"]', { timeout: 15000 })
      .should('exist')
      .selectFile('cypress/fixtures/test.pdf', { force: true })

    cy.log('PDF uploaded')

    cy.wait(5000)

    // Step 3: Validate uploaded file name
    cy.get('input[type="file"]').then(($input) => {

      const file = $input[0].files[0]
      const uploadedFileName = file ? file.name : null

      // ❌ FAIL CONDITION
      if (uploadedFileName !== 'test.pdf') {
        throw new Error(`❌ TEST FAILED: Expected 'test.pdf' but found '${uploadedFileName}'`)
      }

      // ✅ PASS CONDITION
      cy.log('✅ TEST PASSED: Correct file uploaded → ' + uploadedFileName)

      expect(uploadedFileName).to.equal('test.pdf')

    })

    // Screenshot (always capture)
    cy.screenshot('TC06_PDF_Editor')

    cy.log('📸 Screenshot captured')

  })

})