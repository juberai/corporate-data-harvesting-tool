describe('Tracking Module', () => {
  describe('Tracking', () => {
    beforeEach(() => {
      cy.navigateAndLogin();
    })
    function storeCompanyInformation() {
      cy.get("@companyDetails").then((companyDetails) => {
        const companyInfo = {};

        cy.get("h1.main-content-title").invoke("text").then((companyName) => {
          cy.get(".company-details__header img").then((logoEle) => {
            const imageURL = logoEle.attr('src');
            const imageName = imageURL.substring(imageURL.lastIndexOf("/")+1);
            cy.downloadFile(`${Cypress.env("BASEURL")}${logoEle.attr('src')}`, 'cypress/fixtures/companies/logos', `${imageName}.png`)
            companyInfo["Logo"] = `${imageName}.png`;
          })
          companyInfo["Name"] = companyName;
          companyInfo["Contacts"] = {};
          cy.log(`Company name:${companyName}`)
          cy.wrap({}).as("contactInfo");
          cy.get(".company-contacts-item-title").each((contactKeyEle) => {
            cy.wrap(contactKeyEle).next().then((contactValueEle) => {
              const contactKey = contactKeyEle.text();
              const contactValue = contactValueEle.text();
              cy.log(`${contactKey}:${contactValue}`)
              cy.get("@contactInfo").then((contactInfo) => {
                contactInfo[contactKey] = contactValue;
                cy.wrap(contactInfo).as("contactInfo");
              })
            })
          })
          cy.get("@contactInfo").then((contactInfo) => {
            companyInfo["Contacts"] = contactInfo
          })
          companyDetails.push(companyInfo)
        })
        cy.wrap(companyDetails).as("companyDetails");
      })
    }
    it('Menu Selection', () => {
      cy.wrap([]).as("companyDetails");
      cy.nav('Companies');
      cy.get(".browse-menu a[href^='/emc/browse-companies']").its("length").as("alphabetsCount");
      cy.get("@alphabetsCount").then((alphabetsCount) => {
        let iteration = 0 ;
        while (iteration< alphabetsCount) {
          cy.get(".browse-menu a[href^='/emc/browse-companies']").eq(iteration).click({ force: true });
          cy.wait(1000);
          cy.get(".browse-results a.emc-link").its("length").as("companiesCount");
          cy.get("@companiesCount").then((companiesCount) => {

            //Only first company details 
            if (companiesCount == 1) {
              cy.get(".browse-results a.emc-link").first().click();
              storeCompanyInformation();
              cy.go("back")
            }

            //Only first and last or third company details 
            if (companiesCount == 2 || companiesCount == 3) {
              //First company details 
              cy.get(".browse-results a.emc-link").first().click();
              storeCompanyInformation();
              cy.go("back")

              //Last company details 
              cy.get(".browse-results a.emc-link").last().click();
              storeCompanyInformation();
              cy.go("back")
            }

            //First, third and last company details 
            if (companiesCount > 3) {
              //First company details 
              cy.get(".browse-results a.emc-link").first().click();
              storeCompanyInformation();
              cy.go("back")

              //Thrid company details 
              cy.get(".browse-results a.emc-link").eq(2).click();
              storeCompanyInformation();
              cy.go("back")

              //Last company details 
              cy.get(".browse-results a.emc-link").last().click();
              storeCompanyInformation();
              cy.go("back")
            }
          })
          iteration = iteration + 1;
        }

        cy.get("@companyDetails").then((companyDetails) => {
          cy.writeFile('cypress/fixtures/companies/companyDetails.json', companyDetails);
        })
      })
    })
  })
})

