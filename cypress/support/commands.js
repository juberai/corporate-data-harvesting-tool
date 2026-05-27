import { objLogin } from "./index.js";
import "cypress-mochawesome-reporter/register";
import addContext from "mochawesome/addContext";
require('cypress-downloadfile/lib/downloadFileCommand')

Cypress.Commands.add("addContext", (context) => {
  cy.once("test:after:run", (test) => addContext({ test }, context));
});

Cypress.Commands.add("navigateAndLogin", () => {
  cy.visit(Cypress.env("BASEURL"));
  cy.acceptCookies();
  objLogin.login(Cypress.env("EMAIL"), Cypress.env("PASSWORD"));
  objLogin.txtEmail.should("not.exist");
});

Cypress.Commands.add("nav", (navText, index) => {
  const elementIndex = index || 0;
  cy.get("li[role='menuitem']>a.emc-link").contains(navText).eq(elementIndex).click();
});

Cypress.Commands.add("acceptCookies", () => {
  cy.get("#onetrust-accept-btn-handler").contains("Accept All Cookies").click();
});
