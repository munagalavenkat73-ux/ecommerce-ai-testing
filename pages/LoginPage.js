class LoginPage {

    constructor(page) {

        this.page = page

        this.usernameInput = page.locator('#user-name')
        this.passwordInput = page.locator('#password')
        this.loginButton = page.locator('#login-button')
        this.errorMessage = page.locator('[data-test="error"]')
    }

    async openLoginPage() {
        await this.page.goto('https://www.saucedemo.com/')
    }

    async enterUsername(username){
        await this.usernameInput.fill(username)
    }

    async enterPassword(password) {
        await this.passwordInput.fill(password)
    }

    async clickLogin() {
        await this.loginButton.click()
    }

    /*async login(username, password) {
        await this.enterUsername(username)
        await this.enterPassword(password)
        await this.clickLogin()
    }*/

    //replacing the above login with below code
    //instead of calling three separate methods
    //we can call directly using locators

    async login(username, password) {

        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.loginButton.click()

    }

    async isLoginSuccessful() {
        return await this.page.locator('.title').textContent() === 'Products'
    }

}

module.exports = {LoginPage}