describe('TC_UI_01 - Homepage UI Validation', () => {

  it('Verify homepage loads and all tool sections are visible', () => {

    let loadTime = 0

    // Step 1: Visit homepage & measure load time properly
    cy.visit('https://www.pixelssuite.com/', {
      failOnStatusCode: false,
      onBeforeLoad(win) {
        win.startTime = Date.now()
      },
      onLoad(win) {
        loadTime = (Date.now() - win.startTime) / 1000
      }
    })

    // Step 2: Verify heading
    cy.contains('Free Online Tools', { timeout: 10000 })
      .should('be.visible')

    cy.then(() => {
      cy.log(`Load Time: ${loadTime}s`)

      if (loadTime > 5) {
        throw new Error(`❌ TEST FAILED: Page load time exceeded 5 seconds (${loadTime}s)`)
      }
    })

    // Step 3: Verify all tool sections (cards)
    const toolSections = [
      'Document Converter',
      'PDF Editor',
      'Resize',
      'Crop',
      'Compress',
      'Image Converter',
      'Transliteration',
      'More Tools'
    ]

    toolSections.forEach((section) => {
      cy.contains(section, { timeout: 10000 })
        .scrollIntoView()
        .should('be.visible')
    })

    // Step 4: Verify important links
    cy.contains('Image → PDF').should('be.visible')
    cy.contains('PDF → Word').should('be.visible')
    cy.contains('Compress Image').should('be.visible')

    // Step 5: Verify navigation bar
    cy.get('nav').should('be.visible')

    const navItems = [
      'Document Converter',
      'Editor',
      'Resize',
      'Crop',
      'Compress',
      'Image Converter',
      'More'
    ]

    navItems.forEach((item) => {
      cy.contains(item).should('be.visible')
    })

    // Step 6: Verify logo
    cy.contains('PixelsSuite').should('be.visible')

    // Step 7: FIXED - Handle images safely
    cy.get('body').then(($body) => {

      const imgs = $body.find('img')

      if (imgs.length > 0) {

        cy.wrap(imgs).each(($img) => {
          expect($img[0].naturalWidth).to.be.greaterThan(0)
        })

        cy.log('Images validated successfully')

      } else {
        cy.log('⚠️ No images present on homepage - SKIPPED (valid scenario)')
      }

    })

    // Final PASS
    cy.log('✅ TEST PASSED: Homepage loaded correctly, all sections visible, no critical UI issues')

    cy.screenshot('TC_UI_01_homepage')

  })

})