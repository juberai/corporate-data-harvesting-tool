declare namespace Cypress {
    interface Chainable {
        addContext(context: any): Cypress.Chainable<void>;
        navigateAndLogin(): Cypress.Chainable<void>;
        nav(navText: string,index:number): Cypress.Chainable<void>;
        acceptCookies(): Cypress.Chainable<void>;
    }
}