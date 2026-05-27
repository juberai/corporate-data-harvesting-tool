class LoginPage {
    get lnkLoginPage() {return cy.get(".auth-login-btn")}
    get txtEmail() { return cy.get("#signInName") }
    get txtPassword() { return cy.get("#password") }
    get btnSubmit() { return cy.get("#next") }

    login(email,password){
        this.lnkLoginPage.click();
        this.txtEmail.clear().type(email);
        this.txtPassword.clear().type(password);
        this.btnSubmit.click();
    }
}
const objLogin = new LoginPage()
module.exports = objLogin;